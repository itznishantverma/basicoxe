'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/hooks/useAuth';
import DashboardLayout from '@/components/dashboard/DashboardLayout';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Progress } from '@/components/ui/progress';
import { 
  BookOpen, 
  Users, 
  Clock, 
  Calendar,
  TrendingUp,
  UserCheck,
  FileText,
  Plus
} from 'lucide-react';

export default function TeacherClassesPage() {
  const router = useRouter();
  const { user, loading: authLoading } = useAuth();

  useEffect(() => {
    if (!authLoading && (!user || user.role !== 'teacher')) {
      router.push('/auth/login');
    }
  }, [user, authLoading, router]);

  // Mock class data
  const myClasses = [
    {
      id: '1',
      name: 'Class 10A',
      subject: 'Mathematics',
      students: 32,
      schedule: 'Mon, Wed, Fri - 09:00 AM',
      room: 'Room 101',
      performance: 87,
      attendance: 94,
      nextClass: '2025-01-22 09:00',
      recentTopics: ['Quadratic Equations', 'Polynomials', 'Coordinate Geometry']
    },
    {
      id: '2',
      name: 'Class 10B',
      subject: 'Mathematics',
      students: 30,
      schedule: 'Tue, Thu - 10:00 AM',
      room: 'Room 101',
      performance: 82,
      attendance: 91,
      nextClass: '2025-01-23 10:00',
      recentTopics: ['Linear Equations', 'Trigonometry', 'Statistics']
    },
    {
      id: '3',
      name: 'Class 11A',
      subject: 'Statistics',
      students: 28,
      schedule: 'Mon, Wed - 02:00 PM',
      room: 'Room 103',
      performance: 89,
      attendance: 96,
      nextClass: '2025-01-22 14:00',
      recentTopics: ['Probability', 'Data Analysis', 'Regression']
    }
  ];

  const recentStudents = [
    { name: 'Emma Wilson', class: '10A', performance: 'Excellent', avatar: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg' },
    { name: 'James Johnson', class: '10B', performance: 'Good', avatar: 'https://images.pexels.com/photos/1040880/pexels-photo-1040880.jpeg' },
    { name: 'Sophia Davis', class: '11A', performance: 'Excellent', avatar: 'https://images.pexels.com/photos/1181686/pexels-photo-1181686.jpeg' },
    { name: 'Liam Brown', class: '10A', performance: 'Average', avatar: null }
  ];

  if (authLoading) {
    return (
      <DashboardLayout>
        <div className="flex items-center justify-center h-64">
          <div className="text-center">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-green-600 mx-auto"></div>
            <p className="mt-2 text-gray-600">Loading classes...</p>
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
              <BookOpen className="h-8 w-8 text-green-600" />
              <h1 className="text-3xl font-bold text-gray-900">My Classes</h1>
            </div>
            <p className="text-gray-600 mt-2">Manage your teaching assignments and student progress</p>
          </div>
          <Button className="bg-green-600 hover:bg-green-700">
            <Plus className="h-4 w-4 mr-2" />
            Create Assignment
          </Button>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Total Classes</p>
                  <p className="text-2xl font-bold">{myClasses.length}</p>
                </div>
                <BookOpen className="h-8 w-8 text-green-600" />
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Total Students</p>
                  <p className="text-2xl font-bold">{myClasses.reduce((sum, cls) => sum + cls.students, 0)}</p>
                </div>
                <Users className="h-8 w-8 text-blue-600" />
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Avg Performance</p>
                  <p className="text-2xl font-bold">86%</p>
                </div>
                <TrendingUp className="h-8 w-8 text-purple-600" />
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Avg Attendance</p>
                  <p className="text-2xl font-bold">94%</p>
                </div>
                <UserCheck className="h-8 w-8 text-orange-600" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Classes Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
          {myClasses.map((classItem) => (
            <Card key={classItem.id} className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle className="text-lg">{classItem.name}</CardTitle>
                    <CardDescription>{classItem.subject}</CardDescription>
                  </div>
                  <Badge variant="outline">{classItem.students} students</Badge>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center space-x-2 text-sm text-gray-600">
                  <Clock className="h-4 w-4" />
                  <span>{classItem.schedule}</span>
                </div>
                <div className="flex items-center space-x-2 text-sm text-gray-600">
                  <Calendar className="h-4 w-4" />
                  <span>{classItem.room}</span>
                </div>
                
                <div className="space-y-3">
                  <div>
                    <div className="flex justify-between text-sm mb-1">
                      <span>Performance</span>
                      <span className="font-medium">{classItem.performance}%</span>
                    </div>
                    <Progress value={classItem.performance} className="h-2" />
                  </div>
                  
                  <div>
                    <div className="flex justify-between text-sm mb-1">
                      <span>Attendance</span>
                      <span className="font-medium">{classItem.attendance}%</span>
                    </div>
                    <Progress value={classItem.attendance} className="h-2" />
                  </div>
                </div>

                <div>
                  <p className="text-sm font-medium text-gray-700 mb-2">Recent Topics:</p>
                  <div className="flex flex-wrap gap-1">
                    {classItem.recentTopics.slice(0, 2).map((topic, index) => (
                      <Badge key={index} variant="secondary" className="text-xs">
                        {topic}
                      </Badge>
                    ))}
                    {classItem.recentTopics.length > 2 && (
                      <Badge variant="secondary" className="text-xs">
                        +{classItem.recentTopics.length - 2} more
                      </Badge>
                    )}
                  </div>
                </div>

                <div className="flex space-x-2 pt-2">
                  <Button size="sm" className="flex-1">
                    <UserCheck className="h-4 w-4 mr-1" />
                    Attendance
                  </Button>
                  <Button size="sm" variant="outline" className="flex-1">
                    <FileText className="h-4 w-4 mr-1" />
                    Grades
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Recent Student Activity */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Users className="h-5 w-5" />
                <span>Recent Student Activity</span>
              </CardTitle>
              <CardDescription>Students who need attention</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {recentStudents.map((student, index) => (
                  <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                    <div className="flex items-center space-x-3">
                      <Avatar>
                        <AvatarImage src={student.avatar || undefined} />
                        <AvatarFallback>
                          {student.name.split(' ').map(n => n[0]).join('')}
                        </AvatarFallback>
                      </Avatar>
                      <div>
                        <p className="font-medium">{student.name}</p>
                        <p className="text-sm text-gray-500">Class {student.class}</p>
                      </div>
                    </div>
                    <Badge variant={
                      student.performance === 'Excellent' ? 'default' :
                      student.performance === 'Good' ? 'secondary' : 'outline'
                    }>
                      {student.performance}
                    </Badge>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Upcoming Schedule */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Calendar className="h-5 w-5" />
                <span>Upcoming Classes</span>
              </CardTitle>
              <CardDescription>Your next teaching sessions</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {myClasses.map((classItem, index) => (
                  <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                        <BookOpen className="h-5 w-5 text-green-600" />
                      </div>
                      <div>
                        <p className="font-medium">{classItem.name}</p>
                        <p className="text-sm text-gray-500">{classItem.subject}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-medium">Today</p>
                      <p className="text-xs text-gray-500">09:00 AM</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </DashboardLayout>
  );
}