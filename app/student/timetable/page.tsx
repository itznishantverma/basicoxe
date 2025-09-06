'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/hooks/useAuth';
import DashboardLayout from '@/components/dashboard/DashboardLayout';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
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
  MapPin,
  User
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
  teacher: string;
  room: string;
  type: 'lecture' | 'practical' | 'break' | 'assembly';
}

export default function StudentTimetablePage() {
  const router = useRouter();
  const { user, loading: authLoading } = useAuth();
  const [selectedWeek, setSelectedWeek] = useState('current');

  useEffect(() => {
    if (!authLoading && (!user || user.role !== 'student')) {
      router.push('/auth/login');
    }
  }, [user, authLoading, router]);

  // Mock timetable data for student's class (10A)
  const timetableData: TimeSlot[] = [
    {
      time: '08:00 - 08:45',
      monday: { subject: 'Mathematics', teacher: 'Sarah Johnson', room: 'Room 101', type: 'lecture' },
      tuesday: { subject: 'English', teacher: 'Mike Davis', room: 'Room 102', type: 'lecture' },
      wednesday: { subject: 'Science', teacher: 'Lisa Brown', room: 'Lab 1', type: 'practical' },
      thursday: { subject: 'Mathematics', teacher: 'Sarah Johnson', room: 'Room 101', type: 'lecture' },
      friday: { subject: 'Social Studies', teacher: 'John Smith', room: 'Room 103', type: 'lecture' }
    },
    {
      time: '08:45 - 09:30',
      monday: { subject: 'English', teacher: 'Mike Davis', room: 'Room 102', type: 'lecture' },
      tuesday: { subject: 'Mathematics', teacher: 'Sarah Johnson', room: 'Room 101', type: 'lecture' },
      wednesday: { subject: 'Physical Education', teacher: 'Tom Wilson', room: 'Playground', type: 'practical' },
      thursday: { subject: 'Science', teacher: 'Lisa Brown', room: 'Room 104', type: 'lecture' },
      friday: { subject: 'English', teacher: 'Mike Davis', room: 'Room 102', type: 'lecture' }
    },
    {
      time: '09:30 - 10:00',
      monday: { subject: 'Break', teacher: '', room: '', type: 'break' },
      tuesday: { subject: 'Break', teacher: '', room: '', type: 'break' },
      wednesday: { subject: 'Break', teacher: '', room: '', type: 'break' },
      thursday: { subject: 'Break', teacher: '', room: '', type: 'break' },
      friday: { subject: 'Break', teacher: '', room: '', type: 'break' }
    },
    {
      time: '10:00 - 10:45',
      monday: { subject: 'Science', teacher: 'Lisa Brown', room: 'Room 104', type: 'lecture' },
      tuesday: { subject: 'Social Studies', teacher: 'John Smith', room: 'Room 103', type: 'lecture' },
      wednesday: { subject: 'Mathematics', teacher: 'Sarah Johnson', room: 'Room 101', type: 'lecture' },
      thursday: { subject: 'English', teacher: 'Mike Davis', room: 'Room 102', type: 'lecture' },
      friday: { subject: 'Science', teacher: 'Lisa Brown', room: 'Lab 1', type: 'practical' }
    },
    {
      time: '10:45 - 11:30',
      monday: { subject: 'Social Studies', teacher: 'John Smith', room: 'Room 103', type: 'lecture' },
      tuesday: { subject: 'Science', teacher: 'Lisa Brown', room: 'Lab 1', type: 'practical' },
      wednesday: { subject: 'English', teacher: 'Mike Davis', room: 'Room 102', type: 'lecture' },
      thursday: { subject: 'Social Studies', teacher: 'John Smith', room: 'Room 103', type: 'lecture' },
      friday: { subject: 'Mathematics', teacher: 'Sarah Johnson', room: 'Room 101', type: 'lecture' }
    },
    {
      time: '14:00 - 14:45',
      monday: { subject: 'Art', teacher: 'Mary Johnson', room: 'Art Room', type: 'practical' },
      tuesday: { subject: 'Physical Education', teacher: 'Tom Wilson', room: 'Playground', type: 'practical' },
      wednesday: { subject: 'Computer Science', teacher: 'David Lee', room: 'Computer Lab', type: 'practical' },
      thursday: { subject: 'Art', teacher: 'Mary Johnson', room: 'Art Room', type: 'practical' },
      friday: { subject: 'Assembly', teacher: '', room: 'Main Hall', type: 'assembly' }
    }
  ];

  const getSubjectColor = (type: string) => {
    switch (type) {
      case 'lecture': return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'practical': return 'bg-green-100 text-green-800 border-green-200';
      case 'break': return 'bg-gray-100 text-gray-600 border-gray-200';
      case 'assembly': return 'bg-purple-100 text-purple-800 border-purple-200';
      default: return 'bg-gray-100 text-gray-600 border-gray-200';
    }
  };

  const weekDays = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'];

  // Calculate today's classes
  const today = new Date().toLocaleDateString('en-US', { weekday: 'long' }).toLowerCase();
  const todayClasses = timetableData
    .map(slot => {
      const dayKey = today as keyof TimeSlot;
      const classInfo = slot[dayKey] as ClassSchedule;
      return classInfo ? { ...classInfo, time: slot.time } : null;
    })
    .filter((classInfo): classInfo is ClassSchedule & { time: string } => classInfo !== null);

  if (authLoading) {
    return (
      <DashboardLayout>
        <div className="flex items-center justify-center h-64">
          <div className="text-center">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-purple-600 mx-auto"></div>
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
              <Calendar className="h-8 w-8 text-purple-600" />
              <h1 className="text-3xl font-bold text-gray-900">My Timetable</h1>
            </div>
            <p className="text-gray-600 mt-2">Your class schedule and daily routine</p>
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

        {/* Today's Classes */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Clock className="h-5 w-5" />
              <span>Today's Classes</span>
            </CardTitle>
            <CardDescription>Your schedule for today</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {todayClasses.map((classInfo, index) => (
                <div key={index} className={`p-4 rounded-lg border ${getSubjectColor(classInfo.type)}`}>
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="font-semibold">{classInfo.subject}</h3>
                    <Badge variant="outline" className="text-xs">{classInfo.type}</Badge>
                  </div>
                  <div className="space-y-1 text-sm">
                    <div className="flex items-center space-x-2">
                      <Clock className="h-3 w-3" />
                      <span>{classInfo.time}</span>
                    </div>
                    {classInfo.teacher && (
                      <div className="flex items-center space-x-2">
                        <User className="h-3 w-3" />
                        <span>{classInfo.teacher}</span>
                      </div>
                    )}
                    {classInfo.room && (
                      <div className="flex items-center space-x-2">
                        <MapPin className="h-3 w-3" />
                        <span>{classInfo.room}</span>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Weekly Timetable */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Calendar className="h-5 w-5" />
              <span>Weekly Schedule - Class 10A</span>
            </CardTitle>
            <CardDescription>Your complete class schedule for the week</CardDescription>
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
                                {classInfo.teacher && (
                                  <div className="text-xs opacity-75 mt-1">{classInfo.teacher}</div>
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
                                Free Period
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

        {/* Subject Summary */}
        <Card>
          <CardHeader>
            <CardTitle>Subject Summary</CardTitle>
            <CardDescription>Weekly hours breakdown by subject</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
              <div className="text-center p-3 bg-blue-50 rounded-lg">
                <BookOpen className="h-6 w-6 text-blue-600 mx-auto mb-1" />
                <p className="text-sm font-medium">Mathematics</p>
                <p className="text-xs text-gray-500">8 periods/week</p>
              </div>
              <div className="text-center p-3 bg-green-50 rounded-lg">
                <BookOpen className="h-6 w-6 text-green-600 mx-auto mb-1" />
                <p className="text-sm font-medium">English</p>
                <p className="text-xs text-gray-500">6 periods/week</p>
              </div>
              <div className="text-center p-3 bg-purple-50 rounded-lg">
                <BookOpen className="h-6 w-6 text-purple-600 mx-auto mb-1" />
                <p className="text-sm font-medium">Science</p>
                <p className="text-xs text-gray-500">6 periods/week</p>
              </div>
              <div className="text-center p-3 bg-orange-50 rounded-lg">
                <BookOpen className="h-6 w-6 text-orange-600 mx-auto mb-1" />
                <p className="text-sm font-medium">Social Studies</p>
                <p className="text-xs text-gray-500">4 periods/week</p>
              </div>
              <div className="text-center p-3 bg-yellow-50 rounded-lg">
                <BookOpen className="h-6 w-6 text-yellow-600 mx-auto mb-1" />
                <p className="text-sm font-medium">Physical Ed</p>
                <p className="text-xs text-gray-500">2 periods/week</p>
              </div>
              <div className="text-center p-3 bg-pink-50 rounded-lg">
                <BookOpen className="h-6 w-6 text-pink-600 mx-auto mb-1" />
                <p className="text-sm font-medium">Art</p>
                <p className="text-xs text-gray-500">2 periods/week</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Legend */}
        <Card>
          <CardHeader>
            <CardTitle>Legend</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-wrap gap-4">
              <div className="flex items-center space-x-2">
                <div className="w-4 h-4 rounded bg-blue-100 border border-blue-200"></div>
                <span className="text-sm">Lecture</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-4 h-4 rounded bg-green-100 border border-green-200"></div>
                <span className="text-sm">Practical</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-4 h-4 rounded bg-gray-100 border border-gray-200"></div>
                <span className="text-sm">Break</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-4 h-4 rounded bg-purple-100 border border-purple-200"></div>
                <span className="text-sm">Assembly</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
}