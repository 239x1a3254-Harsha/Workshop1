import React, { createContext, useContext, useState, useCallback } from 'react';
import type { User, UserRole, Student, Teacher } from '@/types';
import { mockStudents, mockTeachers, mockAdmin } from '@/data/mockData';

interface AuthContextType {
  user: User | Student | Teacher | null;
  isAuthenticated: boolean;
  login: (email: string, password: string, role: UserRole) => Promise<boolean>;
  logout: () => void;
  switchRole: (role: UserRole) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | Student | Teacher | null>(null);

  const login = useCallback(async (email: string, _password: string, role: UserRole): Promise<boolean> => {
    // Mock login - in production, this would validate against a backend
    if (role === 'student') {
      const student = mockStudents.find(s => s.email === email);
      if (student) {
        setUser({ ...student, lastLogin: new Date() });
        return true;
      }
    } else if (role === 'teacher') {
      const teacher = mockTeachers.find(t => t.email === email);
      if (teacher) {
        setUser({ ...teacher, lastLogin: new Date() });
        return true;
      }
    } else if (role === 'admin') {
      if (email === mockAdmin.email) {
        setUser({ ...mockAdmin, lastLogin: new Date() });
        return true;
      }
    }
    return false;
  }, []);

  const logout = useCallback(() => {
    setUser(null);
  }, []);

  const switchRole = useCallback((role: UserRole) => {
    if (role === 'student') {
      setUser(mockStudents[0]);
    } else if (role === 'teacher') {
      setUser(mockTeachers[0]);
    } else if (role === 'admin') {
      setUser(mockAdmin);
    }
  }, []);

  return (
    <AuthContext.Provider value={{ 
      user, 
      isAuthenticated: !!user, 
      login, 
      logout,
      switchRole 
    }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
