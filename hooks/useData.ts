'use client';

import { useState, useEffect } from 'react';
import { dataService } from '@/lib/data';
import { useAuth } from './useAuth';
import { 
  Student, Teacher, Class, AttendanceRecord, Fee, 
  DashboardStats, Notification, Client 
} from '@/lib/types';

export function useStudents() {
  const { user } = useAuth();
  const [students, setStudents] = useState<Student[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (user && user.clientId !== 'system') {
      loadStudents();
    }
  }, [user]);

  const loadStudents = async () => {
    if (!user || user.clientId === 'system') return;
    
    try {
      setLoading(true);
      const data = await dataService.getStudents(user.clientId);
      setStudents(data);
    } catch (err) {
      setError('Failed to load students');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const createStudent = async (studentData: Partial<Student>) => {
    if (!user || user.clientId === 'system') return null;
    
    try {
      const newStudent = await dataService.createStudent({
        ...studentData,
        clientId: user.clientId
      });
      setStudents(prev => [...prev, newStudent]);
      return newStudent;
    } catch (err) {
      setError('Failed to create student');
      console.error(err);
      return null;
    }
  };

  const updateStudent = async (studentId: string, updates: Partial<Student>) => {
    try {
      const updatedStudent = await dataService.updateStudent(studentId, updates);
      if (updatedStudent) {
        setStudents(prev => prev.map(s => s.id === studentId ? updatedStudent : s));
      }
      return updatedStudent;
    } catch (err) {
      setError('Failed to update student');
      console.error(err);
      return null;
    }
  };

  return {
    students,
    loading,
    error,
    createStudent,
    updateStudent,
    refetch: loadStudents
  };
}

export function useTeachers() {
  const { user } = useAuth();
  const [teachers, setTeachers] = useState<Teacher[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (user && user.clientId !== 'system') {
      loadTeachers();
    }
  }, [user]);

  const loadTeachers = async () => {
    if (!user || user.clientId === 'system') return;
    
    try {
      setLoading(true);
      const data = await dataService.getTeachers(user.clientId);
      setTeachers(data);
    } catch (err) {
      setError('Failed to load teachers');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return {
    teachers,
    loading,
    error,
    refetch: loadTeachers
  };
}

export function useClasses() {
  const { user } = useAuth();
  const [classes, setClasses] = useState<Class[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (user && user.clientId !== 'system') {
      loadClasses();
    }
  }, [user]);

  const loadClasses = async () => {
    if (!user || user.clientId === 'system') return;
    
    try {
      setLoading(true);
      const data = await dataService.getClasses(user.clientId);
      setClasses(data);
    } catch (err) {
      setError('Failed to load classes');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return {
    classes,
    loading,
    error,
    refetch: loadClasses
  };
}

export function useAttendance(date?: string, classId?: string) {
  const { user } = useAuth();
  const [attendance, setAttendance] = useState<AttendanceRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (user && user.clientId !== 'system') {
      loadAttendance();
    }
  }, [user, date, classId]);

  const loadAttendance = async () => {
    if (!user || user.clientId === 'system') return;
    
    try {
      setLoading(true);
      const data = await dataService.getAttendanceRecords(user.clientId, date, classId);
      setAttendance(data);
    } catch (err) {
      setError('Failed to load attendance');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const markAttendance = async (records: Partial<AttendanceRecord>[]) => {
    if (!user || user.clientId === 'system') return [];
    
    try {
      const recordsWithClient = records.map(record => ({
        ...record,
        clientId: user.clientId,
        markedBy: user.id
      }));
      
      const newRecords = await dataService.markAttendance(recordsWithClient);
      setAttendance(prev => [...prev, ...newRecords]);
      return newRecords;
    } catch (err) {
      setError('Failed to mark attendance');
      console.error(err);
      return [];
    }
  };

  return {
    attendance,
    loading,
    error,
    markAttendance,
    refetch: loadAttendance
  };
}

export function useDashboardStats() {
  const { user } = useAuth();
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (user && user.clientId !== 'system') {
      loadStats();
    }
  }, [user]);

  const loadStats = async () => {
    if (!user || user.clientId === 'system') return;
    
    try {
      setLoading(true);
      const data = await dataService.getDashboardStats(user.clientId);
      setStats(data);
    } catch (err) {
      setError('Failed to load dashboard stats');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return {
    stats,
    loading,
    error,
    refetch: loadStats
  };
}

export function useNotifications() {
  const { user } = useAuth();
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (user && user.clientId !== 'system') {
      loadNotifications();
    }
  }, [user]);

  const loadNotifications = async () => {
    if (!user || user.clientId === 'system') return;
    
    try {
      setLoading(true);
      const data = await dataService.getNotifications(user.clientId, user.id);
      setNotifications(data);
    } catch (err) {
      setError('Failed to load notifications');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return {
    notifications,
    loading,
    error,
    refetch: loadNotifications
  };
}

export function useClients() {
  const [clients, setClients] = useState<Client[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    loadClients();
  }, []);

  const loadClients = async () => {
    try {
      setLoading(true);
      const data = await dataService.getClients();
      setClients(data);
    } catch (err) {
      setError('Failed to load clients');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const createClient = async (clientData: Partial<Client>) => {
    try {
      const newClient = await dataService.createClient(clientData);
      setClients(prev => [...prev, newClient]);
      return newClient;
    } catch (err) {
      setError('Failed to create client');
      console.error(err);
      return null;
    }
  };

  return {
    clients,
    loading,
    error,
    createClient,
    refetch: loadClients
  };
}