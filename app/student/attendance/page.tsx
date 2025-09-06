'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/hooks/useAuth';
import DashboardLayout from '@/components/dashboard/DashboardLayout';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Calendar } from '@/components/ui/calendar';
import { Progress } from '@/components/ui/progress';
import { 
  Select, 
  SelectContent, 
  SelectItem, 
  SelectTrigger, 
  SelectValue 
} from '@/components/ui/select';
import { 
  UserCheck, 
  UserX, 
  Calendar as CalendarIcon, 
  TrendingUp,
  BarChart3,
  Clock,
  Download
} from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function StudentAttendancePage() {
  const router = useRouter();
  const { user, loading: authLoading } = useAuth();
  const [selectedDate, setSelectedDate] = useState<Date>(new Date());
  const [selectedMonth, setSelectedMonth] = useState('january');

  useEffect(() => {
    if (!authLoading && (!user || user.role !== 'student')) {
      router.push('/auth/login');
    }
  }, [user, authLoading, router]);

  // Mock attendance data
  const attendanceStats = {
    totalDays: 120,
    presentDays: 115,
    absentDays: 5,
    lateArrivals: 2,
    attendanceRate: 95.8,
    monthlyRate: 96.7,
    weeklyRate: 100
  };

  const monthlyAttendance = [
    { month: 'August', present: 22, total: 23, rate: 95.7 },
    { month: 'September', present: 21, total: 22, rate: 95.5 },
    { month: 'October', present: 23, total: 23, rate: 100 },
    { month: 'November', present: 22, total: 22, rate: 100 },
    { month: 'December', present: 20, total: 21, rate: 95.2 },
    { month: 'January', present: 15, total: 15, rate: 100 }
  ];

  const recentAttendance = [
    { date: '2025-01-20', status: 'present', subject: 'Mathematics', time: '09:00 AM' },
    { date: '2025-01-19', status: 'present', subject: 'English', time: '10:00 AM' },
    { date: '2025-01-18', status: 'present', subject: 'Science', time: '11:00 AM' },
    { date: '2025-01-17', status: 'late', subject: 'Social Studies', time: '09:15 AM' },
    { date: '2025-01-16', status: 'present', subject: 'Mathematics', time: '09:00 AM' }
  ];

  const subjectAttendance = [
    { subject: 'Mathematics', present: 38, total: 40, rate: 95.0 },
    { subject: 'English', present: 39, total: 40, rate: 97.5 },
    { subject: 'Science', present: 37, total: 40, rate: 92.5 },
    { subject: 'Social Studies', present: 38, total: 40, rate: 95.0 },
    { subject: 'Physical Education', present: 40, total: 40, rate: 100 },
    { subject: 'Art', present: 36, total: 38, rate: 94.7 }
  ];

  if (authLoading) {
    return (
      <DashboardLayout>
        <div className="flex items-center justify-center h-64">
          <div className="text-center">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-purple-600 mx-auto"></div>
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
              <UserCheck className="h-8 w-8 text-purple-600" />
              <h1 className="text-3xl font-bold text-gray-900">My Attendance</h1>
            </div>
            <p className="text-gray-600 mt-2">Track your attendance record and patterns</p>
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
                  <p className="text-2xl font-bold text-purple-600">{attendanceStats.attendanceRate}%</p>
                </div>
                <BarChart3 className="h-8 w-8 text-purple-600" />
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

        {/* Subject-wise Attendance */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <BarChart3 className="h-5 w-5" />
              <span>Subject-wise Attendance</span>
            </CardTitle>
            <CardDescription>Your attendance record for each subject</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {subjectAttendance.map((subject, index) => (
                <div key={index} className="p-4 border rounded-lg">
                  <div className="flex justify-between items-center mb-2">
                    <h3 className="font-medium">{subject.subject}</h3>
                    <Badge variant="outline">{subject.rate}%</Badge>
                  </div>
                  <div className="space-y-2">
                    <Progress value={subject.rate} className="h-2" />
                    <p className="text-sm text-gray-500">
                      {subject.present} present out of {subject.total} classes
                    </p>
                  </div>
                </div>
              ))}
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
                      <p className="font-medium">{record.subject}</p>
                      <p className="text-sm text-gray-500">{record.date} • {record.time}</p>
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