import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { toast } from 'sonner';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Clock, CheckCircle2, XCircle, AlertCircle } from 'lucide-react';
import { format } from 'date-fns';

const CheckInOutPage = () => {
  const { api } = useAuth();
  const [status, setStatus] = useState('not_checked_in');
  const [attendance, setAttendance] = useState(null);
  const [loading, setLoading] = useState(false);
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    fetchStatus();
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const fetchStatus = async () => {
    try {
      const response = await api.get('/api/attendance/status');
      setStatus(response.data.status);
      setAttendance(response.data.attendance);
    } catch (error) {
      console.error('Failed to fetch status:', error);
    }
  };

  const handleCheckIn = async () => {
    setLoading(true);
    try {
      const response = await api.post('/api/attendance/checkin');
      toast.success(response.data.message);
      await fetchStatus();
    } catch (error) {
      const errorMsg = error.response?.data?.error || 'Check-in failed';
      toast.error(errorMsg);
    } finally {
      setLoading(false);
    }
  };

  const handleCheckOut = async () => {
    setLoading(true);
    try {
      const response = await api.post('/api/attendance/checkout');
      toast.success(response.data.message);
      await fetchStatus();
    } catch (error) {
      const errorMsg = error.response?.data?.error || 'Check-out failed';
      toast.error(errorMsg);
    } finally {
      setLoading(false);
    }
  };

  const getStatusInfo = () => {
    switch (status) {
      case 'not_checked_in':
        return {
          icon: AlertCircle,
          color: 'text-yellow-500',
          bg: 'bg-yellow-500/10',
          border: 'border-yellow-500/20',
          message: 'You have not checked in today'
        };
      case 'checked_in':
        return {
          icon: CheckCircle2,
          color: 'text-green-500',
          bg: 'bg-green-500/10',
          border: 'border-green-500/20',
          message: 'You are currently checked in'
        };
      case 'checked_out':
        return {
          icon: XCircle,
          color: 'text-blue-500',
          bg: 'bg-blue-500/10',
          border: 'border-blue-500/20',
          message: 'You have checked out for today'
        };
      default:
        return {
          icon: Clock,
          color: 'text-slate-500',
          bg: 'bg-slate-500/10',
          border: 'border-slate-500/20',
          message: 'Loading status...'
        };
    }
  };

  const statusInfo = getStatusInfo();
  const StatusIcon = statusInfo.icon;

  return (
    <div className="space-y-6" data-testid="checkin-page">
      <Card className="border-slate-700 bg-slate-800/50">
        <CardHeader>
          <CardTitle className="text-2xl text-white">Check In / Check Out</CardTitle>
          <CardDescription className="text-slate-400">
            {format(currentTime, 'EEEE, MMMM dd, yyyy')}
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="text-center py-8">
            <div className="text-6xl font-bold text-white mb-2 font-mono">
              {format(currentTime, 'HH:mm:ss')}
            </div>
            <div className="text-slate-400">{format(currentTime, 'a')}</div>
          </div>

          <div className={`p-6 rounded-xl border ${statusInfo.border} ${statusInfo.bg}`} data-testid="status-display">
            <div className="flex items-center justify-center space-x-3">
              <StatusIcon className={`w-8 h-8 ${statusInfo.color}`} />
              <p className={`text-xl font-semibold ${statusInfo.color}`}>
                {statusInfo.message}
              </p>
            </div>
          </div>

          {attendance && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="p-4 bg-slate-700/30 rounded-lg border border-slate-600">
                <p className="text-xs text-slate-400 mb-1">Check-in Time</p>
                <p className="text-lg font-semibold text-white">
                  {format(new Date(attendance.checkIn), 'hh:mm:ss a')}
                </p>
              </div>
              {attendance.checkOut && (
                <>
                  <div className="p-4 bg-slate-700/30 rounded-lg border border-slate-600">
                    <p className="text-xs text-slate-400 mb-1">Check-out Time</p>
                    <p className="text-lg font-semibold text-white">
                      {format(new Date(attendance.checkOut), 'hh:mm:ss a')}
                    </p>
                  </div>
                  <div className="p-4 bg-slate-700/30 rounded-lg border border-slate-600 sm:col-span-2">
                    <p className="text-xs text-slate-400 mb-1">Total Hours Worked</p>
                    <p className="text-2xl font-bold text-green-500">
                      {parseFloat(attendance.totalHours).toFixed(2)} hours
                    </p>
                  </div>
                </>
              )}
            </div>
          )}

          <div className="flex gap-4">
            {status === 'not_checked_in' && (
              <Button
                onClick={handleCheckIn}
                disabled={loading}
                className="flex-1 bg-green-600 hover:bg-green-700 text-white text-lg py-6"
                data-testid="checkin-button"
              >
                <CheckCircle2 className="w-5 h-5 mr-2" />
                {loading ? 'Processing...' : 'Check In'}
              </Button>
            )}
            {status === 'checked_in' && (
              <Button
                onClick={handleCheckOut}
                disabled={loading}
                className="flex-1 bg-blue-600 hover:bg-blue-700 text-white text-lg py-6"
                data-testid="checkout-button"
              >
                <XCircle className="w-5 h-5 mr-2" />
                {loading ? 'Processing...' : 'Check Out'}
              </Button>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default CheckInOutPage;
