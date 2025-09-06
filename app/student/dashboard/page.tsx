'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/hooks/useAuth';
import DashboardLayout from '@/components/dashboard/DashboardLayout';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Button } from '@/components/ui/button';
import { 
  BookOpen, 
  Calendar, 
  Clock, 
  GraduationCap, 
  FileText, 
  Bell, 
  UserCheck,
  DollarSign,
  Award,
  TrendingUp,
  Download
} from 'lucide-react';

export default function StudentDashboardPage() {
  const router = useRouter();
  const { user, loading: authLoading } = useAuth();

  useEffect(() => {
    if (!authLoading && (!user || user.role !== 'student')) {
      router.push('/auth/login');
    }
  }, [user, authLoading, router]);

  if (authLoading) {
    return (
      <DashboardLayout>
        <div className="flex items-center justify-center h-64">
          <div className="text-center">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-purple-600 mx-auto"></div>
            <p className="mt-2 text-gray-600">Loading student dashboard...</p>
          </div>
        </div>
      </DashboardLayout>
    );
  }

  const studentData = {
    name: 'Emma Wilson',
    rollNumber: '2024001',
    class: '10A',
    attendanceRate: 95.5,
    currentGrade: 'A',
    totalSubjects: 6,
    pendingAssignments: 3,
    upcomingExams: 2
  };

  const subjects = [
    { name: 'Mathematics', grade: 'A', percentage: 92, teacher: 'Sarah Johnson' },
    { name: 'English', grade: 'A-', percentage: 88, teacher: 'Mike Davis' },
    { name: 'Science', grade: 'B+', percentage: 85, teacher: 'Lisa Brown' },
    { name: 'Social Studies', grade: 'A', percentage: 90, teacher: 'John Smith' },
    { name: 'Physical Education', grade: 'A+', percentage: 96, teacher: 'Tom Wilson' },
    { name: 'Art', grade: 'B+', percentage: 84, teacher: 'Mary Johnson' }
  ];

  const upcomingEvents = [
    { title: 'Mathematics Unit Test', date: '2025-01-25', type: 'exam' },
    { title: 'Science Project Submission', date: '2025-01-28', type: 'assignment' },
    { title: 'Parent-Teacher Meeting', date: '2025-02-01', type: 'meeting' },
    { title: 'Annual Sports Day', date: '2025-02-05', type: 'event' }
  ];

  const recentGrades = [
    { subject: 'Mathematics', assignment: 'Chapter 5 Test', grade: 'A', marks: '92/100', date: '2025-01-15' },
    { subject: 'English', assignment: 'Essay Writing', grade: 'B+', marks: '85/100', date: '2025-01-12' },
    { subject: 'Science', assignment: 'Lab Report', grade: 'A-', marks: '88/100', date: '2025-01-10' }
  ];

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Student Header */}
        <div className="flex items-center justify-between">
          <div>
            <div className="flex items-center space-x-2">
              <GraduationCap className="h-8 w-8 text-purple-600" />
              <h1 className="text-3xl font-bold text-gray-900">Student Dashboard</h1>
            </div>
            <p className="text-gray-600 mt-2">
              Welcome back, {studentData.name}! Track your academic progress and stay updated.
            </p>
          </div>
          <Badge variant="default" className="bg-purple-600">
            Student - Class {studentData.class}
          </Badge>
        </div>

        {/* Student Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Attendance Rate</CardTitle>
              <UserCheck className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-green-600">{studentData.attendanceRate}%</div>
              <p className="text-xs text-muted-foreground">
                Excellent attendance record
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Current Grade</CardTitle>
              <Award className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-blue-600">{studentData.currentGrade}</div>
              <p className="text-xs text-muted-foreground">
                Overall performance grade
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Pending Tasks</CardTitle>
              <FileText className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-orange-600">{studentData.pendingAssignments}</div>
              <p className="text-xs text-muted-foreground">
                Assignments to complete
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Upcoming Exams</CardTitle>
              <BookOpen className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-red-600">{studentData.upcomingExams}</div>
              <p className="text-xs text-muted-foreground">
                Exams this month
              </p>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Subject Performance */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <BookOpen className="h-5 w-5" />
                <span>Subject Performance</span>
              </CardTitle>
              <CardDescription>Your grades across all subjects</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {subjects.map((subject, index) => (
                  <div key={index} className="space-y-2">
                    <div className="flex justify-between items-center">
                      <div>
                        <span className="font-medium">{subject.name}</span>
                        <span className="text-sm text-gray-500 ml-2">({subject.teacher})</span>
                      </div>
                      <div className="text-right">
                        <Badge variant="outline" className="mr-2">{subject.grade}</Badge>
                        <span className="text-sm font-medium">{subject.percentage}%</span>
                      </div>
                    </div>
                    <Progress value={subject.percentage} className="h-2" />
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Upcoming Events */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Calendar className="h-5 w-5" />
                <span>Upcoming Events</span>
              </CardTitle>
              <CardDescription>Important dates and deadlines</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {upcomingEvents.map((event, index) => (
                  <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                    <div className="flex items-center space-x-3">
                      <div className={`w-3 h-3 rounded-full ${
                        event.type === 'exam' ? 'bg-red-500' :
                        event.type === 'assignment' ? 'bg-orange-500' :
                        event.type === 'meeting' ? 'bg-blue-500' : 'bg-green-500'
                      }`} />
                      <div>
                        <p className="font-medium">{event.title}</p>
                        <p className="text-sm text-gray-500">{event.date}</p>
                      </div>
                    </div>
                    <Badge variant="outline">
                      {event.type}
                    </Badge>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Recent Grades */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Award className="h-5 w-5" />
                <span>Recent Grades</span>
              </CardTitle>
              <CardDescription>Your latest assignment and test results</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {recentGrades.map((grade, index) => (
                  <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                    <div>
                      <p className="font-medium">{grade.subject}</p>
                      <p className="text-sm text-gray-500">{grade.assignment}</p>
                      <p className="text-xs text-gray-400">{grade.date}</p>
                    </div>
                    <div className="text-right">
                      <Badge variant="outline" className="mb-1">{grade.grade}</Badge>
                      <p className="text-sm font-medium">{grade.marks}</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Quick Actions */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Bell className="h-5 w-5" />
                <span>Quick Actions</span>
              </CardTitle>
              <CardDescription>Common student tasks</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 gap-3">
                <div className="p-4 border rounded-lg hover:bg-gray-50 cursor-pointer text-center">
                  <FileText className="h-6 w-6 text-blue-600 mx-auto mb-2" />
                  <p className="text-sm font-medium">View Assignments</p>
                </div>
                <div className="p-4 border rounded-lg hover:bg-gray-50 cursor-pointer text-center">
                  <Calendar className="h-6 w-6 text-green-600 mx-auto mb-2" />
                  <p className="text-sm font-medium">Check Timetable</p>
                </div>
                <div className="p-4 border rounded-lg hover:bg-gray-50 cursor-pointer text-center">
                  <DollarSign className="h-6 w-6 text-purple-600 mx-auto mb-2" />
                  <p className="text-sm font-medium">Fee Status</p>
                </div>
                <div className="p-4 border rounded-lg hover:bg-gray-50 cursor-pointer text-center">
                  <Download className="h-6 w-6 text-orange-600 mx-auto mb-2" />
                  <p className="text-sm font-medium">Download Reports</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Academic Progress */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <TrendingUp className="h-5 w-5" />
              <span>Academic Progress</span>
            </CardTitle>
            <CardDescription>Your performance trends over time</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="text-center">
                <div className="text-2xl font-bold text-green-600">95.5%</div>
                <p className="text-sm text-gray-500">Attendance Rate</p>
                <p className="text-xs text-green-600 mt-1">+2.1% from last term</p>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-blue-600">88.7%</div>
                <p className="text-sm text-gray-500">Average Score</p>
                <p className="text-xs text-blue-600 mt-1">+3.5% from last term</p>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-purple-600">A</div>
                <p className="text-sm text-gray-500">Overall Grade</p>
                <p className="text-xs text-purple-600 mt-1">Maintained excellence</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
}