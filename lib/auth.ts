import { User, UserRole } from './types';

// Mock authentication service - replace with real auth implementation
class AuthService {
  private currentUser: User | null = null;
  private users: User[] = [
    {
      id: 'super-1',
      email: 'superadmin@eduorp.com',
      name: 'Super Administrator',
      role: 'superadmin',
      clientId: 'system',
      isActive: true,
      createdAt: '2024-01-01T00:00:00Z',
      avatar: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg'
    },
    {
      id: 'admin-1',
      email: 'admin@springfield.edu',
      name: 'John Smith',
      role: 'admin',
      clientId: 'client-1',
      isActive: true,
      createdAt: '2024-01-15T00:00:00Z',
      phone: '+1 (555) 123-4567',
      avatar: 'https://images.pexels.com/photos/1040880/pexels-photo-1040880.jpeg'
    },
    {
      id: 'teacher-1',
      email: 'sarah.johnson@springfield.edu',
      name: 'Sarah Johnson',
      role: 'teacher',
      clientId: 'client-1',
      isActive: true,
      createdAt: '2024-02-01T00:00:00Z',
      phone: '+1 (555) 234-5678',
      avatar: 'https://images.pexels.com/photos/1181686/pexels-photo-1181686.jpeg'
    },
    {
      id: 'accountant-1',
      email: 'mike.davis@springfield.edu',
      name: 'Mike Davis',
      role: 'accountant',
      clientId: 'client-1',
      isActive: true,
      createdAt: '2024-02-01T00:00:00Z',
      phone: '+1 (555) 345-6789'
    },
    {
      id: 'student-1',
      email: 'emma.wilson@student.springfield.edu',
      name: 'Emma Wilson',
      role: 'student',
      clientId: 'client-1',
      isActive: true,
      createdAt: '2024-06-15T00:00:00Z',
      phone: '+1 (555) 456-7890',
      avatar: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg'
    },
    {
      id: 'parent-1',
      email: 'robert.wilson@email.com',
      name: 'Robert Wilson',
      role: 'parent',
      clientId: 'client-1',
      isActive: true,
      createdAt: '2024-06-15T00:00:00Z',
      phone: '+1 (555) 567-8901'
    },
    {
      id: 'staff-1',
      email: 'lisa.brown@springfield.edu',
      name: 'Lisa Brown',
      role: 'staff',
      clientId: 'client-1',
      isActive: true,
      createdAt: '2024-03-01T00:00:00Z',
      phone: '+1 (555) 678-9012'
    }
  ];

  async login(email: string, password: string, role?: UserRole): Promise<User | null> {
    // Simulate API call delay
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    const user = this.users.find(u => u.email === email && u.isActive);
    if (user && (role ? user.role === role : true)) {
      this.currentUser = { ...user, lastLogin: new Date().toISOString() };
      localStorage.setItem('currentUser', JSON.stringify(this.currentUser));
      return this.currentUser;
    }
    return null;
  }

  async logout(): Promise<void> {
    this.currentUser = null;
    localStorage.removeItem('currentUser');
  }

  getCurrentUser(): User | null {
    if (!this.currentUser) {
      const stored = localStorage.getItem('currentUser');
      if (stored) {
        this.currentUser = JSON.parse(stored);
      }
    }
    return this.currentUser;
  }

  hasPermission(requiredRoles: UserRole[]): boolean {
    if (!this.currentUser) return false;
    return requiredRoles.includes(this.currentUser.role);
  }

  canAccessClient(clientId: string): boolean {
    if (!this.currentUser) return false;
    if (this.currentUser.role === 'superadmin') return true;
    return this.currentUser.clientId === clientId;
  }

  async createUser(userData: Partial<User>): Promise<User> {
    const newUser: User = {
      id: `user-${Date.now()}`,
      email: userData.email!,
      name: userData.name!,
      role: userData.role!,
      clientId: userData.clientId!,
      isActive: true,
      createdAt: new Date().toISOString(),
      ...userData
    };
    
    this.users.push(newUser);
    return newUser;
  }

  async updateUser(userId: string, updates: Partial<User>): Promise<User | null> {
    const userIndex = this.users.findIndex(u => u.id === userId);
    if (userIndex === -1) return null;
    
    this.users[userIndex] = { ...this.users[userIndex], ...updates };
    return this.users[userIndex];
  }

  async deleteUser(userId: string): Promise<boolean> {
    const userIndex = this.users.findIndex(u => u.id === userId);
    if (userIndex === -1) return false;
    
    this.users[userIndex].isActive = false;
    return true;
  }

  getUsersByClient(clientId: string): User[] {
    return this.users.filter(u => u.clientId === clientId && u.isActive);
  }

  getUsersByRole(role: UserRole, clientId?: string): User[] {
    return this.users.filter(u => 
      u.role === role && 
      u.isActive && 
      (clientId ? u.clientId === clientId : true)
    );
  }

  canAccessRoute(userRole: UserRole, route: string): boolean {
    const routePermissions: Record<string, UserRole[]> = {
      '/super-admin': ['superadmin'],
      '/dashboard': ['admin', 'teacher', 'accountant', 'student', 'parent', 'staff'],
      '/dashboard/students': ['admin', 'teacher'],
      '/dashboard/teachers': ['admin'],
      '/dashboard/staff': ['admin'],
      '/dashboard/attendance': ['admin', 'teacher'],
      '/dashboard/fees': ['admin', 'accountant'],
      '/dashboard/exams': ['admin', 'teacher'],
      '/dashboard/reports': ['admin', 'teacher', 'accountant'],
      '/dashboard/settings': ['admin']
    };

    const allowedRoles = routePermissions[route];
    return allowedRoles ? allowedRoles.includes(userRole) : false;
  }
}

export const authService = new AuthService();

// Role-based access control helpers
export const ROLE_PERMISSIONS = {
  superadmin: ['*'], // All permissions
  admin: [
    'manage_users', 'manage_students', 'manage_teachers', 'manage_staff',
    'view_reports', 'manage_fees', 'manage_exams', 'manage_attendance',
    'manage_settings', 'view_analytics'
  ],
  teacher: [
    'view_students', 'manage_attendance', 'manage_exams', 'view_reports',
    'manage_grades'
  ],
  accountant: [
    'manage_fees', 'view_financial_reports', 'manage_payments'
  ],
  student: [
    'view_profile', 'view_attendance', 'view_grades', 'view_fees'
  ],
  parent: [
    'view_child_profile', 'view_child_attendance', 'view_child_grades', 
    'view_child_fees', 'communicate_teachers'
  ],
  staff: [
    'view_profile', 'view_attendance'
  ]
};

export function hasPermission(userRole: UserRole, permission: string): boolean {
  const rolePermissions = ROLE_PERMISSIONS[userRole];
  return rolePermissions.includes('*') || rolePermissions.includes(permission);
}