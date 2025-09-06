import { 
  Client, Student, Teacher, Staff, Parent, AttendanceRecord, 
  Class, Subject, Fee, Exam, ExamResult, Notification, 
  DashboardStats, Activity, ClientBranding, ClientSettings 
} from './types';

// Mock data service - replace with real database calls
class DataService {
  // Clients data
  private clients: Client[] = [
    {
      id: 'client-1',
      name: 'Springfield High School',
      domain: 'springfield.edu',
      subdomain: 'springfield',
      plan: 'Pro',
      status: 'active',
      setupDate: '2024-01-15T00:00:00Z',
      lastActive: '2 hours ago',
      monthlyRevenue: 299,
      totalStudents: 1248,
      totalStaff: 64,
      branding: {
        primaryColor: '#3B82F6',
        secondaryColor: '#1E40AF',
        accentColor: '#F59E0B',
        instituteName: 'Springfield High School',
        tagline: 'Excellence in Education'
      },
      settings: {
        timezone: 'America/New_York',
        currency: 'USD',
        academicYearStart: '2024-08-01',
        academicYearEnd: '2025-07-31',
        workingDays: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
        schoolHours: { start: '08:00', end: '15:00' }
      }
    },
    {
      id: 'client-2',
      name: 'Riverside College',
      domain: 'riverside.edu',
      subdomain: 'riverside',
      plan: 'Enterprise',
      status: 'active',
      setupDate: '2023-09-22T00:00:00Z',
      lastActive: '30 minutes ago',
      monthlyRevenue: 699,
      totalStudents: 2850,
      totalStaff: 145,
      branding: {
        primaryColor: '#059669',
        secondaryColor: '#047857',
        accentColor: '#DC2626',
        instituteName: 'Riverside College',
        tagline: 'Shaping Future Leaders'
      },
      settings: {
        timezone: 'America/Los_Angeles',
        currency: 'USD',
        academicYearStart: '2024-09-01',
        academicYearEnd: '2025-06-30',
        workingDays: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
        schoolHours: { start: '09:00', end: '16:00' }
      }
    }
  ];

  // Students data
  private students: Student[] = [
    {
      id: 'student-1',
      clientId: 'client-1',
      userId: 'student-1',
      rollNumber: '2024001',
      admissionNumber: 'SHS2024001',
      class: '10',
      section: 'A',
      admissionDate: '2024-06-15',
      dateOfBirth: '2009-03-15',
      gender: 'female',
      bloodGroup: 'O+',
      parentId: 'parent-1',
      guardianName: 'Robert Wilson',
      guardianPhone: '+1 (555) 567-8901',
      guardianEmail: 'robert.wilson@email.com',
      address: '123 Oak Street, Springfield, IL 62701',
      emergencyContact: '+1 (555) 567-8902',
      status: 'active',
      feeStatus: 'paid',
      attendancePercentage: 95.5,
      currentGrade: 'A'
    },
    {
      id: 'student-2',
      clientId: 'client-1',
      userId: 'user-student-2',
      rollNumber: '2024002',
      admissionNumber: 'SHS2024002',
      class: '10',
      section: 'A',
      admissionDate: '2024-06-15',
      dateOfBirth: '2009-05-22',
      gender: 'male',
      bloodGroup: 'A+',
      parentId: 'parent-2',
      guardianName: 'Michael Johnson',
      guardianPhone: '+1 (555) 678-9012',
      guardianEmail: 'michael.johnson@email.com',
      address: '456 Pine Avenue, Springfield, IL 62701',
      emergencyContact: '+1 (555) 678-9013',
      status: 'active',
      feeStatus: 'pending',
      attendancePercentage: 88.2,
      currentGrade: 'B+'
    },
    {
      id: 'student-3',
      clientId: 'client-1',
      userId: 'user-student-3',
      rollNumber: '2024003',
      admissionNumber: 'SHS2024003',
      class: '9',
      section: 'B',
      admissionDate: '2024-06-15',
      dateOfBirth: '2010-01-10',
      gender: 'female',
      bloodGroup: 'B+',
      parentId: 'parent-3',
      guardianName: 'Sarah Davis',
      guardianPhone: '+1 (555) 789-0123',
      guardianEmail: 'sarah.davis@email.com',
      address: '789 Elm Street, Springfield, IL 62701',
      emergencyContact: '+1 (555) 789-0124',
      status: 'active',
      feeStatus: 'overdue',
      attendancePercentage: 92.1,
      currentGrade: 'A-'
    }
  ];

  // Teachers data
  private teachers: Teacher[] = [
    {
      id: 'teacher-1',
      clientId: 'client-1',
      userId: 'teacher-1',
      employeeId: 'EMP001',
      department: 'Mathematics',
      designation: 'Senior Teacher',
      subjects: ['Mathematics', 'Statistics'],
      classes: ['10A', '10B', '11A'],
      joiningDate: '2020-08-01',
      qualification: 'M.Sc Mathematics, B.Ed',
      experience: 8,
      salary: 55000,
      status: 'active'
    },
    {
      id: 'teacher-2',
      clientId: 'client-1',
      userId: 'user-teacher-2',
      employeeId: 'EMP002',
      department: 'English',
      designation: 'Head of Department',
      subjects: ['English Literature', 'English Language'],
      classes: ['9A', '9B', '10A'],
      joiningDate: '2018-07-15',
      qualification: 'M.A English, B.Ed',
      experience: 12,
      salary: 62000,
      status: 'active'
    }
  ];

  // Classes data
  private classes: Class[] = [
    {
      id: 'class-1',
      clientId: 'client-1',
      name: '10',
      section: 'A',
      classTeacherId: 'teacher-1',
      subjects: ['Mathematics', 'English', 'Science', 'Social Studies'],
      totalStudents: 32,
      capacity: 35,
      room: 'Room 101'
    },
    {
      id: 'class-2',
      clientId: 'client-1',
      name: '10',
      section: 'B',
      classTeacherId: 'teacher-2',
      subjects: ['Mathematics', 'English', 'Science', 'Social Studies'],
      totalStudents: 30,
      capacity: 35,
      room: 'Room 102'
    },
    {
      id: 'class-3',
      clientId: 'client-1',
      name: '9',
      section: 'A',
      classTeacherId: 'teacher-1',
      subjects: ['Mathematics', 'English', 'Science', 'Social Studies'],
      totalStudents: 35,
      capacity: 35,
      room: 'Room 201'
    }
  ];

  // Attendance records
  private attendanceRecords: AttendanceRecord[] = [
    {
      id: 'att-1',
      clientId: 'client-1',
      studentId: 'student-1',
      date: '2025-01-20',
      status: 'present',
      markedBy: 'teacher-1',
      markedAt: '2025-01-20T09:00:00Z'
    },
    {
      id: 'att-2',
      clientId: 'client-1',
      studentId: 'student-2',
      date: '2025-01-20',
      status: 'present',
      markedBy: 'teacher-1',
      markedAt: '2025-01-20T09:00:00Z'
    },
    {
      id: 'att-3',
      clientId: 'client-1',
      studentId: 'student-3',
      date: '2025-01-20',
      status: 'absent',
      markedBy: 'teacher-1',
      markedAt: '2025-01-20T09:00:00Z',
      remarks: 'Sick leave'
    }
  ];

  // Fees data
  private fees: Fee[] = [
    {
      id: 'fee-1',
      clientId: 'client-1',
      studentId: 'student-1',
      type: 'tuition',
      amount: 5000,
      dueDate: '2025-01-31',
      status: 'paid',
      paidAmount: 5000,
      paidDate: '2025-01-15',
      paymentMethod: 'online',
      transactionId: 'TXN123456'
    },
    {
      id: 'fee-2',
      clientId: 'client-1',
      studentId: 'student-2',
      type: 'tuition',
      amount: 5000,
      dueDate: '2025-01-31',
      status: 'pending',
      paidAmount: 0
    },
    {
      id: 'fee-3',
      clientId: 'client-1',
      studentId: 'student-3',
      type: 'tuition',
      amount: 5000,
      dueDate: '2024-12-31',
      status: 'overdue',
      paidAmount: 0
    }
  ];

  // API methods
  async getClients(): Promise<Client[]> {
    return [...this.clients];
  }

  async getClient(clientId: string): Promise<Client | null> {
    return this.clients.find(c => c.id === clientId) || null;
  }

  async createClient(clientData: Partial<Client>): Promise<Client> {
    const newClient: Client = {
      id: `client-${Date.now()}`,
      name: clientData.name!,
      domain: clientData.domain!,
      subdomain: clientData.subdomain!,
      plan: clientData.plan || 'Basic',
      status: 'active',
      setupDate: new Date().toISOString(),
      lastActive: 'Just now',
      monthlyRevenue: 0,
      totalStudents: 0,
      totalStaff: 0,
      branding: {
        primaryColor: '#3B82F6',
        secondaryColor: '#1E40AF',
        accentColor: '#F59E0B',
        instituteName: clientData.name!,
        ...clientData.branding
      },
      settings: {
        timezone: 'America/New_York',
        currency: 'USD',
        academicYearStart: '2024-08-01',
        academicYearEnd: '2025-07-31',
        workingDays: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
        schoolHours: { start: '08:00', end: '15:00' },
        ...clientData.settings
      }
    };
    
    this.clients.push(newClient);
    return newClient;
  }

  async getStudents(clientId: string): Promise<Student[]> {
    return this.students.filter(s => s.clientId === clientId);
  }

  async getStudent(studentId: string): Promise<Student | null> {
    return this.students.find(s => s.id === studentId) || null;
  }

  async createStudent(studentData: Partial<Student>): Promise<Student> {
    const newStudent: Student = {
      id: `student-${Date.now()}`,
      rollNumber: `${new Date().getFullYear()}${String(this.students.length + 1).padStart(3, '0')}`,
      admissionNumber: `ADM${Date.now()}`,
      status: 'active',
      feeStatus: 'pending',
      attendancePercentage: 0,
      ...studentData
    } as Student;
    
    this.students.push(newStudent);
    return newStudent;
  }

  async updateStudent(studentId: string, updates: Partial<Student>): Promise<Student | null> {
    const index = this.students.findIndex(s => s.id === studentId);
    if (index === -1) return null;
    
    this.students[index] = { ...this.students[index], ...updates };
    return this.students[index];
  }

  async getTeachers(clientId: string): Promise<Teacher[]> {
    return this.teachers.filter(t => t.clientId === clientId);
  }

  async getClasses(clientId: string): Promise<Class[]> {
    return this.classes.filter(c => c.clientId === clientId);
  }

  async getAttendanceRecords(clientId: string, date?: string, classId?: string): Promise<AttendanceRecord[]> {
    let records = this.attendanceRecords.filter(r => r.clientId === clientId);
    
    if (date) {
      records = records.filter(r => r.date === date);
    }
    
    return records;
  }

  async markAttendance(records: Partial<AttendanceRecord>[]): Promise<AttendanceRecord[]> {
    const newRecords = records.map(record => ({
      id: `att-${Date.now()}-${Math.random()}`,
      markedAt: new Date().toISOString(),
      ...record
    } as AttendanceRecord));
    
    this.attendanceRecords.push(...newRecords);
    return newRecords;
  }

  async getFees(clientId: string, studentId?: string): Promise<Fee[]> {
    let fees = this.fees.filter(f => f.clientId === clientId);
    
    if (studentId) {
      fees = fees.filter(f => f.studentId === studentId);
    }
    
    return fees;
  }

  async getDashboardStats(clientId: string): Promise<DashboardStats> {
    const students = await this.getStudents(clientId);
    const teachers = await this.getTeachers(clientId);
    const todayAttendance = await this.getAttendanceRecords(clientId, new Date().toISOString().split('T')[0]);
    const fees = await this.getFees(clientId);
    
    const presentToday = todayAttendance.filter(r => r.status === 'present').length;
    const absentToday = todayAttendance.filter(r => r.status === 'absent').length;
    const attendanceRate = students.length > 0 ? (presentToday / students.length) * 100 : 0;
    
    const feesPending = fees.filter(f => f.status === 'pending' || f.status === 'overdue')
      .reduce((sum, f) => sum + (f.amount - f.paidAmount), 0);
    
    const feesCollected = fees.filter(f => f.status === 'paid')
      .reduce((sum, f) => sum + f.paidAmount, 0);

    const recentActivities: Activity[] = [
      {
        id: '1',
        type: 'admission',
        message: 'New student admission: Emma Wilson (Class 10A)',
        timestamp: '2 hours ago'
      },
      {
        id: '2',
        type: 'fee_payment',
        message: 'Fee payment received from Robert Wilson',
        timestamp: '4 hours ago'
      },
      {
        id: '3',
        type: 'attendance',
        message: 'Attendance marked for Class 10A',
        timestamp: '6 hours ago'
      }
    ];

    return {
      totalStudents: students.length,
      totalTeachers: teachers.length,
      totalStaff: 0, // Add staff count when implemented
      presentToday,
      absentToday,
      attendanceRate,
      feesPending,
      feesCollected,
      upcomingExams: 2,
      recentActivities
    };
  }

  async getNotifications(clientId: string, userId: string): Promise<Notification[]> {
    // Mock notifications - implement based on user role and client
    return [
      {
        id: 'notif-1',
        clientId,
        title: 'Fee Reminder',
        message: '15 students have pending fees due this week',
        type: 'warning',
        targetRoles: ['admin', 'accountant'],
        isRead: false,
        createdAt: '2025-01-20T10:00:00Z',
        createdBy: 'system'
      },
      {
        id: 'notif-2',
        clientId,
        title: 'System Update',
        message: 'New features available in attendance module',
        type: 'info',
        targetRoles: ['admin', 'teacher'],
        isRead: false,
        createdAt: '2025-01-20T09:00:00Z',
        createdBy: 'system'
      }
    ];
  }
}

export const dataService = new DataService();