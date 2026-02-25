import React, { useState } from 'react';
import { useAuth } from '@/context/AuthContext';
import type { Teacher } from '@/types';
import { TeacherLayout } from '@/components/layouts/TeacherLayout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { 
  GitCompare, 
  TrendingUp, 
  BarChart3,
  Download
} from 'lucide-react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
  Legend
} from 'recharts';
import { getTeacherStudents } from '@/data/mockData';
import { toast } from 'sonner';

const TeacherCompare: React.FC = () => {
  const { user } = useAuth();
  const teacher = user as Teacher;
  const students = getTeacherStudents(teacher?.id || '');
  
  const [student1Id, setStudent1Id] = useState<string>('');
  const [student2Id, setStudent2Id] = useState<string>('');

  const student1 = students.find(s => s.id === student1Id);
  const student2 = students.find(s => s.id === student2Id);

  const handleExport = () => {
    toast.success('Comparison report exported to PDF');
  };

  // Prepare comparison data
  const getComparisonData = () => {
    if (!student1 || !student2) return [];
    
    const allSubjects = [...new Set([
      ...student1.progress.subjects.map(s => s.subjectName),
      ...student2.progress.subjects.map(s => s.subjectName)
    ])];

    return allSubjects.map(subject => {
      const s1Subject = student1.progress.subjects.find(s => s.subjectName === subject);
      const s2Subject = student2.progress.subjects.find(s => s.subjectName === subject);
      
      return {
        subject,
        [student1.fullName]: s1Subject?.score || 0,
        [student2.fullName]: s2Subject?.score || 0,
      };
    });
  };

  // Prepare radar data
  const getRadarData = () => {
    if (!student1 || !student2) return [];
    
    const allSubjects = [...new Set([
      ...student1.progress.subjects.map(s => s.subjectName),
      ...student2.progress.subjects.map(s => s.subjectName)
    ])];

    return allSubjects.map(subject => {
      const s1Subject = student1.progress.subjects.find(s => s.subjectName === subject);
      const s2Subject = student2.progress.subjects.find(s => s.subjectName === subject);
      
      return {
        subject,
        [student1.fullName.split(' ')[0]]: s1Subject?.score || 0,
        [student2.fullName.split(' ')[0]]: s2Subject?.score || 0,
      };
    });
  };

  const comparisonData = getComparisonData();
  const radarData = getRadarData();

  const getPerformanceColor = (score: number) => {
    if (score >= 75) return 'text-green-600';
    if (score >= 60) return 'text-yellow-600';
    return 'text-red-600';
  };

  return (
    <TeacherLayout>
      <div className="p-6 space-y-6">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Compare Students</h1>
            <p className="text-gray-500 mt-1">
              Side-by-side comparison of student performance
            </p>
          </div>
          {student1 && student2 && (
            <Button variant="outline" onClick={handleExport}>
              <Download className="w-4 h-4 mr-2" />
              Export Comparison
            </Button>
          )}
        </div>

        {/* Student Selectors */}
        <Card>
          <CardContent className="p-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-sm font-medium">Select Student 1</label>
                <Select value={student1Id} onValueChange={setStudent1Id}>
                  <SelectTrigger>
                    <SelectValue placeholder="Choose a student" />
                  </SelectTrigger>
                  <SelectContent>
                    {students.map(student => (
                      <SelectItem 
                        key={student.id} 
                        value={student.id}
                        disabled={student.id === student2Id}
                      >
                        {student.fullName} ({student.rollNumber})
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium">Select Student 2</label>
                <Select value={student2Id} onValueChange={setStudent2Id}>
                  <SelectTrigger>
                    <SelectValue placeholder="Choose a student" />
                  </SelectTrigger>
                  <SelectContent>
                    {students.map(student => (
                      <SelectItem 
                        key={student.id} 
                        value={student.id}
                        disabled={student.id === student1Id}
                      >
                        {student.fullName} ({student.rollNumber})
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
          </CardContent>
        </Card>

        {student1 && student2 && (
          <>
            {/* Comparison Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Student 1 Card */}
              <Card className="border-2 border-indigo-200">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle>{student1.fullName}</CardTitle>
                    <Badge className="bg-indigo-100 text-indigo-700">Student 1</Badge>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="text-center p-4 bg-indigo-50 rounded-lg">
                    <p className={`text-4xl font-bold ${getPerformanceColor(student1.progress.overallScore)}`}>
                      {student1.progress.overallScore}%
                    </p>
                    <p className="text-sm text-gray-500">Overall Score</p>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="p-3 bg-gray-50 rounded-lg text-center">
                      <p className="text-xl font-bold">{student1.progress.quizzesTaken}</p>
                      <p className="text-xs text-gray-500">Quizzes</p>
                    </div>
                    <div className="p-3 bg-gray-50 rounded-lg text-center">
                      <p className="text-xl font-bold">{Math.floor(student1.progress.totalTimeSpent / 60)}h</p>
                      <p className="text-xs text-gray-500">Study Time</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Student 2 Card */}
              <Card className="border-2 border-purple-200">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle>{student2.fullName}</CardTitle>
                    <Badge className="bg-purple-100 text-purple-700">Student 2</Badge>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="text-center p-4 bg-purple-50 rounded-lg">
                    <p className={`text-4xl font-bold ${getPerformanceColor(student2.progress.overallScore)}`}>
                      {student2.progress.overallScore}%
                    </p>
                    <p className="text-sm text-gray-500">Overall Score</p>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="p-3 bg-gray-50 rounded-lg text-center">
                      <p className="text-xl font-bold">{student2.progress.quizzesTaken}</p>
                      <p className="text-xs text-gray-500">Quizzes</p>
                    </div>
                    <div className="p-3 bg-gray-50 rounded-lg text-center">
                      <p className="text-xl font-bold">{Math.floor(student2.progress.totalTimeSpent / 60)}h</p>
                      <p className="text-xs text-gray-500">Study Time</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Detailed Comparison Table */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <BarChart3 className="w-5 h-5 text-indigo-600" />
                  Detailed Comparison
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b">
                        <th className="text-left py-3 px-4">Metric</th>
                        <th className="text-center py-3 px-4 text-indigo-600">{student1.fullName}</th>
                        <th className="text-center py-3 px-4 text-purple-600">{student2.fullName}</th>
                        <th className="text-center py-3 px-4">Difference</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr className="border-b">
                        <td className="py-3 px-4 font-medium">Overall Score</td>
                        <td className="text-center py-3 px-4">
                          <span className={getPerformanceColor(student1.progress.overallScore)}>
                            {student1.progress.overallScore}%
                          </span>
                        </td>
                        <td className="text-center py-3 px-4">
                          <span className={getPerformanceColor(student2.progress.overallScore)}>
                            {student2.progress.overallScore}%
                          </span>
                        </td>
                        <td className="text-center py-3 px-4">
                          <span className={student1.progress.overallScore > student2.progress.overallScore ? 'text-green-600' : 'text-red-600'}>
                            {student1.progress.overallScore > student2.progress.overallScore ? '+' : ''}
                            {student1.progress.overallScore - student2.progress.overallScore}%
                          </span>
                        </td>
                      </tr>
                      <tr className="border-b">
                        <td className="py-3 px-4 font-medium">Quizzes Taken</td>
                        <td className="text-center py-3 px-4">{student1.progress.quizzesTaken}</td>
                        <td className="text-center py-3 px-4">{student2.progress.quizzesTaken}</td>
                        <td className="text-center py-3 px-4">
                          <span className={student1.progress.quizzesTaken > student2.progress.quizzesTaken ? 'text-green-600' : 'text-red-600'}>
                            {student1.progress.quizzesTaken > student2.progress.quizzesTaken ? '+' : ''}
                            {student1.progress.quizzesTaken - student2.progress.quizzesTaken}
                          </span>
                        </td>
                      </tr>
                      <tr className="border-b">
                        <td className="py-3 px-4 font-medium">Study Time</td>
                        <td className="text-center py-3 px-4">{Math.floor(student1.progress.totalTimeSpent / 60)}h</td>
                        <td className="text-center py-3 px-4">{Math.floor(student2.progress.totalTimeSpent / 60)}h</td>
                        <td className="text-center py-3 px-4">
                          <span className={student1.progress.totalTimeSpent > student2.progress.totalTimeSpent ? 'text-green-600' : 'text-red-600'}>
                            {student1.progress.totalTimeSpent > student2.progress.totalTimeSpent ? '+' : ''}
                            {Math.floor((student1.progress.totalTimeSpent - student2.progress.totalTimeSpent) / 60)}h
                          </span>
                        </td>
                      </tr>
                      <tr className="border-b">
                        <td className="py-3 px-4 font-medium">Login Streak</td>
                        <td className="text-center py-3 px-4">{student1.progress.streakDays} days</td>
                        <td className="text-center py-3 px-4">{student2.progress.streakDays} days</td>
                        <td className="text-center py-3 px-4">
                          <span className={student1.progress.streakDays > student2.progress.streakDays ? 'text-green-600' : 'text-red-600'}>
                            {student1.progress.streakDays > student2.progress.streakDays ? '+' : ''}
                            {student1.progress.streakDays - student2.progress.streakDays} days
                          </span>
                        </td>
                      </tr>
                      <tr>
                        <td className="py-3 px-4 font-medium">Achievements</td>
                        <td className="text-center py-3 px-4">{student1.achievements.length}</td>
                        <td className="text-center py-3 px-4">{student2.achievements.length}</td>
                        <td className="text-center py-3 px-4">
                          <span className={student1.achievements.length > student2.achievements.length ? 'text-green-600' : 'text-red-600'}>
                            {student1.achievements.length > student2.achievements.length ? '+' : ''}
                            {student1.achievements.length - student2.achievements.length}
                          </span>
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </CardContent>
            </Card>

            {/* Charts */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Bar Chart */}
              <Card>
                <CardHeader>
                  <CardTitle>Subject-wise Comparison</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="h-80">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={comparisonData}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="subject" />
                        <YAxis domain={[0, 100]} />
                        <Tooltip />
                        <Legend />
                        <Bar dataKey={student1.fullName} fill="#6366f1" />
                        <Bar dataKey={student2.fullName} fill="#a855f7" />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                </CardContent>
              </Card>

              {/* Radar Chart */}
              <Card>
                <CardHeader>
                  <CardTitle>Performance Radar</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="h-80">
                    <ResponsiveContainer width="100%" height="100%">
                      <RadarChart data={radarData}>
                        <PolarGrid />
                        <PolarAngleAxis dataKey="subject" />
                        <PolarRadiusAxis angle={30} domain={[0, 100]} />
                        <Radar
                          name={student1.fullName.split(' ')[0]}
                          dataKey={student1.fullName.split(' ')[0]}
                          stroke="#6366f1"
                          fill="#6366f1"
                          fillOpacity={0.3}
                        />
                        <Radar
                          name={student2.fullName.split(' ')[0]}
                          dataKey={student2.fullName.split(' ')[0]}
                          stroke="#a855f7"
                          fill="#a855f7"
                          fillOpacity={0.3}
                        />
                        <Legend />
                        <Tooltip />
                      </RadarChart>
                    </ResponsiveContainer>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Insights */}
            <Card className="bg-gradient-to-r from-indigo-50 to-purple-50 border-indigo-200">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <TrendingUp className="w-5 h-5 text-indigo-600" />
                  Key Insights
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2">
                  {student1.progress.overallScore > student2.progress.overallScore && (
                    <li className="flex items-start gap-2">
                      <span className="text-green-600">•</span>
                      <span><strong>{student1.fullName}</strong> has a higher overall score by {student1.progress.overallScore - student2.progress.overallScore}%</span>
                    </li>
                  )}
                  {student2.progress.overallScore > student1.progress.overallScore && (
                    <li className="flex items-start gap-2">
                      <span className="text-green-600">•</span>
                      <span><strong>{student2.fullName}</strong> has a higher overall score by {student2.progress.overallScore - student1.progress.overallScore}%</span>
                    </li>
                  )}
                  {student1.progress.quizzesTaken > student2.progress.quizzesTaken && (
                    <li className="flex items-start gap-2">
                      <span className="text-blue-600">•</span>
                      <span><strong>{student1.fullName}</strong> has taken {student1.progress.quizzesTaken - student2.progress.quizzesTaken} more quizzes</span>
                    </li>
                  )}
                  {student2.progress.quizzesTaken > student1.progress.quizzesTaken && (
                    <li className="flex items-start gap-2">
                      <span className="text-blue-600">•</span>
                      <span><strong>{student2.fullName}</strong> has taken {student2.progress.quizzesTaken - student1.progress.quizzesTaken} more quizzes</span>
                    </li>
                  )}
                  {student1.progress.streakDays > student2.progress.streakDays && (
                    <li className="flex items-start gap-2">
                      <span className="text-orange-600">•</span>
                      <span><strong>{student1.fullName}</strong> has a longer login streak ({student1.progress.streakDays} days)</span>
                    </li>
                  )}
                  {student2.progress.streakDays > student1.progress.streakDays && (
                    <li className="flex items-start gap-2">
                      <span className="text-orange-600">•</span>
                      <span><strong>{student2.fullName}</strong> has a longer login streak ({student2.progress.streakDays} days)</span>
                    </li>
                  )}
                </ul>
              </CardContent>
            </Card>
          </>
        )}

        {!student1 || !student2 ? (
          <Card className="p-12 text-center">
            <GitCompare className="w-16 h-16 mx-auto text-gray-300 mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">Select Two Students</h3>
            <p className="text-gray-500">Choose two students from the dropdown above to compare their performance</p>
          </Card>
        ) : null}
      </div>
    </TeacherLayout>
  );
};

export default TeacherCompare;
