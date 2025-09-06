'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/hooks/useAuth';
import DashboardLayout from '@/components/dashboard/DashboardLayout';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { 
  User, 
  Mail, 
  Phone, 
  MapPin, 
  Calendar, 
  Users, 
  GraduationCap,
  Edit,
  Download,
  FileText,
  Award
} from 'lucide-react';

export default function StudentProfilePage() {
  const router = useRouter();
  const { user, loading: authLoading } = useAuth();

  useEffect(() => {
    if (!authLoading && (!user || user.role !== 'student')) {
      router.push('/auth/login');
    }
  }, [user, authLoading, router]);

  // Mock student profile data
  const studentProfile = {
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
    parentName: 'Robert Wilson',
    parentPhone: '+1 (555) 567-8901',
    parentEmail: 'robert.wilson@email.com',
    emergencyContact: '+1 (555) 567-8902',
    avatar: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg'
  };

  const academicInfo = {
    currentGrade: 'A',
    attendanceRate: 95.5,
    totalSubjects: 6,
    averageScore: 88.7,
    rank: 3,
    totalStudents: 32
  };

  const achievements = [
    { title: 'Mathematics Excellence Award', date: '2024-12-15', type: 'Academic' },
    { title: 'Perfect Attendance - November', date: '2024-11-30', type: 'Attendance' },
    { title: 'Science Fair Winner', date: '2024-10-20', type: 'Competition' },
    { title: 'Student of the Month', date: '2024-09-30', type: 'Recognition' }
  ];

  if (authLoading) {
    return (
      <DashboardLayout>
        <div className="flex items-center justify-center h-64">
          <div className="text-center">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-purple-600 mx-auto"></div>
            <p className="mt-2 text-gray-600">Loading profile...</p>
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
              <User className="h-8 w-8 text-purple-600" />
              <h1 className="text-3xl font-bold text-gray-900">My Profile</h1>
            </div>
            <p className="text-gray-600 mt-2">View and manage your personal information</p>
          </div>
          <div className="flex space-x-2">
            <Button variant="outline">
              <Download className="h-4 w-4 mr-2" />
              Download Profile
            </Button>
            <Button>
              <Edit className="h-4 w-4 mr-2" />
              Edit Profile
            </Button>
          </div>
        </div>

        {/* Profile Header */}
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center space-x-6">
              <Avatar className="w-24 h-24">
                <AvatarImage src={studentProfile.avatar} />
                <AvatarFallback className="text-2xl">
                  {studentProfile.name.split(' ').map(n => n[0]).join('')}
                </AvatarFallback>
              </Avatar>
              <div className="flex-1">
                <h2 className="text-2xl font-bold text-gray-900">{studentProfile.name}</h2>
                <p className="text-gray-600">Class {studentProfile.class}{studentProfile.section} • Roll No: {studentProfile.rollNumber}</p>
                <div className="flex items-center space-x-4 mt-3">
                  <Badge variant="outline">Current Grade: {academicInfo.currentGrade}</Badge>
                  <Badge variant="outline">Rank: {academicInfo.rank}/{academicInfo.totalStudents}</Badge>
                  <Badge variant="outline">Attendance: {academicInfo.attendanceRate}%</Badge>
                </div>
              </div>
              <div className="text-right">
                <p className="text-sm text-gray-500">Student ID</p>
                <p className="font-mono font-semibold">{studentProfile.admissionNumber}</p>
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
                  <p className="font-medium">{studentProfile.dateOfBirth}</p>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-600">Gender</label>
                  <p className="font-medium">{studentProfile.gender}</p>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium text-gray-600">Blood Group</label>
                  <p className="font-medium">{studentProfile.bloodGroup}</p>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-600">Admission Date</label>
                  <p className="font-medium">{studentProfile.admissionDate}</p>
                </div>
              </div>
              <div className="space-y-2">
                <div className="flex items-center space-x-2">
                  <Mail className="h-4 w-4 text-gray-400" />
                  <span className="text-sm">{studentProfile.email}</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Phone className="h-4 w-4 text-gray-400" />
                  <span className="text-sm">{studentProfile.phone}</span>
                </div>
                <div className="flex items-center space-x-2">
                  <MapPin className="h-4 w-4 text-gray-400" />
                  <span className="text-sm">{studentProfile.address}</span>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Parent/Guardian Information */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Users className="h-5 w-5" />
                <span>Parent/Guardian Information</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <label className="text-sm font-medium text-gray-600">Guardian Name</label>
                <p className="font-medium">{studentProfile.parentName}</p>
              </div>
              <div className="space-y-2">
                <div className="flex items-center space-x-2">
                  <Phone className="h-4 w-4 text-gray-400" />
                  <span className="text-sm">{studentProfile.parentPhone}</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Mail className="h-4 w-4 text-gray-400" />
                  <span className="text-sm">{studentProfile.parentEmail}</span>
                </div>
              </div>
              <div>
                <label className="text-sm font-medium text-gray-600">Emergency Contact</label>
                <p className="font-medium">{studentProfile.emergencyContact}</p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Academic Performance */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <GraduationCap className="h-5 w-5" />
              <span>Academic Performance</span>
            </CardTitle>
            <CardDescription>Your current academic standing and performance metrics</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              <div className="text-center p-4 bg-purple-50 rounded-lg">
                <div className="text-2xl font-bold text-purple-600">{academicInfo.currentGrade}</div>
                <p className="text-sm text-purple-700">Overall Grade</p>
              </div>
              <div className="text-center p-4 bg-blue-50 rounded-lg">
                <div className="text-2xl font-bold text-blue-600">{academicInfo.averageScore}%</div>
                <p className="text-sm text-blue-700">Average Score</p>
              </div>
              <div className="text-center p-4 bg-green-50 rounded-lg">
                <div className="text-2xl font-bold text-green-600">{academicInfo.attendanceRate}%</div>
                <p className="text-sm text-green-700">Attendance Rate</p>
              </div>
              <div className="text-center p-4 bg-orange-50 rounded-lg">
                <div className="text-2xl font-bold text-orange-600">#{academicInfo.rank}</div>
                <p className="text-sm text-orange-700">Class Rank</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Achievements */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Award className="h-5 w-5" />
              <span>Achievements & Awards</span>
            </CardTitle>
            <CardDescription>Your academic and extracurricular achievements</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {achievements.map((achievement, index) => (
                <div key={index} className="flex items-center space-x-3 p-4 border rounded-lg">
                  <div className="w-10 h-10 bg-yellow-100 rounded-lg flex items-center justify-center">
                    <Award className="h-5 w-5 text-yellow-600" />
                  </div>
                  <div className="flex-1">
                    <p className="font-medium">{achievement.title}</p>
                    <p className="text-sm text-gray-500">{achievement.date}</p>
                  </div>
                  <Badge variant="outline">{achievement.type}</Badge>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Documents */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <FileText className="h-5 w-5" />
              <span>Documents & Records</span>
            </CardTitle>
            <CardDescription>Important academic documents and certificates</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="p-4 border rounded-lg hover:bg-gray-50 cursor-pointer">
                <FileText className="h-8 w-8 text-blue-600 mb-2" />
                <h3 className="font-medium">Academic Transcript</h3>
                <p className="text-sm text-gray-500">Complete grade history</p>
                <Button variant="outline" size="sm" className="mt-2">
                  <Download className="h-4 w-4 mr-1" />
                  Download
                </Button>
              </div>
              <div className="p-4 border rounded-lg hover:bg-gray-50 cursor-pointer">
                <FileText className="h-8 w-8 text-green-600 mb-2" />
                <h3 className="font-medium">Attendance Certificate</h3>
                <p className="text-sm text-gray-500">Attendance record</p>
                <Button variant="outline" size="sm" className="mt-2">
                  <Download className="h-4 w-4 mr-1" />
                  Download
                </Button>
              </div>
              <div className="p-4 border rounded-lg hover:bg-gray-50 cursor-pointer">
                <FileText className="h-8 w-8 text-purple-600 mb-2" />
                <h3 className="font-medium">Character Certificate</h3>
                <p className="text-sm text-gray-500">Conduct and character</p>
                <Button variant="outline" size="sm" className="mt-2">
                  <Download className="h-4 w-4 mr-1" />
                  Download
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
}