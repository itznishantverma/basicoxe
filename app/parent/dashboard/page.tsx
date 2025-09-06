'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/hooks/useAuth';
import DashboardLayout from '@/components/dashboard/DashboardLayout';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { 
  Users, 
  UserCheck, 
  BookOpen, 
  DollarSign, 
  Calendar, 
  Bell, 
  MessageCircle,
  Award,
  TrendingUp,
  Clock
} from 'lucide-react';

export default function ParentDashboardPage() {
  const router = useRouter();
  const { user, loading: authLoading } = useAuth();

  useEffect(() => {
    if (!authLoading && (!user || user.role !== 'parent')) {
      router.push('/auth/login');
    }
  }, [user, authLoading, router]);

  // Mock child data
  const childData = {
    name: 'Emma Wilson',
    class: '10A',
    rollNumber: '2024001',
    attendanceRate: 95.5,
    currentGrade: 'A',
    avatar: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg'
  };

  const subjects = [
    { name: 'Mathematics', grade: 'A', percentage: 92, teacher: 'Sarah Johnson' },
    { name: 'English', grade: 'A-', percentage: 88, teacher: 'Mike Davis' },
    { name: 'Science', grade: 'B+', percentage: 85, teacher: 'Lisa Brown' },
    { name: 'Social Studies', grade: 'A', percentage: 90, teacher: 'John Smith' }
  ];

  const upcomingEvents = [
    { title: 'Parent-Teacher Meeting', date: '2025-01-25', type: 'meeting' },
    { title: 'Mathematics Test', date: '2025-01-28', type: 'exam' },
    { title: 'Science Project Due', date: '2025-02-01', type: 'assignment' },
    { title: 'Annual Sports Day', date: '2025-02-05', type: 'event' }
  ];

  const recentMessages = [
    { from: 'Sarah Johnson', subject: 'Mathematics Progress Update', time: '2 hours ago', unread: true },
    { from: 'School Admin', subject: 'Fee Payment Reminder', time: '1 day ago', unread: false },
    { from: 'Lisa Brown', subject: 'Science Project Guidelines', time: '2 days ago', unread: false }
  ];

  if (authLoading) {
    return (
      <DashboardLayout>
        <div className="flex items-center justify-center h-64">
          <div className="text-center">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-orange-600 mx-auto"></div>
            <p className="mt-2 text-gray-600">Loading parent dashboard...</p>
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
              <Users className="h-8 w-8 text-orange-600" />
              <h1 className="text-3xl font-bold text-gray-900">Parent Dashboard</h1>
            </div>
            <p className="text-gray-600 mt-2">
              Welcome back, {user?.name}! Track your child's academic progress and stay connected.
            </p>
          </div>
          <Badge variant="default" className="bg-orange-600">
            Parent
          </Badge>
        </div>

        {/* Child Profile Card */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Users className="h-5 w-5" />
              <span>Child Profile</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center space-x-4">
              <Avatar className="w-16 h-16">
                <AvatarImage src={childData.avatar} />
                <AvatarFallback>
                  {childData.name.split(' ').map(n => n[0]).join('')}
                </AvatarFallback>
              </Avatar>
              <div className="flex-1">
                <h3 className="text-xl font-semibold">{childData.name}</h3>
                <p className="text-gray-600">Class {childData.class} • Roll No: {childData.rollNumber}</p>
                <div className="flex items-center space-x-4 mt-2">
                  <Badge variant="outline">Current Grade: {childData.currentGrade}</Badge>
                  <Badge variant="outline">Attendance: {childData.attendanceRate}%</Badge>
                </div>
              </div>
              <Button>View Full Profile</Button>
            </div>
          </CardContent>
        </Card>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Attendance Rate</CardTitle>
              <UserCheck className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-green-600">{childData.attendanceRate}%</div>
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
              <div className="text-2xl font-bold text-blue-600">{childData.currentGrade}</div>
              <p className="text-xs text-muted-foreground">
                Overall performance grade
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Upcoming Events</CardTitle>
              <Calendar className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-purple-600">{upcomingEvents.length}</div>
              <p className="text-xs text-muted-foreground">
                This month
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Unread Messages</CardTitle>
              <Bell className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-red-600">
                {recentMessages.filter(m => m.unread).length}
              </div>
              <p className="text-xs text-muted-foreground">
                From teachers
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
                <span>Academic Performance</span>
              </CardTitle>
              <CardDescription>Your child's grades across all subjects</CardDescription>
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
          {/* Recent Messages */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <MessageCircle className="h-5 w-5" />
                <span>Recent Messages</span>
              </CardTitle>
              <CardDescription>Communications from teachers and school</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {recentMessages.map((message, index) => (
                  <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                    <div className="flex items-center space-x-3">
                      <div className={`w-2 h-2 rounded-full ${message.unread ? 'bg-blue-500' : 'bg-gray-300'}`} />
                      <div>
                        <p className="font-medium">{message.from}</p>
                        <p className="text-sm text-gray-600">{message.subject}</p>
                        <p className="text-xs text-gray-500 flex items-center mt-1">
                          <Clock className="h-3 w-3 mr-1" />
                          {message.time}
                        </p>
                      </div>
                    </div>
                    {message.unread && (
                      <Badge variant="default" className="bg-blue-600">New</Badge>
                    )}
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Quick Actions */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <TrendingUp className="h-5 w-5" />
                <span>Quick Actions</span>
              </CardTitle>
              <CardDescription>Common parent tasks</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 gap-3">
                <div className="p-4 border rounded-lg hover:bg-gray-50 cursor-pointer text-center">
                  <UserCheck className="h-6 w-6 text-green-600 mx-auto mb-2" />
                  <p className="text-sm font-medium">View Attendance</p>
                </div>
                <div className="p-4 border rounded-lg hover:bg-gray-50 cursor-pointer text-center">
                  <BookOpen className="h-6 w-6 text-blue-600 mx-auto mb-2" />
                  <p className="text-sm font-medium">Check Grades</p>
                </div>
                <div className="p-4 border rounded-lg hover:bg-gray-50 cursor-pointer text-center">
                  <DollarSign className="h-6 w-6 text-purple-600 mx-auto mb-2" />
                  <p className="text-sm font-medium">Pay Fees</p>
                </div>
                <div className="p-4 border rounded-lg hover:bg-gray-50 cursor-pointer text-center">
                  <MessageCircle className="h-6 w-6 text-orange-600 mx-auto mb-2" />
                  <p className="text-sm font-medium">Message Teacher</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Progress Overview */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <TrendingUp className="h-5 w-5" />
              <span>Academic Progress</span>
            </CardTitle>
            <CardDescription>Your child's performance trends over time</CardDescription>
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