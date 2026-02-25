import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/context/AuthContext';
import type { Teacher } from '@/types';
import { TeacherLayout } from '@/components/layouts/TeacherLayout';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

import { 
  Users, 
  TrendingUp, 
  AlertTriangle, 
  Award,
  ArrowRight,
  Clock,
  BookOpen,
  Activity
} from 'lucide-react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell
} from 'recharts';
import { getTeacherStudents } from '@/data/mockData';

const TeacherDashboard: React.FC = () => {
  const { user } = useAuth();
  const teacher = user as Teacher;
  const students = getTeacherStudents(teacher?.id || '');

  // Calculate statistics
  const totalStudents = students.length;
  const activeToday = students.filter(s => {
    const lastActive = new Date(s.progress.lastActive);
    const today = new Date();
    return lastActive.toDateString() === today.toDateString();
  }).length;
  
  const atRiskStudents = students.filter(s => s.progress.overallScore < 60);
  const averageScore = students.length > 0 
    ? Math.round(students.reduce((acc, s) => acc + s.progress.overallScore, 0) / students.length)
    : 0;

  // Performance distribution data
  const performanceData = [
    { name: '90%+', count: students.filter(s => s.progress.overallScore >= 90).length, color: '#22c55e' },
    { name: '75-90%', count: students.filter(s => s.progress.overallScore >= 75 && s.progress.overallScore < 90).length, color: '#3b82f6' },
    { name: '60-75%', count: students.filter(s => s.progress.overallScore >= 60 && s.progress.overallScore < 75).length, color: '#f59e0b' },
    { name: '<60%', count: students.filter(s => s.progress.overallScore < 60).length, color: '#ef4444' },
  ];

  // Subject performance data
  const subjectData = [
    { subject: 'Math', avg: 82 },
    { subject: 'Science', avg: 76 },
    { subject: 'English', avg: 85 },
    { subject: 'Social', avg: 79 },
  ];

  // Activity trend (mock data)
  const activityData = [
    { day: 'Mon', active: 32 },
    { day: 'Tue', active: 35 },
    { day: 'Wed', active: 28 },
    { day: 'Thu', active: 38 },
    { day: 'Fri', active: 34 },
    { day: 'Sat', active: 25 },
    { day: 'Sun', active: 20 },
  ];

  // Top performers
  const topPerformers = [...students]
    .sort((a, b) => b.progress.overallScore - a.progress.overallScore)
    .slice(0, 5);

  const navigate = useNavigate();

  return (
    <TeacherLayout>
      <div className="p-6 space-y-6">
        {/* Welcome Header */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">
              Welcome, {teacher?.fullName?.split(' ')[0]}!
            </h1>
            <p className="text-gray-500 mt-1">
              Here's an overview of your students' performance
            </p>
          </div>
          <div className="flex gap-3">
            <Button variant="outline" onClick={() => navigate('/teacher/students')}>
              View All Students
            </Button>
            <Button 
              className="bg-indigo-600 hover:bg-indigo-700"
              onClick={() => navigate('/teacher/add-student')}
            >
              + Add Student
            </Button>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-500">Total Students</p>
                  <p className="text-2xl font-bold text-indigo-600">{totalStudents}</p>
                </div>
                <div className="w-12 h-12 bg-indigo-100 rounded-lg flex items-center justify-center">
                  <Users className="w-6 h-6 text-indigo-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-500">Active Today</p>
                  <p className="text-2xl font-bold text-green-600">{activeToday}</p>
                </div>
                <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                  <Activity className="w-6 h-6 text-green-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-500">Class Average</p>
                  <p className="text-2xl font-bold text-blue-600">{averageScore}%</p>
                </div>
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                  <TrendingUp className="w-6 h-6 text-blue-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-500">At Risk</p>
                  <p className="text-2xl font-bold text-red-600">{atRiskStudents.length}</p>
                </div>
                <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center">
                  <AlertTriangle className="w-6 h-6 text-red-600" />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Charts Row */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Performance Distribution */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Performance Distribution</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={performanceData}
                      cx="50%"
                      cy="50%"
                      innerRadius={60}
                      outerRadius={80}
                      paddingAngle={5}
                      dataKey="count"
                    >
                      {performanceData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </div>
              <div className="flex flex-wrap justify-center gap-3 mt-4">
                {performanceData.map((item) => (
                  <div key={item.name} className="flex items-center gap-1">
                    <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }} />
                    <span className="text-xs text-gray-600">{item.name}: {item.count}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Subject Performance */}
          <Card className="lg:col-span-2">
            <CardHeader>
              <CardTitle className="text-lg">Subject-wise Performance</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={subjectData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="subject" />
                    <YAxis domain={[0, 100]} />
                    <Tooltip />
                    <Bar dataKey="avg" fill="#6366f1" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Activity Trend & Top Performers */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Weekly Activity */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2">
                <Clock className="w-5 h-5 text-green-600" />
                Weekly Activity Trend
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={activityData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="day" />
                    <YAxis />
                    <Tooltip />
                    <Line 
                      type="monotone" 
                      dataKey="active" 
                      stroke="#22c55e" 
                      strokeWidth={2}
                      dot={{ fill: '#22c55e' }}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>

          {/* Top Performers */}
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle className="text-lg flex items-center gap-2">
                <Award className="w-5 h-5 text-yellow-500" />
                Top Performers
              </CardTitle>
              <Button variant="ghost" size="sm" onClick={() => navigate('/teacher/students')}>
                View All <ArrowRight className="w-4 h-4 ml-1" />
              </Button>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {topPerformers.map((student, idx) => (
                  <div key={student.id} className="flex items-center gap-4 p-3 bg-gray-50 rounded-lg">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold ${
                      idx === 0 ? 'bg-yellow-100 text-yellow-700' :
                      idx === 1 ? 'bg-gray-200 text-gray-700' :
                      idx === 2 ? 'bg-orange-100 text-orange-700' :
                      'bg-gray-100 text-gray-600'
                    }`}>
                      {idx + 1}
                    </div>
                    <div className="flex-1">
                      <p className="font-medium">{student.fullName}</p>
                      <p className="text-xs text-gray-500">{student.rollNumber}</p>
                    </div>
                    <div className="text-right">
                      <p className="font-bold text-green-600">{student.progress.overallScore}%</p>
                      <p className="text-xs text-gray-500">{student.progress.quizzesTaken} quizzes</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* At Risk Students Alert */}
        {atRiskStudents.length > 0 && (
          <Card className="border-red-200 bg-red-50">
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2 text-red-700">
                <AlertTriangle className="w-5 h-5" />
                Students Needing Attention
              </CardTitle>
              <CardDescription className="text-red-600">
                These students have scores below 60% and may need additional support
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {atRiskStudents.map((student) => (
                  <div key={student.id} className="flex items-center gap-3 p-3 bg-white rounded-lg border border-red-200">
                    <div className="w-10 h-10 bg-red-100 rounded-full flex items-center justify-center">
                      <span className="font-bold text-red-600">{student.fullName.charAt(0)}</span>
                    </div>
                    <div className="flex-1">
                      <p className="font-medium text-sm">{student.fullName}</p>
                      <p className="text-xs text-gray-500">{student.rollNumber}</p>
                    </div>
                    <Badge variant="destructive">{student.progress.overallScore}%</Badge>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        )}

        {/* Quick Actions */}
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Quick Actions</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    <Button variant="outline" className="h-auto py-4 flex flex-col items-center gap-2"
                      onClick={() => navigate('/teacher/add-student')}>
                <Users className="w-6 h-6" />
                <span className="text-sm">Add Student</span>
              </Button>
                    <Button variant="outline" className="h-auto py-4 flex flex-col items-center gap-2"
                      onClick={() => navigate('/teacher/compare')}>
                <BookOpen className="w-6 h-6" />
                <span className="text-sm">Compare Students</span>
              </Button>
                    <Button variant="outline" className="h-auto py-4 flex flex-col items-center gap-2"
                      onClick={() => navigate('/teacher/analytics')}>
                <TrendingUp className="w-6 h-6" />
                <span className="text-sm">View Analytics</span>
              </Button>
              <Button variant="outline" className="h-auto py-4 flex flex-col items-center gap-2">
                <Clock className="w-6 h-6" />
                <span className="text-sm">Schedule Meeting</span>
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </TeacherLayout>
  );
};

export default TeacherDashboard;
