'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/hooks/useAuth';
import DashboardLayout from '@/components/dashboard/DashboardLayout';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  Select, 
  SelectContent, 
  SelectItem, 
  SelectTrigger, 
  SelectValue 
} from '@/components/ui/select';
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from '@/components/ui/table';
import { 
  Calendar, 
  Clock, 
  Download,
  BookOpen,
  Users,
  MapPin
} from 'lucide-react';

interface TimeSlot {
  time: string;
  monday?: ClassSchedule;
  tuesday?: ClassSchedule;
  wednesday?: ClassSchedule;
  thursday?: ClassSchedule;
  friday?: ClassSchedule;
  saturday?: ClassSchedule;
}

interface ClassSchedule {
  subject: string;
  class: string;
  room: string;
  type: 'lecture' | 'practical' | 'break' | 'free';
}

export default function TeacherTimetablePage() {
  const router = useRouter();
  const { user, loading: authLoading } = useAuth();
  const [selectedWeek, setSelectedWeek] = useState('current');

  useEffect(() => {
    if (!authLoading && (!user || user.role !== 'teacher')) {
      router.push('/auth/login');
    }
  }, [user, authLoading, router]);

  // Mock timetable data for teacher
  const timetableData: TimeSlot[] = [
    {
      time: '08:00 - 08:45',
      monday: { subject: 'Mathematics', class: '10A', room: 'Room 101', type: 'lecture' },
      tuesday: { subject: 'Free Period', class: '', room: '', type: 'free' },
      wednesday: { subject: 'Statistics', class: '11A', room: 'Room 103', type: 'lecture' },
      thursday: { subject: 'Mathematics', class: '10A', room: 'Room 101', type: 'lecture' },
      friday: { subject: 'Mathematics', class: '10B', room: 'Room 102', type: 'lecture' }
    },
    {
      time: '08:45 - 09:30',
      monday: { subject: 'Mathematics', class: '10B', room: 'Room 102', type: 'lecture' },
      tuesday: { subject: 'Mathematics', class: '10A', room: 'Room 101', type: 'lecture' },
      wednesday: { subject: 'Free Period', class: '', room: '', type: 'free' },
      thursday: { subject: 'Statistics', class: '11A', room: 'Room 103', type: 'lecture' },
      friday: { subject: 'Mathematics', class: '10A', room: 'Room 101', type: 'lecture' }
    },
    {
      time: '09:30 - 10:00',
      monday: { subject: 'Break', class: '', room: '', type: 'break' },
      tuesday: { subject: 'Break', class: '', room: '', type: 'break' },
      wednesday: { subject: 'Break', class: '', room: '', type: 'break' },
      thursday: { subject: 'Break', class: '', room: '', type: 'break' },
      friday: { subject: 'Break', class: '', room: '', type: 'break' }
    },
    {
      time: '10:00 - 10:45',
      monday: { subject: 'Statistics', class: '11A', room: 'Room 103', type: 'lecture' },
      tuesday: { subject: 'Mathematics', class: '10B', room: 'Room 102', type: 'lecture' },
      wednesday: { subject: 'Mathematics', class: '10A', room: 'Room 101', type: 'lecture' },
      thursday: { subject: 'Free Period', class: '', room: '', type: 'free' },
      friday: { subject: 'Statistics', class: '11A', room: 'Room 103', type: 'lecture' }
    },
    {
      time: '10:45 - 11:30',
      monday: { subject: 'Free Period', class: '', room: '', type: 'free' },
      tuesday: { subject: 'Statistics', class: '11A', room: 'Room 103', type: 'lecture' },
      wednesday: { subject: 'Mathematics', class: '10B', room: 'Room 102', type: 'lecture' },
      thursday: { subject: 'Mathematics', class: '10A', room: 'Room 101', type: 'lecture' },
      friday: { subject: 'Free Period', class: '', room: '', type: 'free' }
    },
    {
      time: '14:00 - 14:45',
      monday: { subject: 'Statistics', class: '11A', room: 'Room 103', type: 'lecture' },
      tuesday: { subject: 'Free Period', class: '', room: '', type: 'free' },
      wednesday: { subject: 'Statistics', class: '11A', room: 'Room 103', type: 'lecture' },
      thursday: { subject: 'Mathematics', class: '10B', room: 'Room 102', type: 'lecture' },
      friday: { subject: 'Free Period', class: '', room: '', type: 'free' }
    }
  ];

  const getSubjectColor = (type: string) => {
    switch (type) {
      case 'lecture': return 'bg-green-100 text-green-800 border-green-200';
      case 'practical': return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'break': return 'bg-gray-100 text-gray-600 border-gray-200';
      case 'free': return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      default: return 'bg-gray-100 text-gray-600 border-gray-200';
    }
  };

  const weekDays = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'];

  // Calculate teaching statistics
  const totalPeriods = timetableData.reduce((count, slot) => {
    return count + weekDays.filter(day => {
      const dayKey = day.toLowerCase() as keyof TimeSlot;
      const classInfo = slot[dayKey] as ClassSchedule;
      return classInfo && classInfo.type === 'lecture';
    }).length;
  }, 0);

  const freePeriods = timetableData.reduce((count, slot) => {
    return count + weekDays.filter(day => {
      const dayKey = day.toLowerCase() as keyof TimeSlot;
      const classInfo = slot[dayKey] as ClassSchedule;
      return classInfo && classInfo.type === 'free';
    }).length;
  }, 0);

  if (authLoading) {
    return (
      <DashboardLayout>
        <div className="flex items-center justify-center h-64">
          <div className="text-center">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-green-600 mx-auto"></div>
            <p className="mt-2 text-gray-600">Loading timetable...</p>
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
              <Calendar className="h-8 w-8 text-green-600" />
              <h1 className="text-3xl font-bold text-gray-900">My Timetable</h1>
            </div>
            <p className="text-gray-600 mt-2">Your weekly teaching schedule</p>
          </div>
          <div className="flex items-center space-x-2">
            <Select value={selectedWeek} onValueChange={setSelectedWeek}>
              <SelectTrigger className="w-40">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="current">Current Week</SelectItem>
                <SelectItem value="next">Next Week</SelectItem>
                <SelectItem value="custom">Custom Range</SelectItem>
              </SelectContent>
            </Select>
            <Button variant="outline">
              <Download className="h-4 w-4 mr-2" />
              Export PDF
            </Button>
          </div>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Teaching Periods</p>
                  <p className="text-2xl font-bold">{totalPeriods}</p>
                </div>
                <Clock className="h-8 w-8 text-green-600" />
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Free Periods</p>
                  <p className="text-2xl font-bold">{freePeriods}</p>
                </div>
                <Users className="h-8 w-8 text-blue-600" />
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Classes</p>
                  <p className="text-2xl font-bold">3</p>
                </div>
                <BookOpen className="h-8 w-8 text-purple-600" />
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Rooms</p>
                  <p className="text-2xl font-bold">3</p>
                </div>
                <MapPin className="h-8 w-8 text-orange-600" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Timetable */}
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="flex items-center space-x-2">
                  <Calendar className="h-5 w-5" />
                  <span>Weekly Teaching Schedule</span>
                </CardTitle>
                <CardDescription>Your class assignments for the selected week</CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead className="w-32">Time</TableHead>
                    {weekDays.map((day) => (
                      <TableHead key={day} className="text-center min-w-48">
                        {day}
                      </TableHead>
                    ))}
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {timetableData.map((slot, index) => (
                    <TableRow key={index}>
                      <TableCell className="font-medium text-sm">
                        <div className="flex items-center space-x-2">
                          <Clock className="h-4 w-4 text-gray-400" />
                          <span>{slot.time}</span>
                        </div>
                      </TableCell>
                      {weekDays.map((day) => {
                        const dayKey = day.toLowerCase() as keyof TimeSlot;
                        const classInfo = slot[dayKey] as ClassSchedule;
                        
                        return (
                          <TableCell key={day} className="p-2">
                            {classInfo ? (
                              <div className={`p-3 rounded-lg border ${getSubjectColor(classInfo.type)}`}>
                                <div className="font-medium text-sm">{classInfo.subject}</div>
                                {classInfo.class && (
                                  <div className="text-xs opacity-75 mt-1">Class {classInfo.class}</div>
                                )}
                                {classInfo.room && (
                                  <div className="text-xs opacity-75 flex items-center mt-1">
                                    <MapPin className="h-3 w-3 mr-1" />
                                    {classInfo.room}
                                  </div>
                                )}
                              </div>
                            ) : (
                              <div className="p-3 rounded-lg border border-dashed border-gray-300 text-center text-gray-400 text-sm">
                                No Class
                              </div>
                            )}
                          </TableCell>
                        );
                      })}
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </CardContent>
        </Card>

        {/* Legend and Summary */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card>
            <CardHeader>
              <CardTitle>Legend</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-4">
                <div className="flex items-center space-x-2">
                  <div className="w-4 h-4 rounded bg-green-100 border border-green-200"></div>
                  <span className="text-sm">Teaching Period</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-4 h-4 rounded bg-yellow-100 border border-yellow-200"></div>
                  <span className="text-sm">Free Period</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-4 h-4 rounded bg-gray-100 border border-gray-200"></div>
                  <span className="text-sm">Break</span>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Weekly Summary</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600">Mathematics (10A)</span>
                  <span className="font-semibold">8 periods</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600">Mathematics (10B)</span>
                  <span className="font-semibold">6 periods</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600">Statistics (11A)</span>
                  <span className="font-semibold">6 periods</span>
                </div>
                <div className="flex justify-between border-t pt-2">
                  <span className="text-sm font-medium">Total Teaching Load</span>
                  <span className="font-bold">{totalPeriods} periods/week</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </DashboardLayout>
  );
}