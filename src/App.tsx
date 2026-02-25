import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from '@/context/AuthContext';
import { ThemeProvider } from '@/context/ThemeContext';
import { Toaster } from '@/components/ui/sonner';

// Pages
import LoginPage from '@/pages/LoginPage';
import StudentDashboard from '@/pages/student/StudentDashboard';
import StudentCourses from '@/pages/student/StudentCourses';
import StudentQuiz from '@/pages/student/StudentQuiz';
import StudentCareer from '@/pages/student/StudentCareer';
import StudentCommunity from '@/pages/student/StudentCommunity';
import StudentProfile from '@/pages/student/StudentProfile';
import StudentResume from '@/pages/student/StudentResume';
import StudentVirtualLabs from '@/pages/student/StudentVirtualLabs';
import StudentCalendar from '@/pages/student/StudentCalendar';
import StudentStudyGroups from '@/pages/student/StudentStudyGroups';
import StudentLeaderboard from '@/pages/student/StudentLeaderboard';
import TeacherDashboard from '@/pages/teacher/TeacherDashboard';
import TeacherStudents from '@/pages/teacher/TeacherStudents';
import TeacherAddStudent from '@/pages/teacher/TeacherAddStudent';
import TeacherStudentReport from '@/pages/teacher/TeacherStudentReport';
import TeacherCompare from '@/pages/teacher/TeacherCompare';
import TeacherAnalytics from '@/pages/teacher/TeacherAnalytics';
import AdminDashboard from '@/pages/admin/AdminDashboard';
import AdminContent from '@/pages/admin/AdminContent';
import AdminUsers from '@/pages/admin/AdminUsers';
import AdminTeachers from '@/pages/admin/AdminTeachers';

// Protected Route Component
const ProtectedRoute: React.FC<{ 
  children: React.ReactNode; 
  allowedRoles?: string[];
}> = ({ children, allowedRoles }) => {
  const { user, isAuthenticated } = useAuth();

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  if (allowedRoles && user && !allowedRoles.includes(user.role)) {
    return <Navigate to="/" replace />;
  }

  return <>{children}</>;
};

// Role-based redirect
const RoleBasedRedirect: React.FC = () => {
  const { user } = useAuth();

  if (!user) return <Navigate to="/login" replace />;

  switch (user.role) {
    case 'student':
      return <Navigate to="/student/dashboard" replace />;
    case 'teacher':
      return <Navigate to="/teacher/dashboard" replace />;
    case 'admin':
      return <Navigate to="/admin/dashboard" replace />;
    default:
      return <Navigate to="/login" replace />;
  }
};

const AppRoutes: React.FC = () => {
  return (
    <Routes>
      {/* Public Routes */}
      <Route path="/login" element={<LoginPage />} />
      
      {/* Root redirect based on role */}
      <Route path="/" element={<RoleBasedRedirect />} />

      {/* Student Routes */}
      <Route path="/student/dashboard" element={
        <ProtectedRoute allowedRoles={['student']}>
          <StudentDashboard />
        </ProtectedRoute>
      } />
      <Route path="/student/courses" element={
        <ProtectedRoute allowedRoles={['student']}>
          <StudentCourses />
        </ProtectedRoute>
      } />
      <Route path="/student/quiz" element={
        <ProtectedRoute allowedRoles={['student']}>
          <StudentQuiz />
        </ProtectedRoute>
      } />
      <Route path="/student/career" element={
        <ProtectedRoute allowedRoles={['student']}>
          <StudentCareer />
        </ProtectedRoute>
      } />
      <Route path="/student/community" element={
        <ProtectedRoute allowedRoles={['student']}>
          <StudentCommunity />
        </ProtectedRoute>
      } />
      <Route path="/student/profile" element={
        <ProtectedRoute allowedRoles={['student']}>
          <StudentProfile />
        </ProtectedRoute>
      } />
      <Route path="/student/resume" element={
        <ProtectedRoute allowedRoles={['student']}>
          <StudentResume />
        </ProtectedRoute>
      } />
      <Route path="/student/virtual-labs" element={
        <ProtectedRoute allowedRoles={['student']}>
          <StudentVirtualLabs />
        </ProtectedRoute>
      } />
      <Route path="/student/calendar" element={
        <ProtectedRoute allowedRoles={['student']}>
          <StudentCalendar />
        </ProtectedRoute>
      } />
      <Route path="/student/study-groups" element={
        <ProtectedRoute allowedRoles={['student']}>
          <StudentStudyGroups />
        </ProtectedRoute>
      } />
      <Route path="/student/leaderboard" element={
        <ProtectedRoute allowedRoles={['student']}>
          <StudentLeaderboard />
        </ProtectedRoute>
      } />

      {/* Teacher Routes */}
      <Route path="/teacher/dashboard" element={
        <ProtectedRoute allowedRoles={['teacher']}>
          <TeacherDashboard />
        </ProtectedRoute>
      } />
      <Route path="/teacher/students" element={
        <ProtectedRoute allowedRoles={['teacher']}>
          <TeacherStudents />
        </ProtectedRoute>
      } />
      <Route path="/teacher/add-student" element={
        <ProtectedRoute allowedRoles={['teacher']}>
          <TeacherAddStudent />
        </ProtectedRoute>
      } />
      <Route path="/teacher/student-report/:studentId" element={
        <ProtectedRoute allowedRoles={['teacher']}>
          <TeacherStudentReport />
        </ProtectedRoute>
      } />
      <Route path="/teacher/compare" element={
        <ProtectedRoute allowedRoles={['teacher']}>
          <TeacherCompare />
        </ProtectedRoute>
      } />
      <Route path="/teacher/analytics" element={
        <ProtectedRoute allowedRoles={['teacher']}>
          <TeacherAnalytics />
        </ProtectedRoute>
      } />

      {/* Admin Routes */}
      <Route path="/admin/dashboard" element={
        <ProtectedRoute allowedRoles={['admin']}>
          <AdminDashboard />
        </ProtectedRoute>
      } />
      <Route path="/admin/content" element={
        <ProtectedRoute allowedRoles={['admin']}>
          <AdminContent />
        </ProtectedRoute>
      } />
      <Route path="/admin/users" element={
        <ProtectedRoute allowedRoles={['admin']}>
          <AdminUsers />
        </ProtectedRoute>
      } />
      <Route path="/admin/teachers" element={
        <ProtectedRoute allowedRoles={['admin']}>
          <AdminTeachers />
        </ProtectedRoute>
      } />

      {/* Catch all */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
};

const App: React.FC = () => {
  return (
    <ThemeProvider>
      <AuthProvider>
        <Router>
          <AppRoutes />
          <Toaster position="top-right" richColors />
        </Router>
      </AuthProvider>
    </ThemeProvider>
  );
};

export default App;
