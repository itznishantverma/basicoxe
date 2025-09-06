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
  DollarSign,
  CreditCard,
  PieChart,
  Calendar,
  Filter
} from 'lucide-react';

export default function AccountantReportsPage() {
  const router = useRouter();
  const { user, loading: authLoading } = useAuth();
  const [selectedPeriod, setSelectedPeriod] = useState('this_month');
  const [selectedReport, setSelectedReport] = useState('financial');

  useEffect(() => {
    if (!authLoading && (!user || user.role !== 'accountant')) {
      router.push('/auth/login');
    }
  }, [user, authLoading, router]);

  const financialData = [
    {
      title: 'Total Revenue',
      value: '$125,430',
      change: '+12.5%',
      trend: 'up',
      icon: DollarSign,
      color: 'text-green-600'
    },
    {
      title: 'Collection Rate',
      value: '89.2%',
      change: '+3.2%',
      trend: 'up',
      icon: TrendingUp,
      color: 'text-blue-600'
    },
    {
      title: 'Pending Payments',
      value: '$15,200',
      change: '-8.1%',
      trend: 'down',
      icon: CreditCard,
      color: 'text-orange-600'
    },
    {
      title: 'Overdue Amount',
      value: '$8,900',
      change: '-15.3%',
      trend: 'down',
      icon: BarChart3,
      color: 'text-red-600'
    }
  ];

  const feeCategories = [
    { category: 'Tuition Fees', amount: 85430, percentage: 68, students: 320 },
    { category: 'Transport Fees', amount: 15200, percentage: 12, students: 180 },
    { category: 'Library Fees', amount: 8900, percentage: 7, students: 340 },
    { category: 'Lab Fees', amount: 10500, percentage: 8, students: 280 },
    { category: 'Other Fees', amount: 5400, percentage: 5, students: 150 }
  ];

  const monthlyTrends = [
    { month: 'Aug', collected: 45000, target: 50000, rate: 90 },
    { month: 'Sep', collected: 48000, target: 50000, rate: 96 },
    { month: 'Oct', collected: 52000, target: 55000, rate: 94.5 },
    { month: 'Nov', collected: 49000, target: 50000, rate: 98 },
    { month: 'Dec', collected: 47000, target: 50000, rate: 94 },
    { month: 'Jan', collected: 42000, target: 50000, rate: 84 }
  ];

  const availableReports = [
    { 
      id: 'financial_summary', 
      name: 'Financial Summary Report', 
      description: 'Complete financial overview with revenue analysis and collection rates',
      icon: DollarSign,
      color: 'bg-green-100 text-green-600'
    },
    { 
      id: 'collection_analysis', 
      name: 'Fee Collection Analysis', 
      description: 'Detailed analysis of fee collection patterns and outstanding amounts',
      icon: TrendingUp,
      color: 'bg-blue-100 text-blue-600'
    },
    { 
      id: 'payment_methods', 
      name: 'Payment Methods Report', 
      description: 'Breakdown of payments by method and transaction analysis',
      icon: CreditCard,
      color: 'bg-purple-100 text-purple-600'
    },
    { 
      id: 'overdue_analysis', 
      name: 'Overdue Payments Report', 
      description: 'Analysis of overdue payments and collection strategies',
      icon: BarChart3,
      color: 'bg-red-100 text-red-600'
    },
    { 
      id: 'monthly_trends', 
      name: 'Monthly Trends Report', 
      description: 'Monthly collection trends and performance comparisons',
      icon: Calendar,
      color: 'bg-orange-100 text-orange-600'
    },
    { 
      id: 'custom_financial', 
      name: 'Custom Financial Report', 
      description: 'Create custom reports with specific date ranges and filters',
      icon: FileText,
      color: 'bg-indigo-100 text-indigo-600'
    }
  ];

  if (authLoading) {
    return (
      <DashboardLayout>
        <div className="flex items-center justify-center h-64">
          <div className="text-center">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-purple-600 mx-auto"></div>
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
              <BarChart3 className="h-8 w-8 text-purple-600" />
              <h1 className="text-3xl font-bold text-gray-900">Financial Reports</h1>
            </div>
            <p className="text-gray-600 mt-2">Comprehensive financial analytics and insights</p>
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

        {/* Key Financial Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {financialData.map((metric, index) => {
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
          {/* Fee Categories Analysis */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <PieChart className="h-5 w-5" />
                <span>Revenue by Fee Category</span>
              </CardTitle>
              <CardDescription>Breakdown of revenue by different fee types</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {feeCategories.map((category, index) => (
                  <div key={index} className="space-y-2">
                    <div className="flex justify-between items-center">
                      <div>
                        <span className="font-medium">{category.category}</span>
                        <span className="text-sm text-gray-500 ml-2">({category.students} students)</span>
                      </div>
                      <div className="text-right">
                        <span className="font-semibold">${category.amount.toLocaleString()}</span>
                        <span className="text-sm text-gray-500 ml-2">{category.percentage}%</span>
                      </div>
                    </div>
                    <Progress value={category.percentage} className="h-2" />
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Monthly Collection Trends */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <TrendingUp className="h-5 w-5" />
                <span>Monthly Collection Trends</span>
              </CardTitle>
              <CardDescription>Collection performance over the academic year</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {monthlyTrends.map((month, index) => (
                  <div key={index} className="space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="font-medium">{month.month}</span>
                      <div className="text-right">
                        <span className="text-sm font-medium">${month.collected.toLocaleString()}</span>
                        <span className="text-xs text-gray-500 ml-2">/ ${month.target.toLocaleString()}</span>
                      </div>
                    </div>
                    <Progress value={month.rate} className="h-2" />
                    <p className="text-xs text-gray-500">{month.rate}% of target achieved</p>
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
              <span>Generate Financial Reports</span>
            </CardTitle>
            <CardDescription>Create detailed financial reports for different aspects</CardDescription>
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

        {/* Quick Financial Insights */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <Card>
            <CardHeader>
              <CardTitle>Collection Efficiency</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-center">
                <div className="text-2xl font-bold text-green-600">89.2%</div>
                <p className="text-sm text-gray-500">Overall Rate</p>
                <p className="text-lg font-semibold mt-2 text-green-600">Excellent</p>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Outstanding Amount</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-center">
                <div className="text-2xl font-bold text-orange-600">$24,100</div>
                <p className="text-sm text-gray-500">Pending + Overdue</p>
                <p className="text-lg font-semibold mt-2 text-orange-600">Needs Attention</p>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Monthly Target</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-center">
                <div className="text-2xl font-bold text-blue-600">84%</div>
                <p className="text-sm text-gray-500">January Progress</p>
                <p className="text-lg font-semibold mt-2 text-blue-600">On Track</p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </DashboardLayout>
  );
}