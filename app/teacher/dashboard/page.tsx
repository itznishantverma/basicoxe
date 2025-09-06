'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/hooks/useAuth';
import { useDashboardStats } from '@/hooks/useData';
import DashboardLayout from '@/components/dashboard/DashboardLayout';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Users, UserCheck, BookOpen, Calendar, Clock, GraduationCap, FileText, Bell } from 'lucide-react';

export default function TeacherDashboardPage() {
  const router = useRouter();
  const { user, loading: authLoading } = useAuth();
  const { stats, loading: statsLoading, error } = useDashboardStats();

  useEffect(() => {
    if (!authLoading && (!user || user.role !== 'teacher')) {
      router.push('/auth/login');
    }
  }, [user, authLoading, router]);

  if (authLoading || statsLoading) {
    return (
      <DashboardLayout>
        <div className="flex items-center justify-center h-64">
          <div className="text-center">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-green-600 mx-auto"></div>
            <p className="mt-2 text-gray-600">Loading teacher dashboard...</p>
          </div>
        </div>
      </DashboardLayout>
    );
  }

  if (error || !stats) {
    return (
      <DashboardLayout>
        <div className="text-center py-12">
          <p className="text-red-600">Failed to load dashboard data</p>
        </div>
      </DashboardLayout>
    );
  }

  const myClasses = [
    { name: 'Class 10A', subject: 'Mathematics', students: 32, nextClass: '09:00 AM' },
    { name: 'Class 10B', subject: 'Mathematics', students: 30, nextClass: '11:00 AM' },
    { name: 'Class 11A', subject: 'Statistics', students: 28, nextClass: '02:00 PM' }
  ];

  const todaySchedule = [
    { time: '09:00 - 09:45', class: 'Class 10A', subject: 'Mathematics', room: 'Room 101' },
    { time: '10:00 - 10:45', class: 'Class 9B', subject: 'Algebra', room: 'Room 102' },
    { time: '11:00 - 11:45', class: 'Class 10B', subject: 'Mathematics', room: 'Room 101' },
    { time: '14:00 - 14:45', class: 'Class 11A', subject: 'Statistics', room: 'Room 103' }
  ];

  const pendingTasks = [
    { task: 'Grade Class 10A Math Test', priority: 'high', due: 'Today' },
    { task: 'Prepare Class 11A Statistics Quiz', priority: 'medium', due: 'Tomorrow' },
    { task: 'Submit Monthly Progress Report', priority: 'high', due: '2 days' },
    { task: 'Update Class 10B Attendance', priority: 'low', due: '3 days' }
  ];

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Teacher Header */}
        <div className="flex items-center justify-between">
          <div>
            <div className="flex items-center space-x-2">
              <GraduationCap className="h-8 w-8 text-green-600" />
              <h1 className="text-3xl font-bold text-gray-900">Teacher Dashboard</h1>
            </div>
            <p className="text-gray-600 mt-2">
              Welcome back, {user?.name}! Manage your classes and students effectively.
            </p>
          </div>
          <Badge variant="default" className="bg-green-600">
            Teacher
          </Badge>
        </div>

        {/* Teacher Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">My Classes</CardTitle>
              <BookOpen className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{myClasses.length}</div>
              <p className="text-xs text-muted-foreground">
                Active teaching assignments
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Students</CardTitle>
              <Users className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{myClasses.reduce((sum, cls) => sum + cls.students, 0)}</div>
              <p className="text-xs text-muted-foreground">
                Across all classes
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Today's Classes</CardTitle>
              <Clock className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{todaySchedule.length}</div>
              <p className="text-xs text-muted-foreground">
                Scheduled for today
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Pending Tasks</CardTitle>
              <FileText className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{pendingTasks.length}</div>
              <p className="text-xs text-muted-foreground">
                <span className="text-red-600">{pendingTasks.filter(t => t.priority === 'high').length} high priority</span>
              </p>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* My Classes */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <BookOpen className="h-5 w-5" />
                <span>My Classes</span>
              </CardTitle>
              <CardDescription>Your current teaching assignments</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {myClasses.map((cls, index) => (
                  <div key={index} className="flex items-center justify-between p-4 border rounded-lg hover:bg-gray-50">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                        <BookOpen className="h-5 w-5 text-green-600" />
                      </div>
                      <div>
                        <h3 className="font-medium">{cls.name}</h3>
                        <p className="text-sm text-gray-500">{cls.subject} • {cls.students} students</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-medium">Next: {cls.nextClass}</p>
                      <Badge variant="outline" className="mt-1">Active</Badge>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Today's Schedule */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Calendar className="h-5 w-5" />
                <span>Today's Schedule</span>
              </CardTitle>
              <CardDescription>Your classes for today</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {todaySchedule.map((schedule, index) => (
                  <div key={index} className="flex items-center space-x-3 p-3 border rounded-lg">
                    <div className="flex items-center space-x-2">
                      <Clock className="h-4 w-4 text-gray-400" />
                      <span className="text-sm font-medium">{schedule.time}</span>
                    </div>
                    <div className="flex-1">
                      <p className="font-medium">{schedule.class}</p>
                      <p className="text-sm text-gray-500">{schedule.subject} • {schedule.room}</p>
                    </div>
                    <Badge variant="outline">Scheduled</Badge>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Pending Tasks */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <FileText className="h-5 w-5" />
                <span>Pending Tasks</span>
              </CardTitle>
              <CardDescription>Tasks that need your attention</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {pendingTasks.map((task, index) => (
                  <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                    <div className="flex items-center space-x-3">
                      <div className={`w-3 h-3 rounded-full ${
                        task.priority === 'high' ? 'bg-red-500' :
                        task.priority === 'medium' ? 'bg-yellow-500' : 'bg-green-500'
                      }`} />
                      <div>
                        <p className="font-medium">{task.task}</p>
                        <p className="text-sm text-gray-500">Due: {task.due}</p>
                      </div>
                    </div>
                    <Badge variant={task.priority === 'high' ? 'destructive' : 'outline'}>
                      {task.priority}
                    </Badge>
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
              <CardDescription>Common teaching tasks</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 gap-3">
                <div className="p-4 border rounded-lg hover:bg-gray-50 cursor-pointer text-center">
                  <UserCheck className="h-6 w-6 text-blue-600 mx-auto mb-2" />
                  <p className="text-sm font-medium">Mark Attendance</p>
                </div>
                <div className="p-4 border rounded-lg hover:bg-gray-50 cursor-pointer text-center">
                  <FileText className="h-6 w-6 text-green-600 mx-auto mb-2" />
                  <p className="text-sm font-medium">Grade Assignments</p>
                </div>
                <div className="p-4 border rounded-lg hover:bg-gray-50 cursor-pointer text-center">
                  <BookOpen className="h-6 w-6 text-purple-600 mx-auto mb-2" />
                  <p className="text-sm font-medium">Create Quiz</p>
                </div>
                <div className="p-4 border rounded-lg hover:bg-gray-50 cursor-pointer text-center">
                  <Users className="h-6 w-6 text-orange-600 mx-auto mb-2" />
                  <p className="text-sm font-medium">View Students</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Class Performance Overview */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Users className="h-5 w-5" />
              <span>Class Performance Overview</span>
            </CardTitle>
            <CardDescription>Academic performance of your classes</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {myClasses.map((cls, index) => (
                <div key={index} className="space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="font-medium">{cls.name} - {cls.subject}</span>
                    <span className="text-sm text-gray-500">Average: 87%</span>
                  </div>
                  <Progress value={87} className="h-2" />
                  <div className="flex justify-between text-xs text-gray-500">
                    <span>Excellent: 45%</span>
                    <span>Good: 35%</span>
                    <span>Needs Improvement: 20%</span>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
}