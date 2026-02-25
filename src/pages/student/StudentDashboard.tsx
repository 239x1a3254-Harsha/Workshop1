import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/context/AuthContext';
import type { Student } from '@/types';
import { StudentLayout } from '@/components/layouts/StudentLayout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { 
  BookOpen, 
  Trophy, 
  Flame, 
  Clock, 
  Target, 
  TrendingUp,
  Calendar,
  Zap,
  Award,
  ArrowRight
} from 'lucide-react';
import { 
  Radar, 
  RadarChart, 
  PolarGrid, 
  PolarAngleAxis, 
  PolarRadiusAxis, 
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip
} from 'recharts';
import { mockQuizAttempts, getCourseById } from '@/data/mockData';

const StudentDashboard: React.FC = () => {
  const { user } = useAuth();
  const student = user as Student;

  // Prepare radar chart data
  const radarData = student.progress.subjects.map(subject => ({
    subject: subject.subjectName,
    score: subject.score,
    fullMark: 100
  }));

  // Prepare activity data for the week
  const activityData = student.activityLog.slice(-7).map((log, idx) => ({
    day: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'][idx],
    minutes: log.minutesSpent
  }));

  // Get recent quiz attempts
  const recentQuizzes = mockQuizAttempts
    .filter(qa => qa.studentId === student.id)
    .slice(-3)
    .map(qa => ({
      ...qa,
      courseName: getCourseById('c1')?.title || 'Unknown Course'
    }));

  const quickActions = [
    { icon: BookOpen, label: 'Continue Learning', color: 'bg-blue-500', href: '/student/courses' },
    { icon: Target, label: 'Take a Quiz', color: 'bg-green-500', href: '/student/quiz' },
    { icon: Trophy, label: 'Career Path', color: 'bg-purple-500', href: '/student/career' },
    { icon: Zap, label: 'Community', color: 'bg-orange-500', href: '/student/community' },
  ];

  const navigate = useNavigate();

  return (
    <StudentLayout>
      <div className="p-6 space-y-6">
        {/* Welcome Header */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">
              Welcome back, {student.fullName.split(' ')[0]}!
            </h1>
            <p className="text-gray-500 mt-1">
              Here's your learning progress and upcoming activities
            </p>
          </div>
          <div className="flex items-center gap-3">
            <Badge variant="secondary" className="px-3 py-1">
              <Flame className="w-4 h-4 mr-1 text-orange-500" />
              {student.progress.streakDays} day streak
            </Badge>
            <Badge variant="secondary" className="px-3 py-1">
              <Trophy className="w-4 h-4 mr-1 text-yellow-500" />
              {student.achievements.length} achievements
            </Badge>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {quickActions.map((action, idx) => (
            <Card key={idx} className="hover:shadow-md transition-shadow cursor-pointer" 
                  onClick={() => navigate(action.href)}>
              <CardContent className="p-4 flex flex-col items-center text-center">
                <div className={`w-12 h-12 ${action.color} rounded-xl flex items-center justify-center mb-3`}>
                  <action.icon className="w-6 h-6 text-white" />
                </div>
                <span className="text-sm font-medium text-gray-700">{action.label}</span>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Stats Row */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-500">Overall Score</p>
                  <p className="text-2xl font-bold text-indigo-600">{student.progress.overallScore}%</p>
                </div>
                <div className="w-10 h-10 bg-indigo-100 rounded-lg flex items-center justify-center">
                  <TrendingUp className="w-5 h-5 text-indigo-600" />
                </div>
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-500">Quizzes Taken</p>
                  <p className="text-2xl font-bold text-green-600">{student.progress.quizzesTaken}</p>
                </div>
                <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                  <Target className="w-5 h-5 text-green-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-500">Study Time</p>
                  <p className="text-2xl font-bold text-blue-600">
                    {Math.floor(student.progress.totalTimeSpent / 60)}h
                  </p>
                </div>
                <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                  <Clock className="w-5 h-5 text-blue-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-500">Courses</p>
                  <p className="text-2xl font-bold text-purple-600">{student.enrolledCourses.length}</p>
                </div>
                <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
                  <BookOpen className="w-5 h-5 text-purple-600" />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Performance Radar Chart */}
          <Card className="lg:col-span-2">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Target className="w-5 h-5 text-indigo-600" />
                Subject Performance
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-80">
                <ResponsiveContainer width="100%" height="100%">
                  <RadarChart data={radarData}>
                    <PolarGrid />
                    <PolarAngleAxis dataKey="subject" />
                    <PolarRadiusAxis angle={30} domain={[0, 100]} />
                    <Radar
                      name="Score"
                      dataKey="score"
                      stroke="#6366f1"
                      fill="#6366f1"
                      fillOpacity={0.3}
                    />
                    <Tooltip />
                  </RadarChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>

          {/* Achievements */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Award className="w-5 h-5 text-yellow-500" />
                Recent Achievements
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {student.achievements.slice(-3).map((achievement) => (
                <div key={achievement.id} className="flex items-start gap-3 p-3 bg-gray-50 rounded-lg">
                  <div className="w-10 h-10 bg-yellow-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Trophy className="w-5 h-5 text-yellow-600" />
                  </div>
                  <div>
                    <p className="font-medium text-sm">{achievement.title}</p>
                    <p className="text-xs text-gray-500">{achievement.description}</p>
                  </div>
                </div>
              ))}
              {student.achievements.length === 0 && (
                <p className="text-gray-500 text-center py-4">No achievements yet. Keep learning!</p>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Activity Timeline & Recent Quizzes */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Weekly Activity */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Calendar className="w-5 h-5 text-green-600" />
                Weekly Activity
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
                      dataKey="minutes" 
                      stroke="#22c55e" 
                      strokeWidth={2}
                      dot={{ fill: '#22c55e' }}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>

          {/* Recent Quizzes */}
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle className="flex items-center gap-2">
                <Target className="w-5 h-5 text-purple-600" />
                Recent Quizzes
              </CardTitle>
              <Button variant="ghost" size="sm" onClick={() => navigate('/student/quiz')}>
                View All <ArrowRight className="w-4 h-4 ml-1" />
              </Button>
            </CardHeader>
            <CardContent className="space-y-3">
              {recentQuizzes.length > 0 ? (
                recentQuizzes.map((quiz) => (
                  <div key={quiz.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <div>
                      <p className="font-medium text-sm">{quiz.courseName}</p>
                      <p className="text-xs text-gray-500">
                        {new Date(quiz.submittedAt).toLocaleDateString()}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className={`font-bold ${quiz.percentage >= 75 ? 'text-green-600' : quiz.percentage >= 60 ? 'text-yellow-600' : 'text-red-600'}`}>
                        {quiz.percentage}%
                      </p>
                      <p className="text-xs text-gray-500">{quiz.score}/{quiz.totalMarks}</p>
                    </div>
                  </div>
                ))
              ) : (
                <p className="text-gray-500 text-center py-4">No quizzes taken yet.</p>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Subject Progress */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <BookOpen className="w-5 h-5 text-blue-600" />
              Subject Progress
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {student.progress.subjects.map((subject) => (
                <div key={subject.subjectId} className="p-4 border rounded-lg">
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-medium text-sm">{subject.subjectName}</span>
                    <span className={`text-sm font-bold ${
                      subject.score >= 75 ? 'text-green-600' : 
                      subject.score >= 60 ? 'text-yellow-600' : 'text-red-600'
                    }`}>
                      {subject.score}%
                    </span>
                  </div>
                  <Progress value={subject.score} className="h-2" />
                  <p className="text-xs text-gray-500 mt-2">
                    {subject.attempts} attempts • Last: {subject.lastQuizDate ? new Date(subject.lastQuizDate).toLocaleDateString() : 'Never'}
                  </p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </StudentLayout>
  );
};

export default StudentDashboard;
