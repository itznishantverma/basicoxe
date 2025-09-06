// Core data types for the ERP system

export interface User {
  id: string;
  email: string;
  name: string;
  role: UserRole;
  avatar?: string;
  phone?: string;
  address?: string;
  clientId: string;
  isActive: boolean;
  createdAt: string;
  lastLogin?: string;
}

export type UserRole = 'superadmin' | 'admin' | 'teacher' | 'accountant' | 'student' | 'parent' | 'staff';

export interface Client {
  id: string;
  name: string;
  domain: string;
  subdomain: string;
  plan: SubscriptionPlan;
  status: ClientStatus;
  branding: ClientBranding;
  settings: ClientSettings;
  setupDate: string;
  lastActive: string;
  monthlyRevenue: number;
  totalStudents: number;
  totalStaff: number;
}

export type SubscriptionPlan = 'Basic' | 'Pro' | 'Enterprise';
export type ClientStatus = 'active' | 'inactive' | 'suspended' | 'trial';

export interface ClientBranding {
  logo?: string;
  primaryColor: string;
  secondaryColor: string;
  accentColor: string;
  instituteName: string;
  tagline?: string;
  favicon?: string;
}

export interface ClientSettings {
  timezone: string;
  currency: string;
  academicYearStart: string;
  academicYearEnd: string;
  workingDays: string[];
  schoolHours: {
    start: string;
    end: string;
  };
}

export interface Student {
  id: string;
  clientId: string;
  userId: string;
  rollNumber: string;
  admissionNumber: string;
  class: string;
  section: string;
  admissionDate: string;
  dateOfBirth: string;
  gender: 'male' | 'female' | 'other';
  bloodGroup?: string;
  parentId: string;
  guardianName: string;
  guardianPhone: string;
  guardianEmail: string;
  address: string;
  emergencyContact: string;
  medicalInfo?: string;
  status: 'active' | 'inactive' | 'graduated' | 'transferred';
  feeStatus: 'paid' | 'pending' | 'overdue';
  attendancePercentage: number;
  currentGrade?: string;
}

export interface Teacher {
  id: string;
  clientId: string;
  userId: string;
  employeeId: string;
  department: string;
  designation: string;
  subjects: string[];
  classes: string[];
  joiningDate: string;
  qualification: string;
  experience: number;
  salary: number;
  status: 'active' | 'inactive' | 'on_leave';
}

export interface Staff {
  id: string;
  clientId: string;
  userId: string;
  employeeId: string;
  department: string;
  designation: string;
  joiningDate: string;
  salary: number;
  status: 'active' | 'inactive' | 'on_leave';
}

export interface Parent {
  id: string;
  clientId: string;
  userId: string;
  children: string[]; // Student IDs
  occupation?: string;
  relationship: 'father' | 'mother' | 'guardian';
}

export interface AttendanceRecord {
  id: string;
  clientId: string;
  studentId: string;
  date: string;
  status: 'present' | 'absent' | 'late' | 'half_day';
  markedBy: string; // Teacher/Staff ID
  markedAt: string;
  remarks?: string;
}

export interface Class {
  id: string;
  clientId: string;
  name: string; // e.g., "10"
  section: string; // e.g., "A"
  classTeacherId: string;
  subjects: string[];
  totalStudents: number;
  capacity: number;
  room?: string;
}

export interface Subject {
  id: string;
  clientId: string;
  name: string;
  code: string;
  description?: string;
  classes: string[];
  teacherIds: string[];
}

export interface Fee {
  id: string;
  clientId: string;
  studentId: string;
  type: 'tuition' | 'transport' | 'library' | 'lab' | 'exam' | 'other';
  amount: number;
  dueDate: string;
  status: 'paid' | 'pending' | 'overdue' | 'partial';
  paidAmount: number;
  paidDate?: string;
  paymentMethod?: string;
  transactionId?: string;
  remarks?: string;
}

export interface Exam {
  id: string;
  clientId: string;
  name: string;
  type: 'unit_test' | 'mid_term' | 'final' | 'practical' | 'project';
  classes: string[];
  subjects: string[];
  startDate: string;
  endDate: string;
  totalMarks: number;
  passingMarks: number;
  status: 'scheduled' | 'ongoing' | 'completed' | 'cancelled';
}

export interface ExamResult {
  id: string;
  clientId: string;
  examId: string;
  studentId: string;
  subjectId: string;
  marksObtained: number;
  totalMarks: number;
  grade: string;
  remarks?: string;
  teacherId: string;
}

export interface Notification {
  id: string;
  clientId: string;
  title: string;
  message: string;
  type: 'info' | 'warning' | 'success' | 'error';
  targetRoles: UserRole[];
  targetUsers?: string[];
  isRead: boolean;
  createdAt: string;
  createdBy: string;
}

export interface DashboardStats {
  totalStudents: number;
  totalTeachers: number;
  totalStaff: number;
  presentToday: number;
  absentToday: number;
  attendanceRate: number;
  feesPending: number;
  feesCollected: number;
  upcomingExams: number;
  recentActivities: Activity[];
}

export interface Activity {
  id: string;
  type: 'admission' | 'fee_payment' | 'attendance' | 'exam' | 'announcement';
  message: string;
  timestamp: string;
  userId?: string;
  metadata?: Record<string, any>;
}