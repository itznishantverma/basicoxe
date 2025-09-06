'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/hooks/useAuth';
import DashboardLayout from '@/components/dashboard/DashboardLayout';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from '@/components/ui/table';
import { 
  DollarSign, 
  CreditCard, 
  CheckCircle, 
  AlertCircle,
  Clock,
  Download,
  Receipt,
  Calendar,
  Bell
} from 'lucide-react';

export default function ParentFeesPage() {
  const router = useRouter();
  const { user, loading: authLoading } = useAuth();

  useEffect(() => {
    if (!authLoading && (!user || user.role !== 'parent')) {
      router.push('/auth/login');
    }
  }, [user, authLoading, router]);

  // Mock fee data for child
  const feeStructure = [
    { 
      type: 'Tuition Fee', 
      amount: 5000, 
      dueDate: '2025-01-31', 
      status: 'paid',
      paidDate: '2025-01-15',
      paymentMethod: 'Online Banking'
    },
    { 
      type: 'Transport Fee', 
      amount: 1200, 
      dueDate: '2025-01-31', 
      status: 'pending',
      paidDate: null,
      paymentMethod: null
    },
    { 
      type: 'Library Fee', 
      amount: 300, 
      dueDate: '2025-01-31', 
      status: 'paid',
      paidDate: '2025-01-10',
      paymentMethod: 'Cash'
    },
    { 
      type: 'Lab Fee', 
      amount: 800, 
      dueDate: '2025-01-31', 
      status: 'pending',
      paidDate: null,
      paymentMethod: null
    },
    { 
      type: 'Exam Fee', 
      amount: 500, 
      dueDate: '2025-02-15', 
      status: 'upcoming',
      paidDate: null,
      paymentMethod: null
    }
  ];

  const paymentHistory = [
    { date: '2025-01-15', description: 'Tuition Fee - January', amount: 5000, method: 'Online Banking', receipt: 'RCP001' },
    { date: '2025-01-10', description: 'Library Fee - January', amount: 300, method: 'Cash', receipt: 'RCP002' },
    { date: '2024-12-15', description: 'Tuition Fee - December', amount: 5000, method: 'Online Banking', receipt: 'RCP003' },
    { date: '2024-12-10', description: 'Transport Fee - December', amount: 1200, method: 'Cheque', receipt: 'RCP004' }
  ];

  const totalAmount = feeStructure.reduce((sum, fee) => sum + fee.amount, 0);
  const paidAmount = feeStructure.filter(f => f.status === 'paid').reduce((sum, fee) => sum + fee.amount, 0);
  const pendingAmount = feeStructure.filter(f => f.status === 'pending').reduce((sum, fee) => sum + fee.amount, 0);
  const upcomingAmount = feeStructure.filter(f => f.status === 'upcoming').reduce((sum, fee) => sum + fee.amount, 0);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'paid': return 'bg-green-100 text-green-800';
      case 'pending': return 'bg-yellow-100 text-yellow-800';
      case 'upcoming': return 'bg-blue-100 text-blue-800';
      case 'overdue': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const feeReminders = [
    { message: 'Transport fee payment due in 3 days', type: 'warning', amount: 1200 },
    { message: 'Lab fee payment due in 3 days', type: 'warning', amount: 800 }
  ];

  if (authLoading) {
    return (
      <DashboardLayout>
        <div className="flex items-center justify-center h-64">
          <div className="text-center">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-orange-600 mx-auto"></div>
            <p className="mt-2 text-gray-600">Loading fees...</p>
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
              <DollarSign className="h-8 w-8 text-orange-600" />
              <h1 className="text-3xl font-bold text-gray-900">Child's Fees</h1>
            </div>
            <p className="text-gray-600 mt-2">Monitor your child's fee structure and payment status</p>
          </div>
          <Button variant="outline">
            <Download className="h-4 w-4 mr-2" />
            Download Statement
          </Button>
        </div>

        {/* Fee Reminders */}
        {feeReminders.length > 0 && (
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Bell className="h-5 w-5" />
                <span>Payment Reminders</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {feeReminders.map((reminder, index) => (
                  <div key={index} className="flex items-center justify-between p-3 bg-yellow-50 border border-yellow-200 rounded-lg">
                    <div className="flex items-center space-x-3">
                      <AlertCircle className="h-5 w-5 text-yellow-600" />
                      <div>
                        <p className="font-medium text-yellow-800">{reminder.message}</p>
                        <p className="text-sm text-yellow-600">Amount: ${reminder.amount.toLocaleString()}</p>
                      </div>
                    </div>
                    <Button size="sm" className="bg-orange-600 hover:bg-orange-700">
                      Pay Now
                    </Button>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        )}

        {/* Fee Summary */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Total Fees</p>
                  <p className="text-2xl font-bold">${totalAmount.toLocaleString()}</p>
                </div>
                <DollarSign className="h-8 w-8 text-orange-600" />
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Paid</p>
                  <p className="text-2xl font-bold text-green-600">${paidAmount.toLocaleString()}</p>
                </div>
                <CheckCircle className="h-8 w-8 text-green-600" />
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Pending</p>
                  <p className="text-2xl font-bold text-yellow-600">${pendingAmount.toLocaleString()}</p>
                </div>
                <Clock className="h-8 w-8 text-yellow-600" />
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Upcoming</p>
                  <p className="text-2xl font-bold text-blue-600">${upcomingAmount.toLocaleString()}</p>
                </div>
                <Calendar className="h-8 w-8 text-blue-600" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Fee Structure */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <CreditCard className="h-5 w-5" />
              <span>Fee Structure</span>
            </CardTitle>
            <CardDescription>Your child's fee breakdown for the current academic year</CardDescription>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Fee Type</TableHead>
                  <TableHead>Amount</TableHead>
                  <TableHead>Due Date</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Payment Details</TableHead>
                  <TableHead>Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {feeStructure.map((fee, index) => (
                  <TableRow key={index}>
                    <TableCell>
                      <div className="font-medium">{fee.type}</div>
                    </TableCell>
                    <TableCell className="font-semibold">
                      ${fee.amount.toLocaleString()}
                    </TableCell>
                    <TableCell>{fee.dueDate}</TableCell>
                    <TableCell>
                      <Badge className={getStatusColor(fee.status)}>
                        {fee.status}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      {fee.status === 'paid' ? (
                        <div className="text-sm">
                          <p>Paid: {fee.paidDate}</p>
                          <p className="text-gray-500">{fee.paymentMethod}</p>
                        </div>
                      ) : (
                        <span className="text-gray-400">-</span>
                      )}
                    </TableCell>
                    <TableCell>
                      {fee.status === 'paid' ? (
                        <Button variant="outline" size="sm">
                          <Receipt className="h-4 w-4 mr-1" />
                          Receipt
                        </Button>
                      ) : fee.status === 'pending' ? (
                        <Button size="sm" className="bg-orange-600 hover:bg-orange-700">
                          Pay Now
                        </Button>
                      ) : (
                        <Button variant="outline" size="sm" disabled>
                          Not Due
                        </Button>
                      )}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        {/* Payment Progress */}
        <Card>
          <CardHeader>
            <CardTitle>Payment Progress</CardTitle>
            <CardDescription>Fee payment status for this academic year</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div>
                <div className="flex justify-between text-sm mb-2">
                  <span>Payment Completion</span>
                  <span className="font-medium">{((paidAmount / totalAmount) * 100).toFixed(1)}%</span>
                </div>
                <Progress value={(paidAmount / totalAmount) * 100} className="h-3" />
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
                <div className="text-center p-4 bg-green-50 rounded-lg">
                  <div className="text-2xl font-bold text-green-600">${paidAmount.toLocaleString()}</div>
                  <p className="text-sm text-green-700">Amount Paid</p>
                </div>
                <div className="text-center p-4 bg-yellow-50 rounded-lg">
                  <div className="text-2xl font-bold text-yellow-600">${pendingAmount.toLocaleString()}</div>
                  <p className="text-sm text-yellow-700">Amount Pending</p>
                </div>
                <div className="text-center p-4 bg-blue-50 rounded-lg">
                  <div className="text-2xl font-bold text-blue-600">${upcomingAmount.toLocaleString()}</div>
                  <p className="text-sm text-blue-700">Amount Upcoming</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Payment History */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Receipt className="h-5 w-5" />
              <span>Payment History</span>
            </CardTitle>
            <CardDescription>Recent fee payments and transactions</CardDescription>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Date</TableHead>
                  <TableHead>Description</TableHead>
                  <TableHead>Amount</TableHead>
                  <TableHead>Payment Method</TableHead>
                  <TableHead>Receipt</TableHead>
                  <TableHead>Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {paymentHistory.map((payment, index) => (
                  <TableRow key={index}>
                    <TableCell>{payment.date}</TableCell>
                    <TableCell>
                      <div className="font-medium">{payment.description}</div>
                    </TableCell>
                    <TableCell className="font-semibold">
                      ${payment.amount.toLocaleString()}
                    </TableCell>
                    <TableCell>
                      <Badge variant="outline">{payment.method}</Badge>
                    </TableCell>
                    <TableCell className="font-mono text-sm">
                      {payment.receipt}
                    </TableCell>
                    <TableCell>
                      <Button variant="outline" size="sm">
                        <Download className="h-4 w-4 mr-1" />
                        Download
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
}