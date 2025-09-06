'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/hooks/useAuth';
import DashboardLayout from '@/components/dashboard/DashboardLayout';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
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
  MessageCircle, 
  Send, 
  Search, 
  Plus,
  Clock,
  Mail,
  User,
  BookOpen,
  Bell
} from 'lucide-react';

export default function ParentMessagesPage() {
  const router = useRouter();
  const { user, loading: authLoading } = useAuth();
  const [searchTerm, setSearchTerm] = useState('');
  const [isComposeOpen, setIsComposeOpen] = useState(false);
  const [selectedConversation, setSelectedConversation] = useState<string | null>(null);

  useEffect(() => {
    if (!authLoading && (!user || user.role !== 'parent')) {
      router.push('/auth/login');
    }
  }, [user, authLoading, router]);

  // Mock message data
  const conversations = [
    {
      id: '1',
      teacherName: 'Sarah Johnson',
      subject: 'Mathematics',
      lastMessage: 'Emma is doing excellent work in algebra. Keep encouraging her practice.',
      timestamp: '2 hours ago',
      unread: true,
      avatar: 'https://images.pexels.com/photos/1181686/pexels-photo-1181686.jpeg'
    },
    {
      id: '2',
      teacherName: 'Mike Davis',
      subject: 'English',
      lastMessage: 'Thank you for your support with the reading assignments.',
      timestamp: '1 day ago',
      unread: false,
      avatar: 'https://images.pexels.com/photos/1040880/pexels-photo-1040880.jpeg'
    },
    {
      id: '3',
      teacherName: 'Lisa Brown',
      subject: 'Science',
      lastMessage: 'Emma needs to submit her lab report by Friday.',
      timestamp: '2 days ago',
      unread: true,
      avatar: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg'
    },
    {
      id: '4',
      teacherName: 'School Admin',
      subject: 'General',
      lastMessage: 'Parent-teacher meeting scheduled for January 25th.',
      timestamp: '3 days ago',
      unread: false,
      avatar: null
    }
  ];

  const messageHistory = [
    {
      id: '1',
      sender: 'Sarah Johnson',
      message: 'Emma is doing excellent work in algebra. She has shown great improvement in problem-solving skills.',
      timestamp: '2 hours ago',
      isTeacher: true
    },
    {
      id: '2',
      sender: 'You',
      message: 'Thank you for the update! We are very proud of her progress. Is there anything specific we should focus on at home?',
      timestamp: '1 hour ago',
      isTeacher: false
    },
    {
      id: '3',
      sender: 'Sarah Johnson',
      message: 'Continue with the practice worksheets. Also, encourage her to ask questions during class.',
      timestamp: '30 minutes ago',
      isTeacher: true
    }
  ];

  const teachers = [
    { name: 'Sarah Johnson', subject: 'Mathematics', email: 'sarah.johnson@springfield.edu' },
    { name: 'Mike Davis', subject: 'English', email: 'mike.davis@springfield.edu' },
    { name: 'Lisa Brown', subject: 'Science', email: 'lisa.brown@springfield.edu' },
    { name: 'John Smith', subject: 'Social Studies', email: 'john.smith@springfield.edu' }
  ];

  const filteredConversations = conversations.filter(conv =>
    conv.teacherName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    conv.subject.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const unreadCount = conversations.filter(conv => conv.unread).length;

  if (authLoading) {
    return (
      <DashboardLayout>
        <div className="flex items-center justify-center h-64">
          <div className="text-center">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-orange-600 mx-auto"></div>
            <p className="mt-2 text-gray-600">Loading messages...</p>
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
              <MessageCircle className="h-8 w-8 text-orange-600" />
              <h1 className="text-3xl font-bold text-gray-900">Messages</h1>
              {unreadCount > 0 && (
                <Badge variant="destructive" className="ml-2">
                  {unreadCount} unread
                </Badge>
              )}
            </div>
            <p className="text-gray-600 mt-2">Communicate with teachers and school administration</p>
          </div>
          <Dialog open={isComposeOpen} onOpenChange={setIsComposeOpen}>
            <DialogTrigger asChild>
              <Button className="bg-orange-600 hover:bg-orange-700">
                <Plus className="h-4 w-4 mr-2" />
                New Message
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Compose Message</DialogTitle>
                <DialogDescription>Send a message to your child's teacher</DialogDescription>
              </DialogHeader>
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label>To (Teacher)</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Select teacher" />
                    </SelectTrigger>
                    <SelectContent>
                      {teachers.map((teacher, index) => (
                        <SelectItem key={index} value={teacher.email}>
                          {teacher.name} - {teacher.subject}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label>Subject</Label>
                  <Input placeholder="Message subject" />
                </div>
                <div className="space-y-2">
                  <Label>Message</Label>
                  <Textarea placeholder="Type your message here..." rows={4} />
                </div>
                <div className="flex justify-end space-x-2">
                  <Button variant="outline" onClick={() => setIsComposeOpen(false)}>
                    Cancel
                  </Button>
                  <Button className="bg-orange-600 hover:bg-orange-700">
                    <Send className="h-4 w-4 mr-2" />
                    Send Message
                  </Button>
                </div>
              </div>
            </DialogContent>
          </Dialog>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Conversations List */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Mail className="h-5 w-5" />
                <span>Conversations</span>
              </CardTitle>
              <CardDescription>Your message threads with teachers</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-2 mb-4">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                  <Input
                    placeholder="Search conversations..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10"
                  />
                </div>
              </div>
              <div className="space-y-2">
                {filteredConversations.map((conversation) => (
                  <div 
                    key={conversation.id}
                    className={`p-3 border rounded-lg cursor-pointer hover:bg-gray-50 ${
                      selectedConversation === conversation.id ? 'bg-orange-50 border-orange-200' : ''
                    }`}
                    onClick={() => setSelectedConversation(conversation.id)}
                  >
                    <div className="flex items-start space-x-3">
                      <Avatar className="w-10 h-10">
                        <AvatarImage src={conversation.avatar || undefined} />
                        <AvatarFallback>
                          {conversation.teacherName.split(' ').map(n => n[0]).join('')}
                        </AvatarFallback>
                      </Avatar>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between">
                          <p className="font-medium text-sm">{conversation.teacherName}</p>
                          {conversation.unread && (
                            <div className="w-2 h-2 bg-orange-500 rounded-full"></div>
                          )}
                        </div>
                        <p className="text-xs text-gray-500">{conversation.subject}</p>
                        <p className="text-sm text-gray-600 truncate mt-1">{conversation.lastMessage}</p>
                        <p className="text-xs text-gray-400 mt-1">{conversation.timestamp}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Message Thread */}
          <Card className="lg:col-span-2">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <MessageCircle className="h-5 w-5" />
                <span>
                  {selectedConversation 
                    ? conversations.find(c => c.id === selectedConversation)?.teacherName 
                    : 'Select a conversation'
                  }
                </span>
              </CardTitle>
              {selectedConversation && (
                <CardDescription>
                  {conversations.find(c => c.id === selectedConversation)?.subject}
                </CardDescription>
              )}
            </CardHeader>
            <CardContent>
              {selectedConversation ? (
                <div className="space-y-4">
                  {/* Message History */}
                  <div className="space-y-3 max-h-96 overflow-y-auto">
                    {messageHistory.map((message) => (
                      <div key={message.id} className={`flex ${message.isTeacher ? 'justify-start' : 'justify-end'}`}>
                        <div className={`max-w-xs lg:max-w-md p-3 rounded-lg ${
                          message.isTeacher 
                            ? 'bg-gray-100 text-gray-900' 
                            : 'bg-orange-600 text-white'
                        }`}>
                          <p className="text-sm">{message.message}</p>
                          <p className={`text-xs mt-1 ${
                            message.isTeacher ? 'text-gray-500' : 'text-orange-100'
                          }`}>
                            {message.timestamp}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Message Input */}
                  <div className="border-t pt-4">
                    <div className="flex space-x-2">
                      <Input placeholder="Type your message..." className="flex-1" />
                      <Button className="bg-orange-600 hover:bg-orange-700">
                        <Send className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="text-center py-12 text-gray-500">
                  <MessageCircle className="h-12 w-12 mx-auto mb-4 text-gray-300" />
                  <p>Select a conversation to view messages</p>
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Quick Actions */}
        <Card>
          <CardHeader>
            <CardTitle>Quick Actions</CardTitle>
            <CardDescription>Common communication tasks</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
              <div className="p-4 border rounded-lg hover:bg-gray-50 cursor-pointer text-center">
                <User className="h-6 w-6 text-blue-600 mx-auto mb-2" />
                <p className="text-sm font-medium">Message Class Teacher</p>
              </div>
              <div className="p-4 border rounded-lg hover:bg-gray-50 cursor-pointer text-center">
                <BookOpen className="h-6 w-6 text-green-600 mx-auto mb-2" />
                <p className="text-sm font-medium">Subject Teachers</p>
              </div>
              <div className="p-4 border rounded-lg hover:bg-gray-50 cursor-pointer text-center">
                <Bell className="h-6 w-6 text-purple-600 mx-auto mb-2" />
                <p className="text-sm font-medium">School Admin</p>
              </div>
              <div className="p-4 border rounded-lg hover:bg-gray-50 cursor-pointer text-center">
                <Clock className="h-6 w-6 text-orange-600 mx-auto mb-2" />
                <p className="text-sm font-medium">Request Meeting</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
}