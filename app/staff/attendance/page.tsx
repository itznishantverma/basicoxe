'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/hooks/useAuth';
import DashboardLayout from '@/components/dashboard/DashboardLayout';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Calendar } from '@/components/ui/calendar';
import { Progress } from '@/components/ui/progress';
import { Button } from '@/components/ui/button';
import { 
  UserCheck, 
  UserX, 
  Calendar as CalendarIcon, 
  TrendingUp,
  BarChart3,
  Clock,
  Download
} from 'lucide-react';

export default function StaffAttendancePage() {
  const router = useRouter();
  const { user, loading: authLoading } = useAuth();
  const [selectedDate, setSelectedDate] = useState<Date>(new Date());

  useEffect(() => {
    if (!authLoading && (!user || user.role !== 'staff')) {
      router.push('/auth/login');
    }
  }, [user, authLoading, router]);

  // Mock attendance data
  const attendanceStats = {
    totalDays: 120,
    presentDays: 118,
    absentDays: 2,
    lateArrivals: 1,
    attendanceRate: 98.3,
    monthlyRate: 100,
    weeklyRate: 100
  };

  const monthlyAttendance = [
    { month: 'August', present: 23, total: 23, rate: 100 },
    { month: 'September', present: 22, total: 22, rate: 100 },
    { month: 'October', present: 22, total: 23, rate: 95.7 },
    { month: 'November', present: 22, total: 22, rate: 100 },
    { month: 'December', present: 21, total: 21, rate: 100 },
    { month: 'January', present: 15, total: 15, rate: 100 }
  ];

  const recentAttendance = [
    { date: '2025-01-20', status: 'present', checkIn: '08:55 AM', checkOut: '05:10 PM' },
    { date: '2025-01-19', status: 'present', checkIn: '09:00 AM', checkOut: '05:05 PM' },
    { date: '2025-01-18', status: 'present', checkIn: '08:58 AM', checkOut: '05:15 PM' },
    { date: '2025-01-17', status: 'late', checkIn: '09:15 AM', checkOut: '05:20 PM' },
    { date: '2025-01-16', status: 'present', checkIn: '08:55 AM', checkOut: '05:00 PM' }
  ];

  const workingHours = {
    standardHours: '09:00 AM - 05:00 PM',
    totalHoursThisWeek: 40,
    averageCheckIn: '08:58 AM',
    averageCheckOut: '05:08 PM'
  };

  if (authLoading) {
    return (
      <DashboardLayout>
        <div className="flex items-center justify-center h-64">
          <div className="text-center">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-gray-600 mx-auto"></div>
            <p className="mt-2 text-gray-600">Loading attendance...</p>
          </div>
        </div>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <div className="flex items-center space-x-2">
              <UserCheck className="h-8 w-8 text-gray-600" />
              <h1 className="text-3xl font-bold text-gray-900">My Attendance</h1>
            </div>
            <p className="text-gray-600 mt-2">Track your attendance record and working hours</p>
          </div>
          <Button variant="outline">
            <Download className="h-4 w-4 mr-2" />
            Download Report
          </Button>
        </div>

        {/* Attendance Overview */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Present Days</p>
                  <p className="text-2xl font-bold text-green-600">{attendanceStats.presentDays}</p>
                </div>
                <UserCheck className="h-8 w-8 text-green-600" />
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Absent Days</p>
                  <p className="text-2xl font-bold text-red-600">{attendanceStats.absentDays}</p>
                </div>
                <UserX className="h-8 w-8 text-red-600" />
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Attendance Rate</p>
                  <p className="text-2xl font-bold text-gray-600">{attendanceStats.attendanceRate}%</p>
                </div>
                <BarChart3 className="h-8 w-8 text-gray-600" />
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Late Arrivals</p>
                  <p className="text-2xl font-bold text-orange-600">{attendanceStats.lateArrivals}</p>
                </div>
                <Clock className="h-8 w-8 text-orange-600" />
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Calendar View */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <CalendarIcon className="h-5 w-5" />
                <span>Attendance Calendar</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <Calendar
                mode="single"
                selected={selectedDate}
                onSelect={(date) => date && setSelectedDate(date)}
                className="rounded-md border"
              />
              <div className="mt-4 space-y-2">
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                  <span className="text-sm">Present</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                  <span className="text-sm">Absent</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 bg-orange-500 rounded-full"></div>
                  <span className="text-sm">Late</span>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Monthly Trends */}
          <Card className="lg:col-span-2">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <TrendingUp className="h-5 w-5" />
                <span>Monthly Attendance Trends</span>
              </CardTitle>
              <CardDescription>Your attendance patterns over the academic year</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {monthlyAttendance.map((month, index) => (
                  <div key={index} className="space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="font-medium">{month.month}</span>
                      <div className="text-right">
                        <span className="text-sm font-medium">{month.present}/{month.total} days</span>
                        <span className="text-xs text-gray-500 ml-2">({month.rate}%)</span>
                      </div>
                    </div>
                    <Progress value={month.rate} className="h-2" />
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Working Hours Summary */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Clock className="h-5 w-5" />
              <span>Working Hours Summary</span>
            </CardTitle>
            <CardDescription>Your working hours and time tracking</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              <div className="text-center p-4 bg-blue-50 rounded-lg">
                <div className="text-lg font-bold text-blue-600">{workingHours.standardHours}</div>
                <p className="text-sm text-blue-700">Standard Hours</p>
              </div>
              <div className="text-center p-4 bg-green-50 rounded-lg">
                <div className="text-lg font-bold text-green-600">{workingHours.totalHoursThisWeek}h</div>
                <p className="text-sm text-green-700">This Week</p>
              </div>
              <div className="text-center p-4 bg-purple-50 rounded-lg">
                <div className="text-lg font-bold text-purple-600">{workingHours.averageCheckIn}</div>
                <p className="text-sm text-purple-700">Avg Check-in</p>
              </div>
              <div className="text-center p-4 bg-orange-50 rounded-lg">
                <div className="text-lg font-bold text-orange-600">{workingHours.averageCheckOut}</div>
                <p className="text-sm text-orange-700">Avg Check-out</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Recent Attendance */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Clock className="h-5 w-5" />
              <span>Recent Attendance</span>
            </CardTitle>
            <CardDescription>Your attendance record for the past week</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {recentAttendance.map((record, index) => (
                <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                  <div className="flex items-center space-x-3">
                    <div className={`w-3 h-3 rounded-full ${
                      record.status === 'present' ? 'bg-green-500' :
                      record.status === 'late' ? 'bg-orange-500' : 'bg-red-500'
                    }`} />
                    <div>
                      <p className="font-medium">{record.date}</p>
                      <p className="text-sm text-gray-500">
                        In: {record.checkIn} • Out: {record.checkOut}
                      </p>
                    </div>
                  </div>
                  <Badge variant={
                    record.status === 'present' ? 'default' :
                    record.status === 'late' ? 'secondary' : 'destructive'
                  }>
                    {record.status}
                  </Badge>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
}