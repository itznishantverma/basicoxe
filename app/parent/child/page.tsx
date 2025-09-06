'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/hooks/useAuth';
import DashboardLayout from '@/components/dashboard/DashboardLayout';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Progress } from '@/components/ui/progress';
import { 
  User, 
  Mail, 
  Phone, 
  MapPin, 
  Calendar, 
  Users, 
  GraduationCap,
  BookOpen,
  UserCheck,
  Award,
  Download,
  MessageCircle
} from 'lucide-react';

export default function ParentChildPage() {
  const router = useRouter();
  const { user, loading: authLoading } = useAuth();

  useEffect(() => {
    if (!authLoading && (!user || user.role !== 'parent')) {
      router.push('/auth/login');
    }
  }, [user, authLoading, router]);

  // Mock child data
  const childProfile = {
    name: 'Emma Wilson',
    rollNumber: '2024001',
    admissionNumber: 'SHS2024001',
    class: '10',
    section: 'A',
    dateOfBirth: '2009-03-15',
    gender: 'Female',
    bloodGroup: 'O+',
    admissionDate: '2024-06-15',
    email: 'emma.wilson@student.springfield.edu',
    phone: '+1 (555) 456-7890',
    address: '123 Oak Street, Springfield, IL 62701',
    emergencyContact: '+1 (555) 567-8902',
    avatar: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg'
  };

  const academicInfo = {
    currentGrade: 'A',
    attendanceRate: 95.5,
    totalSubjects: 6,
    averageScore: 88.7,
    rank: 3,
    totalStudents: 32,
    classTeacher: 'Sarah Johnson'
  };

  const subjects = [
    { name: 'Mathematics', grade: 'A', percentage: 92, teacher: 'Sarah Johnson' },
    { name: 'English', grade: 'A-', percentage: 88, teacher: 'Mike Davis' },
    { name: 'Science', grade: 'B+', percentage: 85, teacher: 'Lisa Brown' },
    { name: 'Social Studies', grade: 'A', percentage: 90, teacher: 'John Smith' },
    { name: 'Physical Education', grade: 'A+', percentage: 96, teacher: 'Tom Wilson' },
    { name: 'Art', grade: 'B+', percentage: 84, teacher: 'Mary Johnson' }
  ];

  const recentActivities = [
    { date: '2025-01-20', activity: 'Mathematics Test', score: '92/100', grade: 'A' },
    { date: '2025-01-18', activity: 'English Essay Submission', score: '85/100', grade: 'B+' },
    { date: '2025-01-15', activity: 'Science Project Presentation', score: '88/100', grade: 'A-' },
    { date: '2025-01-12', activity: 'Social Studies Quiz', score: '90/100', grade: 'A' }
  ];

  const upcomingEvents = [
    { title: 'Parent-Teacher Meeting', date: '2025-01-25', type: 'meeting' },
    { title: 'Mathematics Test', date: '2025-01-28', type: 'exam' },
    { title: 'Science Project Due', date: '2025-02-01', type: 'assignment' },
    { title: 'Annual Sports Day', date: '2025-02-05', type: 'event' }
  ];

  if (authLoading) {
    return (
      <DashboardLayout>
        <div className="flex items-center justify-center h-64">
          <div className="text-center">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-orange-600 mx-auto"></div>
            <p className="mt-2 text-gray-600">Loading child profile...</p>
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
              <h1 className="text-3xl font-bold text-gray-900">My Child's Profile</h1>
            </div>
            <p className="text-gray-600 mt-2">Complete overview of your child's academic journey</p>
          </div>
          <div className="flex space-x-2">
            <Button variant="outline">
              <MessageCircle className="h-4 w-4 mr-2" />
              Message Teacher
            </Button>
            <Button variant="outline">
              <Download className="h-4 w-4 mr-2" />
              Download Report
            </Button>
          </div>
        </div>

        {/* Child Profile Header */}
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center space-x-6">
              <Avatar className="w-24 h-24">
                <AvatarImage src={childProfile.avatar} />
                <AvatarFallback className="text-2xl">
                  {childProfile.name.split(' ').map(n => n[0]).join('')}
                </AvatarFallback>
              </Avatar>
              <div className="flex-1">
                <h2 className="text-2xl font-bold text-gray-900">{childProfile.name}</h2>
                <p className="text-gray-600">Class {childProfile.class}{childProfile.section} • Roll No: {childProfile.rollNumber}</p>
                <p className="text-sm text-gray-500 mt-1">Class Teacher: {academicInfo.classTeacher}</p>
                <div className="flex items-center space-x-4 mt-3">
                  <Badge variant="outline">Current Grade: {academicInfo.currentGrade}</Badge>
                  <Badge variant="outline">Rank: {academicInfo.rank}/{academicInfo.totalStudents}</Badge>
                  <Badge variant="outline">Attendance: {academicInfo.attendanceRate}%</Badge>
                </div>
              </div>
              <div className="text-right">
                <p className="text-sm text-gray-500">Student ID</p>
                <p className="font-mono font-semibold">{childProfile.admissionNumber}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Personal Information */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <User className="h-5 w-5" />
                <span>Personal Information</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium text-gray-600">Date of Birth</label>
                  <p className="font-medium">{childProfile.dateOfBirth}</p>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-600">Gender</label>
                  <p className="font-medium">{childProfile.gender}</p>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium text-gray-600">Blood Group</label>
                  <p className="font-medium">{childProfile.bloodGroup}</p>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-600">Admission Date</label>
                  <p className="font-medium">{childProfile.admissionDate}</p>
                </div>
              </div>
              <div className="space-y-2">
                <div className="flex items-center space-x-2">
                  <Mail className="h-4 w-4 text-gray-400" />
                  <span className="text-sm">{childProfile.email}</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Phone className="h-4 w-4 text-gray-400" />
                  <span className="text-sm">{childProfile.phone}</span>
                </div>
                <div className="flex items-center space-x-2">
                  <MapPin className="h-4 w-4 text-gray-400" />
                  <span className="text-sm">{childProfile.address}</span>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Academic Performance */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <GraduationCap className="h-5 w-5" />
                <span>Academic Performance</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 gap-4 mb-6">
                <div className="text-center p-4 bg-purple-50 rounded-lg">
                  <div className="text-2xl font-bold text-purple-600">{academicInfo.currentGrade}</div>
                  <p className="text-sm text-purple-700">Overall Grade</p>
                </div>
                <div className="text-center p-4 bg-blue-50 rounded-lg">
                  <div className="text-2xl font-bold text-blue-600">#{academicInfo.rank}</div>
                  <p className="text-sm text-blue-700">Class Rank</p>
                </div>
              </div>
              <div className="space-y-3">
                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span>Average Score</span>
                    <span className="font-medium">{academicInfo.averageScore}%</span>
                  </div>
                  <Progress value={academicInfo.averageScore} className="h-2" />
                </div>
                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span>Attendance Rate</span>
                    <span className="font-medium">{academicInfo.attendanceRate}%</span>
                  </div>
                  <Progress value={academicInfo.attendanceRate} className="h-2" />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Subject Performance */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <BookOpen className="h-5 w-5" />
              <span>Subject Performance</span>
            </CardTitle>
            <CardDescription>Your child's grades across all subjects</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {subjects.map((subject, index) => (
                <div key={index} className="p-4 border rounded-lg">
                  <div className="flex justify-between items-center mb-3">
                    <div>
                      <h3 className="font-semibold">{subject.name}</h3>
                      <p className="text-sm text-gray-500">Teacher: {subject.teacher}</p>
                    </div>
                    <Badge variant="outline">{subject.grade}</Badge>
                  </div>
                  <div className="space-y-2">
                    <Progress value={subject.percentage} className="h-2" />
                    <p className="text-sm text-gray-600">{subject.percentage}% average score</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Recent Activities */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Award className="h-5 w-5" />
                <span>Recent Academic Activities</span>
              </CardTitle>
              <CardDescription>Latest assignments, tests, and projects</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {recentActivities.map((activity, index) => (
                  <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                    <div>
                      <p className="font-medium">{activity.activity}</p>
                      <p className="text-sm text-gray-500">{activity.date}</p>
                    </div>
                    <div className="text-right">
                      <p className="font-semibold">{activity.score}</p>
                      <Badge variant="outline">{activity.grade}</Badge>
                    </div>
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

        {/* Communication */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <MessageCircle className="h-5 w-5" />
              <span>Teacher Communication</span>
            </CardTitle>
            <CardDescription>Stay connected with your child's teachers</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {subjects.slice(0, 3).map((subject, index) => (
                <div key={index} className="p-4 border rounded-lg hover:bg-gray-50">
                  <div className="flex items-center space-x-3 mb-3">
                    <div className="w-10 h-10 bg-orange-100 rounded-lg flex items-center justify-center">
                      <BookOpen className="h-5 w-5 text-orange-600" />
                    </div>
                    <div>
                      <p className="font-medium">{subject.teacher}</p>
                      <p className="text-sm text-gray-500">{subject.name}</p>
                    </div>
                  </div>
                  <Button variant="outline" size="sm" className="w-full">
                    <MessageCircle className="h-4 w-4 mr-2" />
                    Send Message
                  </Button>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
}