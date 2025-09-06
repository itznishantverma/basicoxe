'use client';

import { useState, useEffect, Suspense } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/hooks/useAuth';
import { UserRole } from '@/lib/types';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Building, User, Shield, GraduationCap, Users } from 'lucide-react';
import { Badge } from '@/components/ui/badge';

function LoginForm() {
  const router = useRouter();
  const { login, loading: authLoading, user } = useAuth();
  const [role, setRole] = useState<UserRole>('admin');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  // Redirect if already logged in
  useEffect(() => {
    if (user) {
      if (user.role === 'superadmin') {
        router.push('/super-admin');
      } else {
        router.push('/dashboard');
      }
    }
  }, [user, router]);

  const getRoleInfo = (selectedRole: string) => {
    switch (selectedRole) {
      case 'superadmin':
        return {
          icon: Shield,
          title: 'Super Admin Login',
          description: 'Manage all client accounts and system settings',
          color: 'text-red-600',
          bgColor: 'bg-red-50',
        };
      case 'admin':
        return {
          icon: Building,
          title: 'Institution Admin Login',
          description: 'Full access to your institution\'s ERP system',
          color: 'text-blue-600',
          bgColor: 'bg-blue-50',
        };
      case 'teacher':
        return {
          icon: Users,
          title: 'Teacher Login',
          description: 'Access teaching tools and student management',
          color: 'text-green-600',
          bgColor: 'bg-green-50',
        };
      case 'accountant':
        return {
          icon: Users,
          title: 'Accountant Login',
          description: 'Manage fees and financial records',
          color: 'text-purple-600',
          bgColor: 'bg-purple-50',
        };
      case 'student':
        return {
          icon: GraduationCap,
          title: 'Student Login',
          description: 'View your academic information and updates',
          color: 'text-purple-600',
          bgColor: 'bg-purple-50',
        };
      case 'parent':
        return {
          icon: Users,
          title: 'Parent Login',
          description: 'Track your child\'s academic progress',
          color: 'text-orange-600',
          bgColor: 'bg-orange-50',
        };
      case 'staff':
        return {
          icon: Users,
          title: 'Staff Login',
          description: 'Access staff tools and information',
          color: 'text-gray-600',
          bgColor: 'bg-gray-50',
        };
      default:
        return {
          icon: User,
          title: 'Login',
          description: 'Access your account',
          color: 'text-gray-600',
          bgColor: 'bg-gray-50',
        };
    }
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    try {
      const success = await login(email, password, role);
      if (success) {
        // Redirect will happen via useEffect above
      } else {
        setError('Invalid credentials. Please try again.');
      }
    } catch (err) {
      setError('Login failed. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  // Demo credentials helper
  const fillDemoCredentials = (demoRole: UserRole) => {
    const demoCredentials = {
      superadmin: { email: 'superadmin@eduorp.com', password: 'demo123' },
      admin: { email: 'admin@springfield.edu', password: 'demo123' },
      teacher: { email: 'sarah.johnson@springfield.edu', password: 'demo123' },
      accountant: { email: 'mike.davis@springfield.edu', password: 'demo123' },
      student: { email: 'emma.wilson@student.springfield.edu', password: 'demo123' },
      parent: { email: 'robert.wilson@email.com', password: 'demo123' },
      staff: { email: 'lisa.brown@springfield.edu', password: 'demo123' }
    };
    
    const creds = demoCredentials[demoRole];
    setRole(demoRole);
    setEmail(creds.email);
    setPassword(creds.password);
  };

  if (authLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-2 text-gray-600">Loading...</p>
        </div>
      </div>
    );
  }

  const roleInfo = getRoleInfo(role);
  const RoleIcon = roleInfo.icon;

  return (
    <div className={`min-h-screen ${roleInfo.bgColor} flex items-center justify-center p-4`}>
      <div className="w-full max-w-md">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="flex items-center justify-center space-x-2 mb-4">
            <Building className="h-8 w-8 text-blue-600" />
            <span className="text-2xl font-bold text-gray-900">EduERP</span>
          </div>
          <Badge variant="secondary" className="mb-2">
            Secure Login Portal
          </Badge>
        </div>

        <Card className="shadow-lg border-0">
          <CardHeader className="text-center">
            <div className={`w-16 h-16 rounded-full ${roleInfo.bgColor} flex items-center justify-center mx-auto mb-4`}>
              <RoleIcon className={`h-8 w-8 ${roleInfo.color}`} />
            </div>
            <CardTitle className="text-2xl">{roleInfo.title}</CardTitle>
            <CardDescription>{roleInfo.description}</CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleLogin} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="role">Login As</Label>
                <Select value={role} onValueChange={(value: UserRole) => setRole(value)}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="superadmin">Super Admin</SelectItem>
                    <SelectItem value="admin">Institution Admin</SelectItem>
                    <SelectItem value="teacher">Teacher</SelectItem>
                    <SelectItem value="accountant">Accountant</SelectItem>
                    <SelectItem value="student">Student</SelectItem>
                    <SelectItem value="parent">Parent</SelectItem>
                    <SelectItem value="staff">Staff Member</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="password">Password</Label>
                <Input
                  id="password"
                  type="password"
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
              </div>

              {error && (
                <div className="text-red-600 text-sm text-center bg-red-50 p-2 rounded">
                  {error}
                </div>
              )}

              <Button type="submit" className="w-full" disabled={isLoading}>
                {isLoading ? 'Signing In...' : 'Sign In'}
              </Button>
            </form>

            {/* Demo Credentials */}
            <div className="mt-6 p-4 bg-blue-50 rounded-lg">
              <p className="text-sm font-medium text-blue-900 mb-2">Demo Credentials:</p>
              <div className="grid grid-cols-2 gap-2">
                {(['superadmin', 'admin', 'teacher', 'accountant', 'student', 'parent'] as UserRole[]).map((demoRole) => (
                  <Button
                    key={demoRole}
                    variant="outline"
                    size="sm"
                    type="button"
                    onClick={() => fillDemoCredentials(demoRole)}
                    className="text-xs"
                  >
                    {demoRole}
                  </Button>
                ))}
              </div>
            </div>

            <div className="mt-6 text-center">
              <Button variant="link" className="text-sm">
                Forgot your password?
              </Button>
            </div>
          </CardContent>
        </Card>

        <div className="mt-6 text-center">
          <Button variant="ghost" onClick={() => router.push('/')}>
            ← Back to Home
          </Button>
        </div>
      </div>
    </div>
  );
}

export default function LoginPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-2 text-gray-600">Loading...</p>
        </div>
      </div>
    }>
      <LoginForm />
    </Suspense>
  );
}