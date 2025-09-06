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
  Calendar,
  DollarSign,
  UserCheck,
  BookOpen,
  Filter,
  PieChart,
  LineChart
} from 'lucide-react';

export default function AdminReportsPage() {
  const router = useRouter();
  const { user, loading: authLoading } = useAuth();
  const [selectedPeriod, setSelectedPeriod] = useState('this_month');
  const [selectedReport, setSelectedReport] = useState('overview');

  useEffect(() => {
    if (!authLoading && (!user || user.role !== 'admin')) {
      router.push('/auth/login');
    }
  }, [user, authLoading, router]);

  const reportData = [
    {
      title: 'Total Revenue',
      value: '$125,430',
      change: '+12.5%',
      trend: 'up',
      icon: DollarSign,
      color: 'text-green-600'
    },
    {
      title: 'Student Enrollment',
      value: '1,248',
      change: '+3.2%',
      trend: 'up',
      icon: Users,
      color: 'text-blue-600'
    },
    {
      title: 'Average Attendance',
      value: '94.2%',
      change: '+1.8%',
      trend: 'up',
      icon: UserCheck,
      color: 'text-green-600'
    },
    {
      title: 'Academic Performance',
      value: '89.7%',
      change: '+2.1%',
      trend: 'up',
      icon: BookOpen,
      color: 'text-purple-600'
    }
  ];

  const departmentPerformance = [
    { department: 'Mathematics', students: 320, avgGrade: 'A-', performance: 92 },
    { department: 'English', students: 315, avgGrade: 'A', performance: 95 },
    { department: 'Science', students: 298, avgGrade: 'B+', performance: 88 },
    { department: 'Social Studies', students: 285, avgGrade: 'A-', performance: 91 },
    { department: 'Physical Education', students: 340, avgGrade: 'A', performance: 96 }
  ];

  const financialBreakdown = [
    { category: 'Tuition Fees', amount: 85430, percentage: 68 },
    { category: 'Transport Fees', amount: 15200, percentage: 12 },
    { category: 'Library Fees', amount: 8900, percentage: 7 },
    { category: 'Lab Fees', amount: 10500, percentage: 8 },
    { category: 'Other Fees', amount: 5400, percentage: 5 }
  ];

  const availableReports = [
    { 
      id: 'comprehensive', 
      name: 'Comprehensive Academic Report', 
      description: 'Complete overview of academic performance, attendance, and student progress',
      icon: FileText,
      color: 'bg-blue-100 text-blue-600'
    },
    { 
      id: 'financial', 
      name: 'Financial Analysis Report', 
      description: 'Detailed financial breakdown, fee collection, and revenue analysis',
      icon: DollarSign,
      color: 'bg-green-100 text-green-600'
    },
    { 
      id: 'attendance', 
      name: 'Attendance Analytics', 
      description: 'Student and staff attendance patterns, trends, and insights',
      icon: UserCheck,
      color: 'bg-purple-100 text-purple-600'
    },
    { 
      id: 'performance', 
      name: 'Performance Dashboard', 
      description: 'Academic performance metrics, grade distributions, and comparisons',
      icon: TrendingUp,
      color: 'bg-orange-100 text-orange-600'
    },
    { 
      id: 'enrollment', 
      name: 'Enrollment Trends', 
      description: 'Student enrollment patterns, demographics, and projections',
      icon: Users,
      color: 'bg-indigo-100 text-indigo-600'
    },
    { 
      id: 'custom', 
      name: 'Custom Report Builder', 
      description: 'Create custom reports with specific metrics and date ranges',
      icon: BarChart3,
      color: 'bg-pink-100 text-pink-600'
    }
  ];

  if (authLoading) {
    return (
      <DashboardLayout>
        <div className="flex items-center justify-center h-64">
          <div className="text-center">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto"></div>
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
              <BarChart3 className="h-8 w-8 text-blue-600" />
              <h1 className="text-3xl font-bold text-gray-900">Administrative Reports</h1>
            </div>
            <p className="text-gray-600 mt-2">Comprehensive analytics and institutional insights</p>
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
                <SelectItem value="custom">Custom Range</SelectItem>
              </SelectContent>
            </Select>
            <Button variant="outline">
              <Filter className="h-4 w-4 mr-2" />
              Advanced Filters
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
                      <p className={`text-xs ${metric.trend === 'up' ? 'text-green-600' : 'text-red-600'}`}>
                        {metric.change} from last period
                      </p>
                    </div>
                    <Icon className={`h-8 w-8 ${metric.color}`} />
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Department Performance */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <PieChart className="h-5 w-5" />
                <span>Department Performance Analysis</span>
              </CardTitle>
              <CardDescription>Academic performance breakdown by department</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {departmentPerformance.map((dept, index) => (
                  <div key={index} className="space-y-2">
                    <div className="flex justify-between items-center">
                      <div>
                        <span className="font-medium">{dept.department}</span>
                        <span className="text-sm text-gray-500 ml-2">({dept.students} students)</span>
                      </div>
                      <div className="text-right">
                        <span className="font-semibold">{dept.avgGrade}</span>
                        <span className="text-sm text-gray-500 ml-2">{dept.performance}%</span>
                      </div>
                    </div>
                    <Progress value={dept.performance} className="h-2" />
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Financial Breakdown */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <DollarSign className="h-5 w-5" />
                <span>Revenue Breakdown</span>
              </CardTitle>
              <CardDescription>Financial analysis by fee categories</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {financialBreakdown.map((item, index) => (
                  <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                    <div className="flex items-center space-x-3">
                      <div className={`w-4 h-4 rounded-full bg-blue-${(index + 1) * 100}`} />
                      <div>
                        <p className="font-medium">{item.category}</p>
                        <p className="text-sm text-gray-500">{item.percentage}% of total</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-semibold">${item.amount.toLocaleString()}</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Report Generation */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <FileText className="h-5 w-5" />
              <span>Generate Detailed Reports</span>
            </CardTitle>
            <CardDescription>Create comprehensive reports for different aspects of your institution</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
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

        {/* Quick Analytics */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <LineChart className="h-5 w-5" />
                <span>Enrollment Trends</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600">This Year</span>
                  <span className="font-semibold">1,248 students</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600">Last Year</span>
                  <span className="font-semibold">1,156 students</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600">Growth Rate</span>
                  <span className="font-semibold text-green-600">+8.0%</span>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <UserCheck className="h-5 w-5" />
                <span>Attendance Overview</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600">Average Attendance</span>
                  <span className="font-semibold">94.2%</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600">Best Performing Class</span>
                  <span className="font-semibold">Class 9A (97.1%)</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600">Improvement Needed</span>
                  <span className="font-semibold text-orange-600">Class 10B (89.3%)</span>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Calendar className="h-5 w-5" />
                <span>Upcoming Deadlines</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600">Fee Collection</span>
                  <Badge variant="outline">3 days</Badge>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600">Term Reports</span>
                  <Badge variant="outline">1 week</Badge>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600">Board Exams</span>
                  <Badge variant="outline">2 months</Badge>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </DashboardLayout>
  );
}