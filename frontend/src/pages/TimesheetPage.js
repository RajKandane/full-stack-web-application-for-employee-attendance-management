import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { toast } from 'sonner';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../components/ui/select';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../components/ui/table';
import { Calendar } from 'lucide-react';
import { format } from 'date-fns';

const TimesheetPage = () => {
  const { api } = useAuth();
  const [attendances, setAttendances] = useState([]);
  const [loading, setLoading] = useState(false);
  const [month, setMonth] = useState(format(new Date(), 'M'));
  const [year, setYear] = useState(format(new Date(), 'yyyy'));

  useEffect(() => {
    fetchAttendances();
  }, [month, year]);

  const fetchAttendances = async () => {
    setLoading(true);
    try {
      const response = await api.get('/api/attendance/history', {
        params: { month, year }
      });
      setAttendances(response.data.attendances);
    } catch (error) {
      toast.error('Failed to fetch attendance history');
    } finally {
      setLoading(false);
    }
  };

  // ✅ NEW: Total hours calculation
  const calculateTotalHours = () => {
    let totalSeconds = 0;

    attendances.forEach((a) => {
      if (a.checkIn && a.checkOut) {
        const diff =
          (new Date(a.checkOut) - new Date(a.checkIn)) / 1000;
        totalSeconds += diff;
      }
    });

    const hours = Math.floor(totalSeconds / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = Math.floor(totalSeconds % 60);

    return `${hours}h ${minutes}m ${seconds}s`;
  };

  const months = [
    { value: '1', label: 'January' },
    { value: '2', label: 'February' },
    { value: '3', label: 'March' },
    { value: '4', label: 'April' },
    { value: '5', label: 'May' },
    { value: '6', label: 'June' },
    { value: '7', label: 'July' },
    { value: '8', label: 'August' },
    { value: '9', label: 'September' },
    { value: '10', label: 'October' },
    { value: '11', label: 'November' },
    { value: '12', label: 'December' }
  ];

  const years = Array.from({ length: 5 }, (_, i) => {
    const y = new Date().getFullYear() - 2 + i;
    return { value: y.toString(), label: y.toString() };
  });

  return (
    <div className="space-y-6" data-testid="timesheet-page">
      <Card className="border-slate-700 bg-slate-800/50">
        <CardHeader>
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div>
              <CardTitle className="text-2xl text-white">Timesheet</CardTitle>
              <CardDescription className="text-slate-400">
                View your attendance history and worked hours
              </CardDescription>
            </div>
            <div className="flex gap-2">
              <Select value={month} onValueChange={setMonth}>
                <SelectTrigger className="w-32 bg-slate-700 border-slate-600 text-white">
                  <SelectValue placeholder="Month" />
                </SelectTrigger>
                <SelectContent className="bg-slate-800 border-slate-700">
                  {months.map((m) => (
                    <SelectItem key={m.value} value={m.value} className="text-white hover:bg-slate-700">
                      {m.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>

              <Select value={year} onValueChange={setYear}>
                <SelectTrigger className="w-24 bg-slate-700 border-slate-600 text-white">
                  <SelectValue placeholder="Year" />
                </SelectTrigger>
                <SelectContent className="bg-slate-800 border-slate-700">
                  {years.map((y) => (
                    <SelectItem key={y.value} value={y.value} className="text-white hover:bg-slate-700">
                      {y.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardHeader>

        <CardContent>
          {/* ✅ FIXED TOTAL HOURS */}
          <div className="mb-4 p-4 bg-blue-500/10 border border-blue-500/20 rounded-lg">
            <div className="flex justify-between items-center">
              <span className="text-slate-300">Total Hours This Period:</span>
              <span className="text-2xl font-bold text-blue-500">
                {attendances.length > 0 ? calculateTotalHours() : '0h 0m 0s'}
              </span>
            </div>
          </div>

          {loading ? (
            <div className="text-center py-12 text-slate-400">Loading...</div>
          ) : attendances.length === 0 ? (
            <div className="text-center py-12">
              <Calendar className="w-16 h-16 text-slate-600 mx-auto mb-3" />
              <p className="text-slate-400">No attendance records found</p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow className="border-slate-700">
                    <TableHead className="text-slate-300">Date</TableHead>
                    <TableHead className="text-slate-300">Check In</TableHead>
                    <TableHead className="text-slate-300">Check Out</TableHead>
                    <TableHead className="text-slate-300 text-right">Total Hours</TableHead>
                  </TableRow>
                </TableHeader>

                <TableBody>
                  {attendances.map((attendance) => (
                    <TableRow key={attendance.id} className="border-slate-700">
                      <TableCell className="text-white">
                        {format(new Date(attendance.date), 'MMM dd, yyyy')}
                      </TableCell>
                      <TableCell className="text-slate-300">
                        {format(new Date(attendance.checkIn), 'hh:mm:ss a')}
                      </TableCell>
                      <TableCell className="text-slate-300">
                        {attendance.checkOut
                          ? format(new Date(attendance.checkOut), 'hh:mm:ss a')
                          : '-'}
                      </TableCell>
                      <TableCell className="text-right text-green-500 font-semibold">
                        {attendance.totalHours || '-'}
                      </TableCell>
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

export default TimesheetPage;