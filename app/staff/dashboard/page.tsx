'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/hooks/useAuth';
import DashboardLayout from '@/components/dashboard/DashboardLayout';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { 
  Users, 
  Clock, 
  Calendar, 
  FileText, 
  Bell, 
  UserCheck,
  Settings,
  MessageCircle
} from 'lucide-react';

export default function StaffDashboardPage() {
  const router = useRouter();
  const { user, loading: authLoading } = useAuth();

  useEffect(() => {
    if (!authLoading && (!user || user.role !== 'staff')) {
      router.push('/auth/login');
    }
  }, [user, authLoading, router]);

  // Mock staff data
  const staffData = {
    name: 'Lisa Brown',
    employeeId: 'STF001',
    department: 'Administration',
    designation: 'Office Manager',
    attendanceRate: 98.5,
    leaveBalance: 12
  };

  const todaySchedule = [
    { time: '09:00 - 10:00', task: 'Staff Meeting', location: 'Conference Room' },
    { time: '10:30 - 12:00', task: 'Student Registration', location: 'Admin Office' },
    { time: '14:00 - 15:30', task: 'Document Processing', location: 'Office' },
    { time: '16:00 - 17:00', task: 'Parent Consultation', location: 'Reception' }
  ];

  const recentNotifications = [
    { title: 'Monthly Staff Meeting', message: 'Scheduled for tomorrow at 10:00 AM', time: '2 hours ago', type: 'meeting' },
    { title: 'Leave Request Update', message: 'Your leave request has been approved', time: '1 day ago', type: 'leave' },
    { title: 'System Maintenance', message: 'Scheduled maintenance this weekend', time: '2 days ago', type: 'system' }
  ];

  const quickStats = [
    { title: 'Attendance Rate', value: '98.5%', icon: UserCheck, color: 'text-green-600' },
    { title: 'Leave Balance', value: '12 days', icon: Calendar, color: 'text-blue-600' },
    { title: 'Tasks Today', value: '4', icon: FileText, color: 'text-purple-600' },
    { title: 'Messages', value: '3', icon: MessageCircle, color: 'text-orange-600' }
  ];

  if (authLoading) {
    return (
      <DashboardLayout>
        <div className="flex items-center justify-center h-64">
          <div className="text-center">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-gray-600 mx-auto"></div>
            <p className="mt-2 text-gray-600">Loading staff dashboard...</p>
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
              <Users className="h-8 w-8 text-gray-600" />
              <h1 className="text-3xl font-bold text-gray-900">Staff Dashboard</h1>
            </div>
            <p className="text-gray-600 mt-2">
              Welcome back, {staffData.name}! Manage your daily tasks and stay updated.
            </p>
          </div>
          <Badge variant="default" className="bg-gray-600">
            Staff Member
          </Badge>
        </div>

        {/* Staff Profile Card */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Users className="h-5 w-5" />
              <span>Staff Profile</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-xl font-semibold">{staffData.name}</h3>
                <p className="text-gray-600">{staffData.designation} • {staffData.department}</p>
                <p className="text-sm text-gray-500 mt-1">Employee ID: {staffData.employeeId}</p>
              </div>
              <Button variant="outline">
                <Settings className="h-4 w-4 mr-2" />
                Edit Profile
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {quickStats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <Card key={index}>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">{stat.title}</CardTitle>
                  <Icon className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className={`text-2xl font-bold ${stat.color}`}>{stat.value}</div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Today's Schedule */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Clock className="h-5 w-5" />
                <span>Today's Schedule</span>
              </CardTitle>
              <CardDescription>Your tasks and appointments for today</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {todaySchedule.map((item, index) => (
                  <div key={index} className="flex items-center space-x-3 p-3 border rounded-lg">
                    <div className="flex items-center space-x-2">
                      <Clock className="h-4 w-4 text-gray-400" />
                      <span className="text-sm font-medium">{item.time}</span>
                    </div>
                    <div className="flex-1">
                      <p className="font-medium">{item.task}</p>
                      <p className="text-sm text-gray-500">{item.location}</p>
                    </div>
                    <Badge variant="outline">Scheduled</Badge>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Recent Notifications */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Bell className="h-5 w-5" />
                <span>Recent Notifications</span>
              </CardTitle>
              <CardDescription>Important updates and announcements</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {recentNotifications.map((notification, index) => (
                  <div key={index} className="flex items-start space-x-3 p-3 border rounded-lg">
                    <div className={`w-3 h-3 rounded-full mt-2 ${
                      notification.type === 'meeting' ? 'bg-blue-500' :
                      notification.type === 'leave' ? 'bg-green-500' : 'bg-orange-500'
                    }`} />
                    <div className="flex-1">
                      <p className="font-medium">{notification.title}</p>
                      <p className="text-sm text-gray-600">{notification.message}</p>
                      <p className="text-xs text-gray-500 mt-1">{notification.time}</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Quick Actions */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Settings className="h-5 w-5" />
              <span>Quick Actions</span>
            </CardTitle>
            <CardDescription>Common staff tasks and functions</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              <div className="p-4 border rounded-lg hover:bg-gray-50 cursor-pointer text-center">
                <UserCheck className="h-6 w-6 text-green-600 mx-auto mb-2" />
                <p className="text-sm font-medium">Mark Attendance</p>
              </div>
              <div className="p-4 border rounded-lg hover:bg-gray-50 cursor-pointer text-center">
                <Calendar className="h-6 w-6 text-blue-600 mx-auto mb-2" />
                <p className="text-sm font-medium">Request Leave</p>
              </div>
              <div className="p-4 border rounded-lg hover:bg-gray-50 cursor-pointer text-center">
                <FileText className="h-6 w-6 text-purple-600 mx-auto mb-2" />
                <p className="text-sm font-medium">Submit Report</p>
              </div>
              <div className="p-4 border rounded-lg hover:bg-gray-50 cursor-pointer text-center">
                <MessageCircle className="h-6 w-6 text-orange-600 mx-auto mb-2" />
                <p className="text-sm font-medium">Send Message</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Performance Summary */}
        <Card>
          <CardHeader>
            <CardTitle>Performance Summary</CardTitle>
            <CardDescription>Your work performance overview</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="text-center">
                <div className="text-2xl font-bold text-green-600">98.5%</div>
                <p className="text-sm text-gray-500">Attendance Rate</p>
                <p className="text-xs text-green-600 mt-1">Excellent</p>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-blue-600">12</div>
                <p className="text-sm text-gray-500">Leave Days Available</p>
                <p className="text-xs text-blue-600 mt-1">Well managed</p>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-purple-600">95%</div>
                <p className="text-sm text-gray-500">Task Completion</p>
                <p className="text-xs text-purple-600 mt-1">Outstanding</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
}