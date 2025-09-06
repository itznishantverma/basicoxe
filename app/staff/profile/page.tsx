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
  Building,
  Edit,
  Download,
  FileText,
  Clock
} from 'lucide-react';

export default function StaffProfilePage() {
  const router = useRouter();
  const { user, loading: authLoading } = useAuth();

  useEffect(() => {
    if (!authLoading && (!user || user.role !== 'staff')) {
      router.push('/auth/login');
    }
  }, [user, authLoading, router]);

  // Mock staff profile data
  const staffProfile = {
    name: 'Lisa Brown',
    employeeId: 'STF001',
    department: 'Administration',
    designation: 'Office Manager',
    joiningDate: '2022-03-01',
    email: 'lisa.brown@springfield.edu',
    phone: '+1 (555) 678-9012',
    address: '456 Pine Avenue, Springfield, IL 62701',
    emergencyContact: '+1 (555) 678-9013',
    salary: 35000,
    status: 'active',
    avatar: 'https://images.pexels.com/photos/1181686/pexels-photo-1181686.jpeg'
  };

  const workInfo = {
    attendanceRate: 98.5,
    leaveBalance: 12,
    totalLeave: 24,
    workingDays: 5,
    workingHours: '09:00 AM - 05:00 PM',
    supervisor: 'John Smith'
  };

  const recentActivities = [
    { date: '2025-01-20', activity: 'Student Registration Processing', status: 'completed' },
    { date: '2025-01-19', activity: 'Document Verification', status: 'completed' },
    { date: '2025-01-18', activity: 'Parent Consultation', status: 'completed' },
    { date: '2025-01-17', activity: 'Fee Collection Support', status: 'completed' }
  ];

  const leaveHistory = [
    { type: 'Sick Leave', dates: '2024-12-15 to 2024-12-16', days: 2, status: 'approved' },
    { type: 'Personal Leave', dates: '2024-11-20', days: 1, status: 'approved' },
    { type: 'Annual Leave', dates: '2024-10-10 to 2024-10-12', days: 3, status: 'approved' }
  ];

  if (authLoading) {
    return (
      <DashboardLayout>
        <div className="flex items-center justify-center h-64">
          <div className="text-center">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-gray-600 mx-auto"></div>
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
              <User className="h-8 w-8 text-gray-600" />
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
                <AvatarImage src={staffProfile.avatar} />
                <AvatarFallback className="text-2xl">
                  {staffProfile.name.split(' ').map(n => n[0]).join('')}
                </AvatarFallback>
              </Avatar>
              <div className="flex-1">
                <h2 className="text-2xl font-bold text-gray-900">{staffProfile.name}</h2>
                <p className="text-gray-600">{staffProfile.designation} • {staffProfile.department}</p>
                <div className="flex items-center space-x-4 mt-3">
                  <Badge variant="outline">Employee ID: {staffProfile.employeeId}</Badge>
                  <Badge variant="outline">Attendance: {workInfo.attendanceRate}%</Badge>
                  <Badge variant="outline">Leave Balance: {workInfo.leaveBalance} days</Badge>
                </div>
              </div>
              <div className="text-right">
                <p className="text-sm text-gray-500">Status</p>
                <Badge variant="default">{staffProfile.status}</Badge>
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
                  <label className="text-sm font-medium text-gray-600">Joining Date</label>
                  <p className="font-medium">{staffProfile.joiningDate}</p>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-600">Department</label>
                  <p className="font-medium">{staffProfile.department}</p>
                </div>
              </div>
              <div className="space-y-2">
                <div className="flex items-center space-x-2">
                  <Mail className="h-4 w-4 text-gray-400" />
                  <span className="text-sm">{staffProfile.email}</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Phone className="h-4 w-4 text-gray-400" />
                  <span className="text-sm">{staffProfile.phone}</span>
                </div>
                <div className="flex items-center space-x-2">
                  <MapPin className="h-4 w-4 text-gray-400" />
                  <span className="text-sm">{staffProfile.address}</span>
                </div>
              </div>
              <div>
                <label className="text-sm font-medium text-gray-600">Emergency Contact</label>
                <p className="font-medium">{staffProfile.emergencyContact}</p>
              </div>
            </CardContent>
          </Card>

          {/* Work Information */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Building className="h-5 w-5" />
                <span>Work Information</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium text-gray-600">Working Hours</label>
                  <p className="font-medium">{workInfo.workingHours}</p>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-600">Working Days</label>
                  <p className="font-medium">{workInfo.workingDays} days/week</p>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium text-gray-600">Supervisor</label>
                  <p className="font-medium">{workInfo.supervisor}</p>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-600">Salary</label>
                  <p className="font-medium">${staffProfile.salary.toLocaleString()}/month</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Performance Metrics */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Clock className="h-5 w-5" />
              <span>Performance Metrics</span>
            </CardTitle>
            <CardDescription>Your work performance and attendance record</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="text-center p-4 bg-green-50 rounded-lg">
                <div className="text-2xl font-bold text-green-600">{workInfo.attendanceRate}%</div>
                <p className="text-sm text-green-700">Attendance Rate</p>
                <p className="text-xs text-green-600 mt-1">Excellent</p>
              </div>
              <div className="text-center p-4 bg-blue-50 rounded-lg">
                <div className="text-2xl font-bold text-blue-600">{workInfo.leaveBalance}</div>
                <p className="text-sm text-blue-700">Leave Days Available</p>
                <p className="text-xs text-blue-600 mt-1">Out of {workInfo.totalLeave}</p>
              </div>
              <div className="text-center p-4 bg-purple-50 rounded-lg">
                <div className="text-2xl font-bold text-purple-600">95%</div>
                <p className="text-sm text-purple-700">Task Completion</p>
                <p className="text-xs text-purple-600 mt-1">Outstanding</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Recent Activities */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <FileText className="h-5 w-5" />
                <span>Recent Activities</span>
              </CardTitle>
              <CardDescription>Your recent work activities and tasks</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {recentActivities.map((activity, index) => (
                  <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                    <div>
                      <p className="font-medium">{activity.activity}</p>
                      <p className="text-sm text-gray-500">{activity.date}</p>
                    </div>
                    <Badge variant="default" className="bg-green-100 text-green-800">
                      {activity.status}
                    </Badge>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Leave History */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Calendar className="h-5 w-5" />
                <span>Leave History</span>
              </CardTitle>
              <CardDescription>Your recent leave applications and history</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {leaveHistory.map((leave, index) => (
                  <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                    <div>
                      <p className="font-medium">{leave.type}</p>
                      <p className="text-sm text-gray-500">{leave.dates}</p>
                      <p className="text-xs text-gray-400">{leave.days} day(s)</p>
                    </div>
                    <Badge variant="default" className="bg-green-100 text-green-800">
                      {leave.status}
                    </Badge>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Documents */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <FileText className="h-5 w-5" />
              <span>Documents & Records</span>
            </CardTitle>
            <CardDescription>Important employment documents and certificates</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="p-4 border rounded-lg hover:bg-gray-50 cursor-pointer">
                <FileText className="h-8 w-8 text-blue-600 mb-2" />
                <h3 className="font-medium">Employment Contract</h3>
                <p className="text-sm text-gray-500">Official employment agreement</p>
                <Button variant="outline" size="sm" className="mt-2">
                  <Download className="h-4 w-4 mr-1" />
                  Download
                </Button>
              </div>
              <div className="p-4 border rounded-lg hover:bg-gray-50 cursor-pointer">
                <FileText className="h-8 w-8 text-green-600 mb-2" />
                <h3 className="font-medium">Attendance Record</h3>
                <p className="text-sm text-gray-500">Monthly attendance report</p>
                <Button variant="outline" size="sm" className="mt-2">
                  <Download className="h-4 w-4 mr-1" />
                  Download
                </Button>
              </div>
              <div className="p-4 border rounded-lg hover:bg-gray-50 cursor-pointer">
                <FileText className="h-8 w-8 text-purple-600 mb-2" />
                <h3 className="font-medium">Salary Slip</h3>
                <p className="text-sm text-gray-500">Latest salary statement</p>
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