'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/hooks/useAuth';
import DashboardLayout from '@/components/dashboard/DashboardLayout';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { 
  Select, 
  SelectContent, 
  SelectItem, 
  SelectTrigger, 
  SelectValue 
} from '@/components/ui/select';
import { 
  BarChart3, 
  Download, 
  FileText, 
  TrendingUp, 
  Users, 
  BookOpen,
  UserCheck,
  Filter
} from 'lucide-react';

export default function TeacherReportsPage() {
  const router = useRouter();
  const { user, loading: authLoading } = useAuth();
  const [selectedPeriod, setSelectedPeriod] = useState('this_month');
  const [selectedClass, setSelectedClass] = useState('all');

  useEffect(() => {
    if (!authLoading && (!user || user.role !== 'teacher')) {
      router.push('/auth/login');
    }
  }, [user, authLoading, router]);

  const reportData = [
    {
      title: 'My Classes',
      value: '3',
      change: 'Active assignments',
      trend: 'up',
      icon: BookOpen,
      color: 'text-green-600'
    },
    {
      title: 'Total Students',
      value: '90',
      change: 'Across all classes',
      trend: 'up',
      icon: Users,
      color: 'text-blue-600'
    },
    {
      title: 'Average Performance',
      value: '86%',
      change: '+2.1% from last month',
      trend: 'up',
      icon: TrendingUp,
      color: 'text-purple-600'
    },
    {
      title: 'Attendance Rate',
      value: '94%',
      change: '+1.5% from last month',
      trend: 'up',
      icon: UserCheck,
      color: 'text-orange-600'
    }
  ];

  const classPerformance = [
    { class: '10A', subject: 'Mathematics', students: 32, avgGrade: 'A-', performance: 87 },
    { class: '10B', subject: 'Mathematics', students: 30, avgGrade: 'B+', performance: 82 },
    { class: '11A', subject: 'Statistics', students: 28, avgGrade: 'A', performance: 89 }
  ];

  const topicPerformance = [
    { topic: 'Quadratic Equations', class: '10A', avgScore: 88, difficulty: 'Medium' },
    { topic: 'Probability', class: '11A', avgScore: 92, difficulty: 'Easy' },
    { topic: 'Trigonometry', class: '10B', avgScore: 78, difficulty: 'Hard' },
    { topic: 'Linear Equations', class: '10A', avgScore: 85, difficulty: 'Medium' }
  ];

  const availableReports = [
    { 
      id: 'class_performance', 
      name: 'Class Performance Report', 
      description: 'Detailed analysis of student performance in your classes',
      icon: BarChart3,
      color: 'bg-blue-100 text-blue-600'
    },
    { 
      id: 'attendance_summary', 
      name: 'Attendance Summary', 
      description: 'Student attendance patterns and trends',
      icon: UserCheck,
      color: 'bg-green-100 text-green-600'
    },
    { 
      id: 'grade_distribution', 
      name: 'Grade Distribution', 
      description: 'Grade analysis and distribution across subjects',
      icon: TrendingUp,
      color: 'bg-purple-100 text-purple-600'
    },
    { 
      id: 'student_progress', 
      name: 'Student Progress Tracking', 
      description: 'Individual student progress over time',
      icon: Users,
      color: 'bg-orange-100 text-orange-600'
    }
  ];

  if (authLoading) {
    return (
      <DashboardLayout>
        <div className="flex items-center justify-center h-64">
          <div className="text-center">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-green-600 mx-auto"></div>
            <p className="mt-2 text-gray-600">Loading reports...</p>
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
              <BarChart3 className="h-8 w-8 text-green-600" />
              <h1 className="text-3xl font-bold text-gray-900">Teaching Reports</h1>
            </div>
            <p className="text-gray-600 mt-2">Analyze your classes and student performance</p>
          </div>
          <div className="flex items-center space-x-2">
            <Select value={selectedPeriod} onValueChange={setSelectedPeriod}>
              <SelectTrigger className="w-40">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="this_week">This Week</SelectItem>
                <SelectItem value="this_month">This Month</SelectItem>
                <SelectItem value="this_quarter">This Quarter</SelectItem>
                <SelectItem value="this_year">This Year</SelectItem>
              </SelectContent>
            </Select>
            <Button variant="outline">
              <Filter className="h-4 w-4 mr-2" />
              Filter
            </Button>
          </div>
        </div>

        {/* Key Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {reportData.map((metric, index) => {
            const Icon = metric.icon;
            return (
              <Card key={index}>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-gray-600">{metric.title}</p>
                      <p className="text-2xl font-bold">{metric.value}</p>
                      <p className="text-xs text-gray-500 mt-1">{metric.change}</p>
                    </div>
                    <Icon className={`h-8 w-8 ${metric.color}`} />
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Class Performance */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <BookOpen className="h-5 w-5" />
                <span>My Classes Performance</span>
              </CardTitle>
              <CardDescription>Performance overview of your teaching assignments</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {classPerformance.map((cls, index) => (
                  <div key={index} className="space-y-2">
                    <div className="flex justify-between items-center">
                      <div>
                        <span className="font-medium">{cls.class} - {cls.subject}</span>
                        <span className="text-sm text-gray-500 ml-2">({cls.students} students)</span>
                      </div>
                      <div className="text-right">
                        <Badge variant="outline" className="mr-2">{cls.avgGrade}</Badge>
                        <span className="text-sm font-medium">{cls.performance}%</span>
                      </div>
                    </div>
                    <Progress value={cls.performance} className="h-2" />
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Topic Performance */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <TrendingUp className="h-5 w-5" />
                <span>Topic Performance</span>
              </CardTitle>
              <CardDescription>How students perform on different topics</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {topicPerformance.map((topic, index) => (
                  <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                    <div>
                      <p className="font-medium">{topic.topic}</p>
                      <p className="text-sm text-gray-500">Class {topic.class}</p>
                    </div>
                    <div className="text-right">
                      <p className="font-semibold">{topic.avgScore}%</p>
                      <Badge variant={
                        topic.difficulty === 'Easy' ? 'default' :
                        topic.difficulty === 'Medium' ? 'secondary' : 'destructive'
                      } className="text-xs">
                        {topic.difficulty}
                      </Badge>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Available Reports */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <FileText className="h-5 w-5" />
              <span>Generate Reports</span>
            </CardTitle>
            <CardDescription>Create detailed reports for your classes and students</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {availableReports.map((report) => {
                const Icon = report.icon;
                return (
                  <div key={report.id} className="border rounded-lg p-4 hover:shadow-md transition-shadow">
                    <div className="flex items-start space-x-3">
                      <div className={`p-2 rounded-lg ${report.color}`}>
                        <Icon className="h-5 w-5" />
                      </div>
                      <div className="flex-1">
                        <h3 className="font-medium text-gray-900">{report.name}</h3>
                        <p className="text-sm text-gray-500 mt-1">{report.description}</p>
                        <div className="flex space-x-2 mt-3">
                          <Button variant="outline" size="sm">
                            <Download className="h-4 w-4 mr-1" />
                            PDF
                          </Button>
                          <Button variant="outline" size="sm">
                            <Download className="h-4 w-4 mr-1" />
                            Excel
                          </Button>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>

        {/* Quick Insights */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <Card>
            <CardHeader>
              <CardTitle>Best Performing Class</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-center">
                <div className="text-2xl font-bold text-green-600">Class 11A</div>
                <p className="text-sm text-gray-500">Statistics</p>
                <p className="text-lg font-semibold mt-2">89% Average</p>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Most Challenging Topic</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-center">
                <div className="text-2xl font-bold text-orange-600">Trigonometry</div>
                <p className="text-sm text-gray-500">Class 10B</p>
                <p className="text-lg font-semibold mt-2">78% Average</p>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Overall Progress</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-center">
                <div className="text-2xl font-bold text-blue-600">+2.1%</div>
                <p className="text-sm text-gray-500">This Month</p>
                <p className="text-lg font-semibold mt-2">Improvement</p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </DashboardLayout>
  );
}