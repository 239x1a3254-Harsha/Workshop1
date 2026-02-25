import React from 'react';
import { useParams,useNavigate } from 'react-router-dom';
import { TeacherLayout } from '@/components/layouts/TeacherLayout';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  ArrowLeft, 
  Mail, 
  Calendar, 
  TrendingUp, 
  Award,
  Clock,
  BookOpen,
  Target,
  Download,
  MessageSquare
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
  Tooltip,
  BarChart,
  Bar
} from 'recharts';
import { getStudentById, mockQuizAttempts } from '@/data/mockData';
import { toast } from 'sonner';

const TeacherStudentReport: React.FC = () => {
  const { studentId } = useParams<{ studentId: string }>();
  const student = getStudentById(studentId || '');

  if (!student) {
    return (
      <TeacherLayout>
        <div className="p-6">
          <Card className="p-12 text-center">
            <h2 className="text-xl font-bold text-gray-900 mb-2">Student Not Found</h2>
            <p className="text-gray-500 mb-4">The student you're looking for doesn't exist.</p>
            <Button onClick={() => navigate('/teacher/students')}>
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Students
            </Button>
          </Card>
        </div>
      </TeacherLayout>
    );
  }

  // Prepare radar chart data
  const radarData = student.progress.subjects.map(subject => ({
    subject: subject.subjectName,
    score: subject.score,
    fullMark: 100
  }));

  // Prepare activity data
  const activityData = student.activityLog.slice(-7).map((log, idx) => ({
    day: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'][idx],
    minutes: log.minutesSpent
  }));

  // Quiz history data
  const quizAttempts = mockQuizAttempts.filter(qa => qa.studentId === student.id);

  // Topic performance data
  const topicData = student.progress.subjects.flatMap(subject => 
    subject.topics.map(topic => ({
      name: topic.topicName,
      mastery: topic.mastery,
      subject: subject.subjectName
    }))
  );

  const handleExportPDF = () => {
    toast.success('Report exported as PDF');
  };

  const handleSendMessage = () => {
    toast.success(`Message composer opened for ${student.fullName}`);
  };

  const handleScheduleMeeting = () => {
    toast.success(`Meeting scheduler opened for ${student.fullName}`);
  };

  const getPerformanceColor = (score: number) => {
    if (score >= 75) return 'text-green-600';
    if (score >= 60) return 'text-yellow-600';
    return 'text-red-600';
  };

  const getPerformanceBg = (score: number) => {
    if (score >= 75) return 'bg-green-100';
    if (score >= 60) return 'bg-yellow-100';
    return 'bg-red-100';
  };

  return (
    <TeacherLayout>
      <div className="p-6 space-y-6">
        {/* Back Button & Actions */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div className="flex items-center gap-4">
            <Button variant="outline" onClick={() => navigate('/teacher/students')}>
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back
            </Button>
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Student Report</h1>
              <p className="text-gray-500">Detailed performance analytics</p>
            </div>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" onClick={handleSendMessage}>
              <MessageSquare className="w-4 h-4 mr-2" />
              Message
            </Button>
            <Button variant="outline" onClick={handleScheduleMeeting}>
              <Calendar className="w-4 h-4 mr-2" />
              Schedule
            </Button>
            <Button className="bg-indigo-600 hover:bg-indigo-700" onClick={handleExportPDF}>
              <Download className="w-4 h-4 mr-2" />
              Export PDF
            </Button>
          </div>
        </div>

        {/* Student Info Header */}
        <Card>
          <CardContent className="p-6">
            <div className="flex flex-col md:flex-row items-start md:items-center gap-6">
              <div className="w-20 h-20 bg-indigo-100 rounded-2xl flex items-center justify-center">
                <span className="text-3xl font-bold text-indigo-600">{student.fullName.charAt(0)}</span>
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-2">
                  <h2 className="text-2xl font-bold">{student.fullName}</h2>
                  <Badge className={getPerformanceBg(student.progress.overallScore)}>
                    {student.progress.overallScore >= 75 ? 'Top Performer' : 
                     student.progress.overallScore >= 60 ? 'Average' : 'Needs Attention'}
                  </Badge>
                </div>
                <div className="flex flex-wrap gap-4 text-sm text-gray-500">
                  <span className="flex items-center gap-1">
                    <BookOpen className="w-4 h-4" />
                    {student.classLevel}
                  </span>
                  {student.stream && <span>{student.stream}</span>}
                  {student.branch && <span>{student.branch}</span>}
                  <span className="flex items-center gap-1">
                    <Target className="w-4 h-4" />
                    Roll: {student.rollNumber}
                  </span>
                  <span className="flex items-center gap-1">
                    <Mail className="w-4 h-4" />
                    {student.email}
                  </span>
                </div>
              </div>
              <div className="text-right">
                <p className={`text-4xl font-bold ${getPerformanceColor(student.progress.overallScore)}`}>
                  {student.progress.overallScore}%
                </p>
                <p className="text-sm text-gray-500">Overall Score</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Quick Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                  <Target className="w-5 h-5 text-blue-600" />
                </div>
                <div>
                  <p className="text-2xl font-bold">{student.progress.quizzesTaken}</p>
                  <p className="text-sm text-gray-500">Quizzes</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                  <Clock className="w-5 h-5 text-green-600" />
                </div>
                <div>
                  <p className="text-2xl font-bold">{Math.floor(student.progress.totalTimeSpent / 60)}h</p>
                  <p className="text-sm text-gray-500">Study Time</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
                  <Award className="w-5 h-5 text-purple-600" />
                </div>
                <div>
                  <p className="text-2xl font-bold">{student.achievements.length}</p>
                  <p className="text-sm text-gray-500">Achievements</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-orange-100 rounded-lg flex items-center justify-center">
                  <TrendingUp className="w-5 h-5 text-orange-600" />
                </div>
                <div>
                  <p className="text-2xl font-bold">{student.progress.streakDays}</p>
                  <p className="text-sm text-gray-500">Day Streak</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <Tabs defaultValue="overview" className="w-full">
          <TabsList className="mb-6">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="subjects">Subjects</TabsTrigger>
            <TabsTrigger value="topics">Topics</TabsTrigger>
            <TabsTrigger value="quizzes">Quiz History</TabsTrigger>
            <TabsTrigger value="activity">Activity</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Performance Radar */}
              <Card>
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
                    Achievements
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {student.achievements.map((achievement) => (
                      <div key={achievement.id} className="flex items-start gap-3 p-3 bg-gray-50 rounded-lg">
                        <div className="w-10 h-10 bg-yellow-100 rounded-lg flex items-center justify-center flex-shrink-0">
                          <Award className="w-5 h-5 text-yellow-600" />
                        </div>
                        <div>
                          <p className="font-medium">{achievement.title}</p>
                          <p className="text-sm text-gray-500">{achievement.description}</p>
                          <p className="text-xs text-gray-400 mt-1">
                            Earned: {new Date(achievement.earnedAt).toLocaleDateString()}
                          </p>
                        </div>
                      </div>
                    ))}
                    {student.achievements.length === 0 && (
                      <p className="text-gray-500 text-center py-8">No achievements yet</p>
                    )}
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="subjects" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {student.progress.subjects.map((subject) => (
                <Card key={subject.subjectId}>
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <CardTitle>{subject.subjectName}</CardTitle>
                      <Badge className={getPerformanceBg(subject.score)}>
                        {subject.score}%
                      </Badge>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <Progress value={subject.score} className="h-3" />
                    <div className="grid grid-cols-3 gap-4 text-center">
                      <div className="p-3 bg-gray-50 rounded-lg">
                        <p className="text-xl font-bold">{subject.attempts}</p>
                        <p className="text-xs text-gray-500">Attempts</p>
                      </div>
                      <div className="p-3 bg-gray-50 rounded-lg">
                        <p className="text-xl font-bold">{subject.topics.length}</p>
                        <p className="text-xs text-gray-500">Topics</p>
                      </div>
                      <div className="p-3 bg-gray-50 rounded-lg">
                        <p className="text-xl font-bold">
                          {subject.lastQuizDate ? new Date(subject.lastQuizDate).toLocaleDateString() : 'Never'}
                        </p>
                        <p className="text-xs text-gray-500">Last Quiz</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="topics" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Topic-wise Mastery</CardTitle>
                <CardDescription>Detailed breakdown of topic-level performance</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="h-80">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={topicData} layout="vertical">
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis type="number" domain={[0, 100]} />
                      <YAxis dataKey="name" type="category" width={150} />
                      <Tooltip />
                      <Bar dataKey="mastery" fill="#6366f1" radius={[0, 4, 4, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="quizzes" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Quiz History</CardTitle>
              </CardHeader>
              <CardContent>
                {quizAttempts.length > 0 ? (
                  <div className="space-y-3">
                    {quizAttempts.map((attempt) => (
                      <div key={attempt.id} className="flex items-center justify-between p-4 border rounded-lg">
                        <div>
                          <p className="font-medium">Quiz #{attempt.quizId}</p>
                          <p className="text-sm text-gray-500">
                            {new Date(attempt.submittedAt).toLocaleDateString()}
                          </p>
                        </div>
                        <div className="flex items-center gap-6">
                          <div className="text-right">
                            <p className={`font-bold ${getPerformanceColor(attempt.percentage)}`}>
                              {attempt.percentage}%
                            </p>
                            <p className="text-sm text-gray-500">
                              {attempt.score}/{attempt.totalMarks} marks
                            </p>
                          </div>
                          <div className="text-right">
                            <p className="font-medium">{Math.floor(attempt.timeTaken / 60)}m {attempt.timeTaken % 60}s</p>
                            <p className="text-sm text-gray-500">Time taken</p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-gray-500 text-center py-8">No quiz attempts yet</p>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="activity" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Weekly Activity</CardTitle>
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

              <Card>
                <CardHeader>
                  <CardTitle>Activity Log</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3 max-h-64 overflow-y-auto">
                    {student.activityLog.slice(-10).reverse().map((activity, idx) => (
                      <div key={idx} className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                        <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${
                          activity.minutesSpent > 0 ? 'bg-green-100' : 'bg-gray-100'
                        }`}>
                          <Clock className={`w-4 h-4 ${activity.minutesSpent > 0 ? 'text-green-600' : 'text-gray-400'}`} />
                        </div>
                        <div className="flex-1">
                          <p className="font-medium text-sm">{activity.activity}</p>
                          <p className="text-xs text-gray-500">
                            {new Date(activity.date).toLocaleDateString()}
                          </p>
                        </div>
                        {activity.minutesSpent > 0 && (
                          <Badge variant="secondary">{activity.minutesSpent} min</Badge>
                        )}
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </TeacherLayout>
  );
};

export default function TeacherStudentReport() {
  const navigate = useNavigate() // <-- add this inside the component

  // Example usage:
  // navigate('/some-path')
  return (
    <div>
      {/* component JSX */}
      <button onClick={() => navigate('/teacher/dashboard')}>Back</button>
    </div>
  )
}
