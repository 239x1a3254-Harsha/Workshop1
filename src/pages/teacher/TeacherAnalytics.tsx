import React from 'react';
import { useAuth } from '@/context/AuthContext';
import type { Teacher } from '@/types';
import { TeacherLayout } from '@/components/layouts/TeacherLayout';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

import { Progress } from '@/components/ui/progress';
import { 
  BarChart3, 
  TrendingUp, 
  Users, 
  AlertTriangle, 
  Award,
  BookOpen,
  Download,
  Calendar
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
  Cell,
  Legend
} from 'recharts';
import { getTeacherStudents, mockClassAnalytics } from '@/data/mockData';
import { toast } from 'sonner';

const TeacherAnalytics: React.FC = () => {
  const { user } = useAuth();
  const teacher = user as Teacher;
  const students = getTeacherStudents(teacher?.id || '');

  // Calculate analytics
  const totalStudents = students.length;
  const averageScore = students.length > 0 
    ? Math.round(students.reduce((acc, s) => acc + s.progress.overallScore, 0) / students.length)
    : 0;
  const atRiskCount = students.filter(s => s.progress.overallScore < 60).length;
  const topPerformers = students.filter(s => s.progress.overallScore >= 90).length;

  // Performance distribution
  const performanceData = [
    { name: '90%+ (Excellent)', value: students.filter(s => s.progress.overallScore >= 90).length, color: '#22c55e' },
    { name: '75-90% (Good)', value: students.filter(s => s.progress.overallScore >= 75 && s.progress.overallScore < 90).length, color: '#3b82f6' },
    { name: '60-75% (Average)', value: students.filter(s => s.progress.overallScore >= 60 && s.progress.overallScore < 75).length, color: '#f59e0b' },
    { name: '<60% (At Risk)', value: students.filter(s => s.progress.overallScore < 60).length, color: '#ef4444' },
  ];

  // Subject performance (aggregated)
  const subjectPerformance = [
    { subject: 'Mathematics', avg: 82, max: 96, min: 42 },
    { subject: 'Science', avg: 76, max: 95, min: 48 },
    { subject: 'English', avg: 85, max: 92, min: 55 },
    { subject: 'Social Studies', avg: 79, max: 91, min: 58 },
  ];

  // Weekly activity trend
  const weeklyActivity = [
    { day: 'Mon', active: 32, quizzes: 45 },
    { day: 'Tue', active: 35, quizzes: 52 },
    { day: 'Wed', active: 28, quizzes: 38 },
    { day: 'Thu', active: 38, quizzes: 61 },
    { day: 'Fri', active: 34, quizzes: 48 },
    { day: 'Sat', active: 25, quizzes: 32 },
    { day: 'Sun', active: 20, quizzes: 25 },
  ];

  // Top students
  const topStudents = [...students]
    .sort((a, b) => b.progress.overallScore - a.progress.overallScore)
    .slice(0, 5);

  // At risk students
  const atRiskStudents = students
    .filter(s => s.progress.overallScore < 60)
    .sort((a, b) => a.progress.overallScore - b.progress.overallScore);

  const handleExportReport = () => {
    toast.success('Class analytics report exported to PDF');
  };

  return (
    <TeacherLayout>
      <div className="p-6 space-y-6">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Class Analytics</h1>
            <p className="text-gray-500 mt-1">
              Comprehensive insights into your class performance
            </p>
          </div>
          <Button variant="outline" onClick={handleExportReport}>
            <Download className="w-4 h-4 mr-2" />
            Export Report
          </Button>
        </div>

        {/* Key Metrics */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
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
                  <p className="text-sm text-gray-500">Top Performers</p>
                  <p className="text-2xl font-bold text-green-600">{topPerformers}</p>
                </div>
                <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                  <Award className="w-6 h-6 text-green-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-500">At Risk</p>
                  <p className="text-2xl font-bold text-red-600">{atRiskCount}</p>
                </div>
                <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center">
                  <AlertTriangle className="w-6 h-6 text-red-600" />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Charts Row */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Performance Distribution */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <BarChart3 className="w-5 h-5 text-indigo-600" />
                Performance Distribution
              </CardTitle>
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
                      outerRadius={100}
                      paddingAngle={5}
                      dataKey="value"
                      label={({ value }) => `${value}`}
                    >
                      {performanceData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip />
                    <Legend />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>

          {/* Subject Performance */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <BookOpen className="w-5 h-5 text-blue-600" />
                Subject-wise Performance
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={subjectPerformance}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="subject" />
                    <YAxis domain={[0, 100]} />
                    <Tooltip />
                    <Legend />
                    <Bar dataKey="avg" name="Average" fill="#6366f1" />
                    <Bar dataKey="max" name="Highest" fill="#22c55e" />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Weekly Activity */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Calendar className="w-5 h-5 text-green-600" />
              Weekly Activity Trend
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={weeklyActivity}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="day" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Line 
                    type="monotone" 
                    dataKey="active" 
                    name="Active Students" 
                    stroke="#22c55e" 
                    strokeWidth={2}
                  />
                  <Line 
                    type="monotone" 
                    dataKey="quizzes" 
                    name="Quiz Attempts" 
                    stroke="#6366f1" 
                    strokeWidth={2}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        {/* Top Performers & At Risk */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Top Performers */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Award className="w-5 h-5 text-yellow-500" />
                Top 5 Performers
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {topStudents.map((student, idx) => (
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

          {/* At Risk Students */}
          <Card className={atRiskStudents.length > 0 ? 'border-red-200' : ''}>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <AlertTriangle className="w-5 h-5 text-red-500" />
                Students Needing Attention
              </CardTitle>
            </CardHeader>
            <CardContent>
              {atRiskStudents.length > 0 ? (
                <div className="space-y-3">
                  {atRiskStudents.map((student) => (
                    <div key={student.id} className="flex items-center gap-4 p-3 bg-red-50 rounded-lg border border-red-100">
                      <div className="w-10 h-10 bg-red-100 rounded-full flex items-center justify-center">
                        <span className="font-bold text-red-600">{student.fullName.charAt(0)}</span>
                      </div>
                      <div className="flex-1">
                        <p className="font-medium">{student.fullName}</p>
                        <p className="text-xs text-gray-500">{student.rollNumber}</p>
                      </div>
                      <div className="text-right">
                        <p className="font-bold text-red-600">{student.progress.overallScore}%</p>
                        <p className="text-xs text-gray-500">Last active: {new Date(student.progress.lastActive).toLocaleDateString()}</p>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-8">
                  <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Award className="w-8 h-8 text-green-600" />
                  </div>
                  <p className="text-gray-500">Great! No students are currently at risk.</p>
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Difficult Topics */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <BookOpen className="w-5 h-5 text-orange-500" />
              Most Difficult Topics (Class-wide)
            </CardTitle>
            <CardDescription>
              Topics where students are struggling the most
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {mockClassAnalytics.difficultTopics.map((topic) => (
                <div key={topic.topicId} className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="font-medium">{topic.topicName}</span>
                    <span className="text-sm text-gray-500">{topic.attempts} attempts</span>
                  </div>
                  <div className="flex items-center gap-4">
                    <Progress value={topic.averageScore} className="flex-1" />
                    <span className={`font-bold w-12 text-right ${
                      topic.averageScore >= 75 ? 'text-green-600' :
                      topic.averageScore >= 60 ? 'text-yellow-600' : 'text-red-600'
                    }`}>
                      {topic.averageScore}%
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </TeacherLayout>
  );
};

export default TeacherAnalytics;
