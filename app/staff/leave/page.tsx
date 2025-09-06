'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/hooks/useAuth';
import DashboardLayout from '@/components/dashboard/DashboardLayout';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Textarea } from '@/components/ui/textarea';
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
  Select, 
  SelectContent, 
  SelectItem, 
  SelectTrigger, 
  SelectValue 
} from '@/components/ui/select';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import { 
  Calendar, 
  Plus, 
  Clock,
  CheckCircle,
  XCircle,
  AlertCircle,
  FileText
} from 'lucide-react';

export default function StaffLeavePage() {
  const router = useRouter();
  const { user, loading: authLoading } = useAuth();
  const [isRequestLeaveOpen, setIsRequestLeaveOpen] = useState(false);

  useEffect(() => {
    if (!authLoading && (!user || user.role !== 'staff')) {
      router.push('/auth/login');
    }
  }, [user, authLoading, router]);

  // Mock leave data
  const leaveBalance = {
    annual: { total: 15, used: 3, remaining: 12 },
    sick: { total: 10, used: 2, remaining: 8 },
    personal: { total: 5, used: 1, remaining: 4 },
    emergency: { total: 3, used: 0, remaining: 3 }
  };

  const leaveRequests = [
    {
      id: '1',
      type: 'Annual Leave',
      startDate: '2025-02-10',
      endDate: '2025-02-12',
      days: 3,
      reason: 'Family vacation',
      status: 'pending',
      appliedDate: '2025-01-20',
      approvedBy: null
    },
    {
      id: '2',
      type: 'Sick Leave',
      startDate: '2024-12-15',
      endDate: '2024-12-16',
      days: 2,
      reason: 'Flu symptoms',
      status: 'approved',
      appliedDate: '2024-12-14',
      approvedBy: 'John Smith'
    },
    {
      id: '3',
      type: 'Personal Leave',
      startDate: '2024-11-20',
      endDate: '2024-11-20',
      days: 1,
      reason: 'Personal appointment',
      status: 'approved',
      appliedDate: '2024-11-18',
      approvedBy: 'John Smith'
    },
    {
      id: '4',
      type: 'Annual Leave',
      startDate: '2024-10-10',
      endDate: '2024-10-12',
      days: 3,
      reason: 'Wedding ceremony',
      status: 'approved',
      appliedDate: '2024-10-01',
      approvedBy: 'John Smith'
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'approved': return 'bg-green-100 text-green-800';
      case 'pending': return 'bg-yellow-100 text-yellow-800';
      case 'rejected': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'approved': return CheckCircle;
      case 'pending': return Clock;
      case 'rejected': return XCircle;
      default: return AlertCircle;
    }
  };

  if (authLoading) {
    return (
      <DashboardLayout>
        <div className="flex items-center justify-center h-64">
          <div className="text-center">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-gray-600 mx-auto"></div>
            <p className="mt-2 text-gray-600">Loading leave requests...</p>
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
              <Calendar className="h-8 w-8 text-gray-600" />
              <h1 className="text-3xl font-bold text-gray-900">Leave Management</h1>
            </div>
            <p className="text-gray-600 mt-2">Manage your leave requests and track leave balance</p>
          </div>
          <Dialog open={isRequestLeaveOpen} onOpenChange={setIsRequestLeaveOpen}>
            <DialogTrigger asChild>
              <Button>
                <Plus className="h-4 w-4 mr-2" />
                Request Leave
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Request Leave</DialogTitle>
                <DialogDescription>Submit a new leave application</DialogDescription>
              </DialogHeader>
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label>Leave Type</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Select leave type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="annual">Annual Leave</SelectItem>
                      <SelectItem value="sick">Sick Leave</SelectItem>
                      <SelectItem value="personal">Personal Leave</SelectItem>
                      <SelectItem value="emergency">Emergency Leave</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label>Start Date</Label>
                    <Input type="date" />
                  </div>
                  <div className="space-y-2">
                    <Label>End Date</Label>
                    <Input type="date" />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label>Reason</Label>
                  <Textarea placeholder="Please provide reason for leave..." rows={3} />
                </div>
                <div className="flex justify-end space-x-2">
                  <Button variant="outline" onClick={() => setIsRequestLeaveOpen(false)}>
                    Cancel
                  </Button>
                  <Button>
                    Submit Request
                  </Button>
                </div>
              </div>
            </DialogContent>
          </Dialog>
        </div>

        {/* Leave Balance */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <FileText className="h-5 w-5" />
              <span>Leave Balance</span>
            </CardTitle>
            <CardDescription>Your available leave days for this year</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div className="p-4 bg-blue-50 rounded-lg">
                <div className="flex justify-between items-center mb-2">
                  <h3 className="font-medium text-blue-900">Annual Leave</h3>
                  <Badge variant="outline">{leaveBalance.annual.remaining} left</Badge>
                </div>
                <div className="space-y-1">
                  <Progress value={(leaveBalance.annual.remaining / leaveBalance.annual.total) * 100} className="h-2" />
                  <p className="text-xs text-blue-700">
                    {leaveBalance.annual.used} used of {leaveBalance.annual.total} days
                  </p>
                </div>
              </div>
              
              <div className="p-4 bg-green-50 rounded-lg">
                <div className="flex justify-between items-center mb-2">
                  <h3 className="font-medium text-green-900">Sick Leave</h3>
                  <Badge variant="outline">{leaveBalance.sick.remaining} left</Badge>
                </div>
                <div className="space-y-1">
                  <Progress value={(leaveBalance.sick.remaining / leaveBalance.sick.total) * 100} className="h-2" />
                  <p className="text-xs text-green-700">
                    {leaveBalance.sick.used} used of {leaveBalance.sick.total} days
                  </p>
                </div>
              </div>
              
              <div className="p-4 bg-purple-50 rounded-lg">
                <div className="flex justify-between items-center mb-2">
                  <h3 className="font-medium text-purple-900">Personal Leave</h3>
                  <Badge variant="outline">{leaveBalance.personal.remaining} left</Badge>
                </div>
                <div className="space-y-1">
                  <Progress value={(leaveBalance.personal.remaining / leaveBalance.personal.total) * 100} className="h-2" />
                  <p className="text-xs text-purple-700">
                    {leaveBalance.personal.used} used of {leaveBalance.personal.total} days
                  </p>
                </div>
              </div>
              
              <div className="p-4 bg-orange-50 rounded-lg">
                <div className="flex justify-between items-center mb-2">
                  <h3 className="font-medium text-orange-900">Emergency Leave</h3>
                  <Badge variant="outline">{leaveBalance.emergency.remaining} left</Badge>
                </div>
                <div className="space-y-1">
                  <Progress value={(leaveBalance.emergency.remaining / leaveBalance.emergency.total) * 100} className="h-2" />
                  <p className="text-xs text-orange-700">
                    {leaveBalance.emergency.used} used of {leaveBalance.emergency.total} days
                  </p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Leave Requests */}
        <Card>
          <CardHeader>
            <CardTitle>Leave Requests</CardTitle>
            <CardDescription>Your leave application history and status</CardDescription>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Leave Type</TableHead>
                  <TableHead>Duration</TableHead>
                  <TableHead>Days</TableHead>
                  <TableHead>Reason</TableHead>
                  <TableHead>Applied Date</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Approved By</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {leaveRequests.map((request) => {
                  const StatusIcon = getStatusIcon(request.status);
                  return (
                    <TableRow key={request.id}>
                      <TableCell>
                        <Badge variant="outline">{request.type}</Badge>
                      </TableCell>
                      <TableCell>
                        <div className="text-sm">
                          <p>{request.startDate}</p>
                          {request.startDate !== request.endDate && (
                            <p className="text-gray-500">to {request.endDate}</p>
                          )}
                        </div>
                      </TableCell>
                      <TableCell className="font-medium">{request.days}</TableCell>
                      <TableCell>
                        <p className="text-sm max-w-xs truncate">{request.reason}</p>
                      </TableCell>
                      <TableCell>{request.appliedDate}</TableCell>
                      <TableCell>
                        <div className="flex items-center space-x-2">
                          <StatusIcon className="h-4 w-4" />
                          <Badge className={getStatusColor(request.status)}>
                            {request.status}
                          </Badge>
                        </div>
                      </TableCell>
                      <TableCell>
                        {request.approvedBy || '-'}
                      </TableCell>
                    </TableRow>
                  );
                })}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
}