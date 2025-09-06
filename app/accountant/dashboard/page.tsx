'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/hooks/useAuth';
import DashboardLayout from '@/components/dashboard/DashboardLayout';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { 
  DollarSign, 
  CreditCard, 
  TrendingUp, 
  AlertCircle, 
  CheckCircle,
  Clock,
  FileText,
  Users
} from 'lucide-react';

export default function AccountantDashboardPage() {
  const router = useRouter();
  const { user, loading: authLoading } = useAuth();

  useEffect(() => {
    if (!authLoading && (!user || user.role !== 'accountant')) {
      router.push('/auth/login');
    }
  }, [user, authLoading, router]);

  // Mock financial data
  const financialData = {
    totalRevenue: 125430,
    collectedThisMonth: 45230,
    pendingFees: 15200,
    overdueFees: 8900,
    collectionRate: 85.2,
    recentTransactions: [
      { id: '1', student: 'Emma Wilson', amount: 5000, type: 'Tuition', status: 'completed', date: '2025-01-20' },
      { id: '2', student: 'James Johnson', amount: 1200, type: 'Transport', status: 'completed', date: '2025-01-19' },
      { id: '3', student: 'Sophia Davis', amount: 3500, type: 'Lab Fee', status: 'pending', date: '2025-01-18' }
    ]
  };

  const feeCategories = [
    { name: 'Tuition Fees', amount: 85430, percentage: 68, color: 'bg-blue-500' },
    { name: 'Transport Fees', amount: 15200, percentage: 12, color: 'bg-green-500' },
    { name: 'Lab Fees', amount: 10500, percentage: 8, color: 'bg-purple-500' },
    { name: 'Library Fees', amount: 8900, percentage: 7, color: 'bg-orange-500' },
    { name: 'Other Fees', amount: 5400, percentage: 5, color: 'bg-gray-500' }
  ];

  if (authLoading) {
    return (
      <DashboardLayout>
        <div className="flex items-center justify-center h-64">
          <div className="text-center">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-purple-600 mx-auto"></div>
            <p className="mt-2 text-gray-600">Loading accountant dashboard...</p>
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
              <DollarSign className="h-8 w-8 text-purple-600" />
              <h1 className="text-3xl font-bold text-gray-900">Financial Dashboard</h1>
            </div>
            <p className="text-gray-600 mt-2">
              Welcome back, {user?.name}! Monitor financial operations and fee collections.
            </p>
          </div>
          <Badge variant="default" className="bg-purple-600">
            Accountant
          </Badge>
        </div>

        {/* Financial Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Revenue</CardTitle>
              <DollarSign className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">${financialData.totalRevenue.toLocaleString()}</div>
              <p className="text-xs text-muted-foreground">
                <span className="text-green-600">+12%</span> from last month
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Collected This Month</CardTitle>
              <CheckCircle className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-green-600">${financialData.collectedThisMonth.toLocaleString()}</div>
              <p className="text-xs text-muted-foreground">
                {financialData.collectionRate}% collection rate
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Pending Fees</CardTitle>
              <Clock className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-yellow-600">${financialData.pendingFees.toLocaleString()}</div>
              <p className="text-xs text-muted-foreground">
                Awaiting payment
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Overdue Fees</CardTitle>
              <AlertCircle className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-red-600">${financialData.overdueFees.toLocaleString()}</div>
              <p className="text-xs text-muted-foreground">
                Requires attention
              </p>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Fee Categories Breakdown */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <TrendingUp className="h-5 w-5" />
                <span>Revenue Breakdown</span>
              </CardTitle>
              <CardDescription>Fee collection by category</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {feeCategories.map((category, index) => (
                  <div key={index} className="space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="text-sm font-medium">{category.name}</span>
                      <div className="text-right">
                        <span className="text-sm font-semibold">${category.amount.toLocaleString()}</span>
                        <span className="text-xs text-gray-500 ml-2">({category.percentage}%)</span>
                      </div>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div 
                        className={`${category.color} h-2 rounded-full`}
                        style={{ width: `${category.percentage}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Recent Transactions */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <CreditCard className="h-5 w-5" />
                <span>Recent Transactions</span>
              </CardTitle>
              <CardDescription>Latest fee payments and transactions</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {financialData.recentTransactions.map((transaction) => (
                  <div key={transaction.id} className="flex items-center justify-between p-3 border rounded-lg">
                    <div className="flex items-center space-x-3">
                      <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                        transaction.status === 'completed' ? 'bg-green-100' : 'bg-yellow-100'
                      }`}>
                        {transaction.status === 'completed' ? (
                          <CheckCircle className="h-5 w-5 text-green-600" />
                        ) : (
                          <Clock className="h-5 w-5 text-yellow-600" />
                        )}
                      </div>
                      <div>
                        <p className="font-medium">{transaction.student}</p>
                        <p className="text-sm text-gray-500">{transaction.type} • {transaction.date}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-semibold">${transaction.amount.toLocaleString()}</p>
                      <Badge variant={transaction.status === 'completed' ? 'default' : 'secondary'}>
                        {transaction.status}
                      </Badge>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Collection Performance */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <FileText className="h-5 w-5" />
              <span>Collection Performance</span>
            </CardTitle>
            <CardDescription>Monthly fee collection analysis</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div>
                <div className="flex justify-between text-sm mb-2">
                  <span>Collection Rate</span>
                  <span className="font-medium">{financialData.collectionRate}%</span>
                </div>
                <Progress value={financialData.collectionRate} className="h-2" />
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
                <div className="text-center p-4 bg-green-50 rounded-lg">
                  <div className="text-2xl font-bold text-green-600">
                    ${financialData.collectedThisMonth.toLocaleString()}
                  </div>
                  <p className="text-sm text-green-700">Collected</p>
                </div>
                <div className="text-center p-4 bg-yellow-50 rounded-lg">
                  <div className="text-2xl font-bold text-yellow-600">
                    ${financialData.pendingFees.toLocaleString()}
                  </div>
                  <p className="text-sm text-yellow-700">Pending</p>
                </div>
                <div className="text-center p-4 bg-red-50 rounded-lg">
                  <div className="text-2xl font-bold text-red-600">
                    ${financialData.overdueFees.toLocaleString()}
                  </div>
                  <p className="text-sm text-red-700">Overdue</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Quick Actions */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Users className="h-5 w-5" />
              <span>Quick Actions</span>
            </CardTitle>
            <CardDescription>Common financial tasks</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              <div className="p-4 border rounded-lg hover:bg-gray-50 cursor-pointer text-center">
                <DollarSign className="h-6 w-6 text-green-600 mx-auto mb-2" />
                <p className="text-sm font-medium">Record Payment</p>
              </div>
              <div className="p-4 border rounded-lg hover:bg-gray-50 cursor-pointer text-center">
                <FileText className="h-6 w-6 text-blue-600 mx-auto mb-2" />
                <p className="text-sm font-medium">Generate Invoice</p>
              </div>
              <div className="p-4 border rounded-lg hover:bg-gray-50 cursor-pointer text-center">
                <AlertCircle className="h-6 w-6 text-orange-600 mx-auto mb-2" />
                <p className="text-sm font-medium">Send Reminder</p>
              </div>
              <div className="p-4 border rounded-lg hover:bg-gray-50 cursor-pointer text-center">
                <TrendingUp className="h-6 w-6 text-purple-600 mx-auto mb-2" />
                <p className="text-sm font-medium">View Reports</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
}