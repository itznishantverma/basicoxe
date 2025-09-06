'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Building, Users, GraduationCap, BarChart3, Settings, Shield } from 'lucide-react';

export default function Home() {
  const router = useRouter();
  const [currentDomain, setCurrentDomain] = useState('');

  useEffect(() => {
    if (typeof window !== 'undefined') {
      setCurrentDomain(window.location.hostname);
    }
  }, []);

  const handleLogin = (role: string) => {
    router.push(`/auth/login?role=${role}`);
  };

  const features = [
    {
      icon: Users,
      title: 'Student Management',
      description: 'Complete student profiles, admissions, and class allocation system',
    },
    {
      icon: BarChart3,
      title: 'Attendance Tracking',
      description: 'Daily attendance management with detailed reports and analytics',
    },
    {
      icon: GraduationCap,
      title: 'Exams & Results',
      description: 'Comprehensive examination management and result generation',
    },
    {
      icon: Settings,
      title: 'Fee Management',
      description: 'Invoice generation, payment tracking, and automated reminders',
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      {/* Header */}
      <header className="border-b bg-white/80 backdrop-blur-sm">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <Building className="h-8 w-8 text-blue-600" />
              <span className="text-2xl font-bold text-gray-900">EduERP</span>
              {currentDomain && (
                <Badge variant="outline" className="ml-2">
                  {currentDomain}
                </Badge>
              )}
            </div>
            <div className="flex space-x-2">
              <Button variant="outline" onClick={() => handleLogin('student')}>
                Student Login
              </Button>
              <Button variant="outline" onClick={() => handleLogin('staff')}>
                Staff Login
              </Button>
              <Button onClick={() => handleLogin('admin')}>
                Admin Login
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
            Complete ERP Solution
            <span className="text-blue-600 block">for Educational Institutions</span>
          </h1>
          <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
            Streamline your institution's operations with our comprehensive ERP system. 
            Manage students, staff, attendance, fees, and more in one integrated platform.
          </p>
          <div className="flex justify-center space-x-4">
            <Button size="lg" onClick={() => handleLogin('admin')}>
              Get Started
            </Button>
            <Button size="lg" variant="outline">
              View Demo
            </Button>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Everything You Need to Manage Your Institution
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Our modular ERP system provides all the tools you need to efficiently manage every aspect of your educational institution.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow duration-200">
                <CardHeader>
                  <feature.icon className="h-10 w-10 text-blue-600 mb-2" />
                  <CardTitle className="text-lg">{feature.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription>{feature.description}</CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-blue-600 text-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div>
              <div className="text-4xl font-bold mb-2">500+</div>
              <div className="text-blue-100">Institutions Served</div>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">100K+</div>
              <div className="text-blue-100">Students Managed</div>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">99.9%</div>
              <div className="text-blue-100">Uptime Guarantee</div>
            </div>
          </div>
        </div>
      </section>

      {/* Super Admin Access */}
      {(currentDomain.includes('localhost') || currentDomain.includes('eduorp-admin')) && (
        <section className="py-8 bg-yellow-50 border-t border-yellow-200">
          <div className="container mx-auto px-4 text-center">
            <div className="flex items-center justify-center space-x-2 mb-4">
              <Shield className="h-5 w-5 text-yellow-600" />
              <span className="text-yellow-800 font-semibold">Super Admin Access</span>
            </div>
            <Button 
              variant="outline" 
              className="border-yellow-300 text-yellow-700 hover:bg-yellow-100"
              onClick={() => router.push('/super-admin')}
            >
              Access Super Admin Panel
            </Button>
          </div>
        </section>
      )}

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-8">
        <div className="container mx-auto px-4 text-center">
          <div className="flex items-center justify-center space-x-2 mb-4">
            <Building className="h-6 w-6" />
            <span className="text-xl font-bold">EduERP</span>
          </div>
          <p className="text-gray-400">
            © 2025 EduERP. All rights reserved. Empowering educational institutions worldwide.
          </p>
        </div>
      </footer>
    </div>
  );
}