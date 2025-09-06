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
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { 
  Calendar, 
  Clock, 
  Plus, 
  Edit, 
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
  teacher: string;
  room: string;
  type: 'lecture' | 'practical' | 'break' | 'assembly';
}

export default function AdminTimetablePage() {
  const router = useRouter();
  const { user, loading: authLoading } = useAuth();
  const [selectedClass, setSelectedClass] = useState('10A');
  const [selectedWeek, setSelectedWeek] = useState('current');
  const [isAddSlotOpen, setIsAddSlotOpen] = useState(false);

  useEffect(() => {
    if (!authLoading && (!user || user.role !== 'admin')) {
      router.push('/auth/login');
    }
  }, [user, authLoading, router]);

  // Mock timetable data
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

  if (authLoading) {
    return (
      <DashboardLayout>
        <div className="flex items-center justify-center h-64">
          <div className="text-center">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto"></div>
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
              <Calendar className="h-8 w-8 text-blue-600" />
              <h1 className="text-3xl font-bold text-gray-900">Timetable Management</h1>
            </div>
            <p className="text-gray-600 mt-2">Manage class schedules and time allocation</p>
          </div>
          <div className="flex items-center space-x-2">
            <Select value={selectedClass} onValueChange={setSelectedClass}>
              <SelectTrigger className="w-32">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="10A">Class 10A</SelectItem>
                <SelectItem value="10B">Class 10B</SelectItem>
                <SelectItem value="9A">Class 9A</SelectItem>
                <SelectItem value="9B">Class 9B</SelectItem>
              </SelectContent>
            </Select>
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
            <Dialog open={isAddSlotOpen} onOpenChange={setIsAddSlotOpen}>
              <DialogTrigger asChild>
                <Button>
                  <Plus className="h-4 w-4 mr-2" />
                  Add Slot
                </Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Add Time Slot</DialogTitle>
                  <DialogDescription>Create a new time slot in the timetable</DialogDescription>
                </DialogHeader>
                <div className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <label className="text-sm font-medium">Start Time</label>
                      <input type="time" className="w-full p-2 border rounded-md" />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-medium">End Time</label>
                      <input type="time" className="w-full p-2 border rounded-md" />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Subject</label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Select subject" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="mathematics">Mathematics</SelectItem>
                        <SelectItem value="english">English</SelectItem>
                        <SelectItem value="science">Science</SelectItem>
                        <SelectItem value="social">Social Studies</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Teacher</label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Select teacher" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="sarah">Sarah Johnson</SelectItem>
                        <SelectItem value="mike">Mike Davis</SelectItem>
                        <SelectItem value="lisa">Lisa Brown</SelectItem>
                        <SelectItem value="john">John Smith</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Room</label>
                    <input type="text" placeholder="e.g., Room 101" className="w-full p-2 border rounded-md" />
                  </div>
                  <div className="flex justify-end space-x-2">
                    <Button variant="outline" onClick={() => setIsAddSlotOpen(false)}>
                      Cancel
                    </Button>
                    <Button>Add Slot</Button>
                  </div>
                </div>
              </DialogContent>
            </Dialog>
          </div>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Total Periods</p>
                  <p className="text-2xl font-bold">25</p>
                </div>
                <Clock className="h-8 w-8 text-blue-600" />
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Active Teachers</p>
                  <p className="text-2xl font-bold">4</p>
                </div>
                <Users className="h-8 w-8 text-green-600" />
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Subjects</p>
                  <p className="text-2xl font-bold">5</p>
                </div>
                <BookOpen className="h-8 w-8 text-purple-600" />
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Rooms Used</p>
                  <p className="text-2xl font-bold">6</p>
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
                  <span>Weekly Timetable - {selectedClass}</span>
                </CardTitle>
                <CardDescription>Class schedule for the selected week</CardDescription>
              </div>
              <div className="flex space-x-2">
                <Button variant="outline" size="sm">
                  <Download className="h-4 w-4 mr-2" />
                  Export PDF
                </Button>
                <Button variant="outline" size="sm">
                  <Edit className="h-4 w-4 mr-2" />
                  Edit Schedule
                </Button>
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