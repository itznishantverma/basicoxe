'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/hooks/useAuth';
import DashboardLayout from '@/components/dashboard/DashboardLayout';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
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
  BookOpen, 
  TrendingUp, 
  Award, 
  Calendar,
  Download,
  FileText,
  BarChart3,
  MessageCircle
} from 'lucide-react';

export default function ParentGradesPage() {
  const router = useRouter();
  const { user, loading: authLoading } = useAuth();
  const [selectedTerm, setSelectedTerm] = useState('current');
  const [selectedSubject, setSelectedSubject] = useState('all');

  useEffect(() => {
    if (!authLoading && (!user || user.role !== 'parent')) {
      router.push('/auth/login');
    }
  }, [user, authLoading, router]);

  // Mock grades data for child
  const subjects = [
    { 
      name: 'Mathematics', 
      grade: 'A', 
      percentage: 92, 
      teacher: 'Sarah Johnson',
      assignments: [
        { name: 'Unit Test 1', marks: '45/50', grade: 'A', date: '2025-01-15' },
        { name: 'Assignment 1', marks: '18/20', grade: 'A', date: '2025-01-10' },
        { name: 'Quiz 1', marks: '9/10', grade: 'A+', date: '2025-01-05' }
      ]
    },
    { 
      name: 'English', 
      grade: 'A-', 
      percentage: 88, 
      teacher: 'Mike Davis',
      assignments: [
        { name: 'Essay Writing', marks: '42/50', grade: 'B+', date: '2025-01-12' },
        { name: 'Grammar Test', marks: '19/20', grade: 'A+', date: '2025-01-08' },
        { name: 'Reading Comprehension', marks: '17/20', grade: 'A-', date: '2025-01-03' }
      ]
    },
    { 
      name: 'Science', 
      grade: 'B+', 
      percentage: 85, 
      teacher: 'Lisa Brown',
      assignments: [
        { name: 'Lab Report 1', marks: '40/50', grade: 'B+', date: '2025-01-14' },
        { name: 'Chapter Test', marks: '16/20', grade: 'B+', date: '2025-01-09' },
        { name: 'Practical Exam', marks: '18/20', grade: 'A', date: '2025-01-04' }
      ]
    },
    { 
      name: 'Social Studies', 
      grade: 'A', 
      percentage: 90, 
      teacher: 'John Smith',
      assignments: [
        { name: 'History Project', marks: '47/50', grade: 'A', date: '2025-01-13' },
        { name: 'Geography Quiz', marks: '18/20', grade: 'A', date: '2025-01-07' },
        { name: 'Civics Test', marks: '19/20', grade: 'A+', date: '2025-01-02' }
      ]
    }
  ];

  const overallStats = {
    currentGPA: 3.7,
    classRank: 3,
    totalStudents: 32,
    averageScore: 88.7,
    improvementRate: 2.3
  };

  const upcomingExams = [
    { subject: 'Mathematics', type: 'Unit Test 2', date: '2025-01-25', marks: 50 },
    { subject: 'English', type: 'Mid-term Exam', date: '2025-02-01', marks: 100 },
    { subject: 'Science', type: 'Practical Exam', date: '2025-02-05', marks: 30 }
  ];

  const teacherFeedback = [
    { teacher: 'Sarah Johnson', subject: 'Mathematics', feedback: 'Excellent problem-solving skills. Keep up the good work!', date: '2025-01-15' },
    { teacher: 'Mike Davis', subject: 'English', feedback: 'Good improvement in essay writing. Focus on grammar.', date: '2025-01-12' },
    { teacher: 'Lisa Brown', subject: 'Science', feedback: 'Strong understanding of concepts. Participate more in class.', date: '2025-01-10' }
  ];

  if (authLoading) {
    return (
      <DashboardLayout>
        <div className="flex items-center justify-center h-64">
          <div className="text-center">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-orange-600 mx-auto"></div>
            <p className="mt-2 text-gray-600">Loading grades...</p>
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
              <BookOpen className="h-8 w-8 text-orange-600" />
              <h1 className="text-3xl font-bold text-gray-900">Child's Grades</h1>
            </div>
            <p className="text-gray-600 mt-2">Monitor your child's academic performance and progress</p>
          </div>
          <div className="flex items-center space-x-2">
            <Select value={selectedTerm} onValueChange={setSelectedTerm}>
              <SelectTrigger className="w-40">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="current">Current Term</SelectItem>
                <SelectItem value="previous">Previous Term</SelectItem>
                <SelectItem value="all">All Terms</SelectItem>
              </SelectContent>
            </Select>
            <Button variant="outline">
              <Download className="h-4 w-4 mr-2" />
              Export Report
            </Button>
          </div>
        </div>

        {/* Overall Performance */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Award className="h-5 w-5" />
              <span>Overall Performance</span>
            </CardTitle>
            <CardDescription>Your child's academic standing and achievements</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              <div className="text-center p-4 bg-orange-50 rounded-lg">
                <div className="text-2xl font-bold text-orange-600">{overallStats.currentGPA}</div>
                <p className="text-sm text-orange-700">Current GPA</p>
              </div>
              <div className="text-center p-4 bg-blue-50 rounded-lg">
                <div className="text-2xl font-bold text-blue-600">#{overallStats.classRank}</div>
                <p className="text-sm text-blue-700">Class Rank</p>
              </div>
              <div className="text-center p-4 bg-green-50 rounded-lg">
                <div className="text-2xl font-bold text-green-600">{overallStats.averageScore}%</div>
                <p className="text-sm text-green-700">Average Score</p>
              </div>
              <div className="text-center p-4 bg-purple-50 rounded-lg">
                <div className="text-2xl font-bold text-purple-600">+{overallStats.improvementRate}%</div>
                <p className="text-sm text-purple-700">Improvement</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Subject Performance */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <BarChart3 className="h-5 w-5" />
              <span>Subject Performance</span>
            </CardTitle>
            <CardDescription>Your child's grades across all subjects</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              {subjects.map((subject, index) => (
                <div key={index} className="space-y-3">
                  <div className="flex justify-between items-center">
                    <div>
                      <h3 className="font-semibold">{subject.name}</h3>
                      <p className="text-sm text-gray-500">Teacher: {subject.teacher}</p>
                    </div>
                    <div className="text-right">
                      <Badge variant="outline" className="mr-2">{subject.grade}</Badge>
                      <span className="text-lg font-bold">{subject.percentage}%</span>
                    </div>
                  </div>
                  <Progress value={subject.percentage} className="h-2" />
                  
                  {/* Recent Assignments */}
                  <div className="ml-4 space-y-2">
                    <h4 className="text-sm font-medium text-gray-700">Recent Assignments:</h4>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-2">
                      {subject.assignments.map((assignment, idx) => (
                        <div key={idx} className="p-2 bg-gray-50 rounded text-sm">
                          <p className="font-medium">{assignment.name}</p>
                          <div className="flex justify-between">
                            <span>{assignment.marks}</span>
                            <Badge variant="outline" className="text-xs">{assignment.grade}</Badge>
                          </div>
                          <p className="text-xs text-gray-500">{assignment.date}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Upcoming Exams */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Calendar className="h-5 w-5" />
                <span>Upcoming Exams</span>
              </CardTitle>
              <CardDescription>Scheduled examinations and assessments</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {upcomingExams.map((exam, index) => (
                  <div key={index} className="flex items-center justify-between p-4 border rounded-lg">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-orange-100 rounded-lg flex items-center justify-center">
                        <BookOpen className="h-5 w-5 text-orange-600" />
                      </div>
                      <div>
                        <p className="font-medium">{exam.subject}</p>
                        <p className="text-sm text-gray-500">{exam.type} • {exam.marks} marks</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-medium">{exam.date}</p>
                      <Badge variant="outline">Scheduled</Badge>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Teacher Feedback */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <MessageCircle className="h-5 w-5" />
                <span>Teacher Feedback</span>
              </CardTitle>
              <CardDescription>Recent feedback from teachers</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {teacherFeedback.map((feedback, index) => (
                  <div key={index} className="p-4 border rounded-lg">
                    <div className="flex justify-between items-start mb-2">
                      <div>
                        <p className="font-medium">{feedback.teacher}</p>
                        <p className="text-sm text-gray-500">{feedback.subject}</p>
                      </div>
                      <p className="text-xs text-gray-400">{feedback.date}</p>
                    </div>
                    <p className="text-sm text-gray-700">{feedback.feedback}</p>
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