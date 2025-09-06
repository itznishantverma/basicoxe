'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/hooks/useAuth';
import { useNotifications } from '@/hooks/useData';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import {
  Building,
  Menu,
  Home,
  Users,
  UserCheck,
  GraduationCap,
  DollarSign,
  Calendar,
  BookOpen,
  BarChart3,
  Settings,
  LogOut,
  Bell,
  Search,
} from 'lucide-react';
import { Input } from '@/components/ui/input';

interface DashboardLayoutProps {
  children: React.ReactNode;
}

export default function DashboardLayout({ children }: DashboardLayoutProps) {
  const router = useRouter();
  const { user, logout } = useAuth();
  const { notifications } = useNotifications();
  const [currentPage, setCurrentPage] = useState('dashboard');

  useEffect(() => {
    // Set current page based on URL
    const path = window.location.pathname;
    const pageId = path.split('/').pop() || 'dashboard';
    setCurrentPage(pageId);
  }, []);

  const navigation = [
    { name: 'Dashboard', href: `/${user?.role}/dashboard`, icon: Home, id: 'dashboard' },
    // Role-based navigation
    ...(user?.role === 'admin' ? [
      { name: 'Students', href: '/admin/students', icon: GraduationCap, id: 'students' },
      { name: 'Teachers', href: '/admin/teachers', icon: Users, id: 'teachers' },
      { name: 'Staff', href: '/admin/staff', icon: Users, id: 'staff' },
      { name: 'Attendance', href: '/admin/attendance', icon: UserCheck, id: 'attendance' },
      { name: 'Fees', href: '/admin/fees', icon: DollarSign, id: 'fees' },
      { name: 'Exams', href: '/admin/exams', icon: BookOpen, id: 'exams' },
      { name: 'Timetable', href: '/admin/timetable', icon: Calendar, id: 'timetable' },
      { name: 'Reports', href: '/admin/reports', icon: BarChart3, id: 'reports' },
      { name: 'Settings', href: '/admin/settings', icon: Settings, id: 'settings' },
    ] : []),
    ...(user?.role === 'teacher' ? [
      { name: 'My Classes', href: '/teacher/classes', icon: BookOpen, id: 'classes' },
      { name: 'Attendance', href: '/teacher/attendance', icon: UserCheck, id: 'attendance' },
      { name: 'Exams', href: '/teacher/exams', icon: BookOpen, id: 'exams' },
      { name: 'Timetable', href: '/teacher/timetable', icon: Calendar, id: 'timetable' },
      { name: 'Reports', href: '/teacher/reports', icon: BarChart3, id: 'reports' },
    ] : []),
    ...(user?.role === 'accountant' ? [
      { name: 'Fees', href: '/accountant/fees', icon: DollarSign, id: 'fees' },
      { name: 'Payments', href: '/accountant/payments', icon: DollarSign, id: 'payments' },
      { name: 'Reports', href: '/accountant/reports', icon: BarChart3, id: 'reports' },
    ] : []),
    ...(user?.role === 'student' ? [
      { name: 'My Profile', href: '/student/profile', icon: Users, id: 'profile' },
      { name: 'Attendance', href: '/student/attendance', icon: UserCheck, id: 'attendance' },
      { name: 'Grades', href: '/student/grades', icon: BookOpen, id: 'grades' },
      { name: 'Fees', href: '/student/fees', icon: DollarSign, id: 'fees' },
      { name: 'Timetable', href: '/student/timetable', icon: Calendar, id: 'timetable' },
    ] : []),
    ...(user?.role === 'parent' ? [
      { name: 'Child Profile', href: '/parent/child', icon: Users, id: 'child' },
      { name: 'Attendance', href: '/parent/attendance', icon: UserCheck, id: 'attendance' },
      { name: 'Grades', href: '/parent/grades', icon: BookOpen, id: 'grades' },
      { name: 'Fees', href: '/parent/fees', icon: DollarSign, id: 'fees' },
      { name: 'Communication', href: '/parent/messages', icon: Bell, id: 'messages' },
    ] : []),
    ...(user?.role === 'staff' ? [
      { name: 'My Profile', href: '/staff/profile', icon: Users, id: 'profile' },
      { name: 'Attendance', href: '/staff/attendance', icon: UserCheck, id: 'attendance' },
      { name: 'Leave Requests', href: '/staff/leave', icon: Calendar, id: 'leave' },
    ] : []),
  ];

  const handleNavigation = (href: string, id: string) => {
    setCurrentPage(id);
    router.push(href);
  };

  const handleLogout = async () => {
    await logout();
    router.push('/');
  };

  const unreadNotifications = notifications.filter(n => !n.isRead).length;

  const Sidebar = ({ mobile = false }) => (
    <div className={`flex flex-col h-full ${mobile ? 'px-4' : ''}`}>
      {/* Logo */}
      <div className="flex items-center space-x-2 px-4 py-6">
        <Building className="h-8 w-8 text-blue-600" />
        <div>
          <span className="text-xl font-bold text-gray-900">EduERP</span>
          <Badge variant="secondary" className="ml-2 text-xs">Pro</Badge>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 space-y-2 px-4">
        {navigation.map((item) => {
          const isActive = currentPage === item.id;
          return (
            <button
              key={item.name}
              onClick={() => handleNavigation(item.href, item.id)}
              className={`w-full flex items-center space-x-3 px-3 py-2 rounded-lg text-left transition-colors ${
                isActive
                  ? 'bg-blue-100 text-blue-700 border border-blue-200'
                  : 'text-gray-600 hover:bg-gray-100 hover:text-gray-900'
              }`}
            >
              <item.icon className="h-5 w-5" />
              <span className="font-medium">{item.name}</span>
            </button>
          );
        })}
      </nav>

      {/* Institution Info */}
      <div className="p-4 border-t">
        <div className="bg-blue-50 rounded-lg p-3">
          <p className="text-sm font-medium text-blue-900">
            {user?.role === 'superadmin' ? 'System Admin' : 'Springfield High School'}
          </p>
          <p className="text-xs text-blue-600">
            {user?.role === 'superadmin' ? 'Super Admin Access' : 'Premium Plan Active'}
          </p>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Mobile Sidebar */}
      <Sheet>
        <div className="lg:hidden">
          <div className="flex items-center justify-between bg-white border-b px-4 py-3">
            <SheetTrigger asChild>
              <Button variant="ghost" size="sm">
                <Menu className="h-5 w-5" />
              </Button>
            </SheetTrigger>
            <div className="flex items-center space-x-2">
              <Building className="h-6 w-6 text-blue-600" />
              <span className="font-bold text-gray-900">EduERP</span>
            </div>
            <div className="w-8" />
          </div>
        </div>
        <SheetContent side="left" className="p-0 w-80">
          <Sidebar mobile={true} />
        </SheetContent>
      </Sheet>

      {/* Desktop Layout */}
      <div className="lg:flex">
        {/* Desktop Sidebar */}
        <div className="hidden lg:flex lg:w-80 lg:flex-col lg:fixed lg:inset-y-0 bg-white border-r">
          <Sidebar />
        </div>

        {/* Main Content */}
        <div className="lg:pl-80 flex flex-col flex-1">
          {/* Top Navigation */}
          <header className="bg-white border-b px-6 py-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4 flex-1">
                <div className="relative max-w-md">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                  <Input
                    placeholder="Search students, teachers, or records..."
                    className="pl-10 w-full md:w-80"
                  />
                </div>
              </div>

              <div className="flex items-center space-x-4">
                {/* Notifications */}
                <Button variant="ghost" size="sm" className="relative">
                  <Bell className="h-5 w-5" />
                  {unreadNotifications > 0 && (
                    <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                      {unreadNotifications}
                    </span>
                  )}
                </Button>

                {/* User Menu */}
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" className="flex items-center space-x-2">
                      <Avatar className="h-8 w-8">
                        <AvatarImage src={user?.avatar} />
                        <AvatarFallback>
                          {user?.name.split(' ').map(n => n[0]).join('').toUpperCase()}
                        </AvatarFallback>
                      </Avatar>
                      <div className="text-left hidden md:block">
                        <p className="text-sm font-medium">{user?.name}</p>
                        <p className="text-xs text-gray-500">{user?.email}</p>
                      </div>
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end" className="w-56">
                    <DropdownMenuLabel>My Account</DropdownMenuLabel>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem>
                      <Settings className="mr-2 h-4 w-4" />
                      Settings
                    </DropdownMenuItem>
                    <DropdownMenuItem>
                      <Users className="mr-2 h-4 w-4" />
                      Manage Users
                    </DropdownMenuItem>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem onClick={handleLogout}>
                      <LogOut className="mr-2 h-4 w-4" />
                      Log out
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>
            </div>
          </header>

          {/* Page Content */}
          <main className="flex-1 p-6">
            {children}
          </main>
        </div>
      </div>
    </div>
  );
}