import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { toast } from 'sonner';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Textarea } from '../components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../components/ui/select';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../components/ui/table';
import { Badge } from '../components/ui/badge';
import { CalendarDays, Clock } from 'lucide-react';
import { format } from 'date-fns';

const LeavePage = () => {
  const { api } = useAuth();
  const [leaveRequests, setLeaveRequests] = useState([]);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    startDate: '',
    endDate: '',
    leaveType: '',
    reason: ''
  });

  useEffect(() => {
    fetchLeaveRequests();
  }, []);

  const fetchLeaveRequests = async () => {
    try {
      const response = await api.get('/api/leave');
      setLeaveRequests(response.data.leaveRequests);
    } catch (error) {
      toast.error('Failed to fetch leave requests');
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const response = await api.post('/api/leave', formData);
      toast.success(response.data.message);
      setFormData({ startDate: '', endDate: '', leaveType: '', reason: '' });
      await fetchLeaveRequests();
    } catch (error) {
      const errorMsg = error.response?.data?.error || 'Failed to submit leave request';
      toast.error(errorMsg);
    } finally {
      setLoading(false);
    }
  };

  const getStatusBadge = (status) => {
    const variants = {
      pending: 'bg-yellow-500/10 text-yellow-500 border-yellow-500/20',
      approved: 'bg-green-500/10 text-green-500 border-green-500/20',
      rejected: 'bg-red-500/10 text-red-500 border-red-500/20'
    };

    return (
      <Badge className={`${variants[status]} border`}>
        {status.charAt(0).toUpperCase() + status.slice(1)}
      </Badge>
    );
  };

  const leaveTypes = [
    'Sick Leave',
    'Casual Leave',
    'Vacation',
    'Personal Leave',
    'Emergency Leave',
    'Maternity Leave',
    'Paternity Leave'
  ];

  return (
    <div className="space-y-6" data-testid="leave-page">
      <Card className="border-slate-700 bg-slate-800/50">
        <CardHeader>
          <CardTitle className="text-2xl text-white">Apply for Leave</CardTitle>
          <CardDescription className="text-slate-400">
            Submit a new leave request
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-5" data-testid="leave-form">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="startDate" className="text-slate-300">Start Date</Label>
                <Input
                  id="startDate"
                  type="date"
                  value={formData.startDate}
                  onChange={(e) => setFormData({ ...formData, startDate: e.target.value })}
                  required
                  className="bg-slate-700 border-slate-600 text-white"
                  data-testid="start-date-input"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="endDate" className="text-slate-300">End Date</Label>
                <Input
                  id="endDate"
                  type="date"
                  value={formData.endDate}
                  onChange={(e) => setFormData({ ...formData, endDate: e.target.value })}
                  required
                  className="bg-slate-700 border-slate-600 text-white"
                  data-testid="end-date-input"
                />
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="leaveType" className="text-slate-300">Leave Type</Label>
              <Select value={formData.leaveType} onValueChange={(value) => setFormData({ ...formData, leaveType: value })} required>
                <SelectTrigger className="bg-slate-700 border-slate-600 text-white" data-testid="leave-type-select">
                  <SelectValue placeholder="Select leave type" />
                </SelectTrigger>
                <SelectContent className="bg-slate-800 border-slate-700">
                  {leaveTypes.map((type) => (
                    <SelectItem key={type} value={type} className="text-white hover:bg-slate-700">
                      {type}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="reason" className="text-slate-300">Reason</Label>
              <Textarea
                id="reason"
                value={formData.reason}
                onChange={(e) => setFormData({ ...formData, reason: e.target.value })}
                required
                placeholder="Please provide a reason for your leave request..."
                className="bg-slate-700 border-slate-600 text-white min-h-24"
                data-testid="reason-input"
              />
            </div>
            <Button
              type="submit"
              disabled={loading}
              className="w-full bg-blue-600 hover:bg-blue-700 text-white"
              data-testid="submit-leave-button"
            >
              {loading ? 'Submitting...' : 'Submit Leave Request'}
            </Button>
          </form>
        </CardContent>
      </Card>

      <Card className="border-slate-700 bg-slate-800/50">
        <CardHeader>
          <CardTitle className="text-2xl text-white">Leave Request History</CardTitle>
          <CardDescription className="text-slate-400">
            View all your leave requests and their status
          </CardDescription>
        </CardHeader>
        <CardContent>
          {leaveRequests.length === 0 ? (
            <div className="text-center py-12">
              <CalendarDays className="w-16 h-16 text-slate-600 mx-auto mb-3" />
              <p className="text-slate-400">No leave requests found</p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow className="border-slate-700 hover:bg-slate-800/50">
                    <TableHead className="text-slate-300">Start Date</TableHead>
                    <TableHead className="text-slate-300">End Date</TableHead>
                    <TableHead className="text-slate-300">Type</TableHead>
                    <TableHead className="text-slate-300">Reason</TableHead>
                    <TableHead className="text-slate-300">Status</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {leaveRequests.map((leave) => (
                    <TableRow key={leave.id} className="border-slate-700 hover:bg-slate-800/50" data-testid="leave-row">
                      <TableCell className="text-white">
                        {format(new Date(leave.startDate), 'MMM dd, yyyy')}
                      </TableCell>
                      <TableCell className="text-white">
                        {format(new Date(leave.endDate), 'MMM dd, yyyy')}
                      </TableCell>
                      <TableCell className="text-slate-300">{leave.leaveType}</TableCell>
                      <TableCell className="text-slate-300 max-w-xs truncate">{leave.reason}</TableCell>
                      <TableCell>{getStatusBadge(leave.status)}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
};

export default LeavePage;
