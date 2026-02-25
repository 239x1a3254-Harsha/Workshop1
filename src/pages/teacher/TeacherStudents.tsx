import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/context/AuthContext';
import type { Teacher, Student } from '@/types';
import { TeacherLayout } from '@/components/layouts/TeacherLayout';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { 
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from '@/components/ui/table';
import { 
  Search, 
  Filter, 
  MoreVertical, 
  Eye, 
  Trash2,
  TrendingUp,
  TrendingDown,
  Download,
  Mail,
  FileText
} from 'lucide-react';
import { getTeacherStudents } from '@/data/mockData';
import { toast } from 'sonner';

const TeacherStudents: React.FC = () => {
  const { user } = useAuth();
  const teacher = user as Teacher;
  const [searchQuery, setSearchQuery] = useState('');
  const [filterClass, setFilterClass] = useState<string>('all');
  const [filterPerformance, setFilterPerformance] = useState<string>('all');

  const students = getTeacherStudents(teacher?.id || '');

  // Filter students
  const filteredStudents = students.filter(student => {
    const matchesSearch = 
      student.fullName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      student.rollNumber?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      student.email.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesClass = filterClass === 'all' || student.classLevel === filterClass;
    
    let matchesPerformance = true;
    if (filterPerformance === 'excellent') matchesPerformance = student.progress.overallScore >= 90;
    else if (filterPerformance === 'good') matchesPerformance = student.progress.overallScore >= 75 && student.progress.overallScore < 90;
    else if (filterPerformance === 'average') matchesPerformance = student.progress.overallScore >= 60 && student.progress.overallScore < 75;
    else if (filterPerformance === 'atrisk') matchesPerformance = student.progress.overallScore < 60;

    return matchesSearch && matchesClass && matchesPerformance;
  });

  const getPerformanceBadge = (score: number) => {
    if (score >= 90) return <Badge className="bg-green-100 text-green-700">Excellent</Badge>;
    if (score >= 75) return <Badge className="bg-blue-100 text-blue-700">Good</Badge>;
    if (score >= 60) return <Badge className="bg-yellow-100 text-yellow-700">Average</Badge>;
    return <Badge className="bg-red-100 text-red-700">At Risk</Badge>;
  };

  const getLastActiveText = (date: Date) => {
    const now = new Date();
    const lastActive = new Date(date);
    const diffHours = Math.floor((now.getTime() - lastActive.getTime()) / (1000 * 60 * 60));
    
    if (diffHours < 1) return 'Just now';
    if (diffHours < 24) return `${diffHours}h ago`;
    const diffDays = Math.floor(diffHours / 24);
    if (diffDays === 1) return 'Yesterday';
    return `${diffDays} days ago`;
  };

  const handleViewReport = (studentId: string) => {
    navigate(`/teacher/student-report/${studentId}`);
  };

  const handleSendMessage = (student: Student) => {
    toast.success(`Message composer opened for ${student.fullName}`);
  };

  const handleRemoveStudent = (student: Student) => {
    toast.error(`Remove student functionality would remove ${student.fullName}`);
  };

  const handleExportList = () => {
    toast.success('Student list exported to CSV');
  };

  const navigate = useNavigate();

  const uniqueClasses = Array.from(new Set(students.map(s => s.classLevel)));

  return (
    <TeacherLayout>
      <div className="p-6 space-y-6">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">My Students</h1>
            <p className="text-gray-500 mt-1">
              Manage and monitor your students' progress
            </p>
          </div>
          <div className="flex gap-3">
            <Button variant="outline" onClick={handleExportList}>
              <Download className="w-4 h-4 mr-2" />
              Export
            </Button>
            <Button 
              className="bg-indigo-600 hover:bg-indigo-700"
              onClick={() => navigate('/teacher/add-student')}
            >
              + Add Student
            </Button>
          </div>
        </div>

        {/* Filters */}
        <Card>
          <CardContent className="p-4">
            <div className="flex flex-col md:flex-row gap-4">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <Input 
                  placeholder="Search students by name, roll number, or email..."
                  className="pl-10"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>
              <div className="flex gap-2">
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="outline" className="w-40">
                      <Filter className="w-4 h-4 mr-2" />
                      {filterClass === 'all' ? 'All Classes' : filterClass}
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent>
                    <DropdownMenuItem onClick={() => setFilterClass('all')}>
                      All Classes
                    </DropdownMenuItem>
                    {uniqueClasses.map(cls => (
                      <DropdownMenuItem key={cls} onClick={() => setFilterClass(cls)}>
                        {cls}
                      </DropdownMenuItem>
                    ))}
                  </DropdownMenuContent>
                </DropdownMenu>

                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="outline" className="w-40">
                      <TrendingUp className="w-4 h-4 mr-2" />
                      Performance
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent>
                    <DropdownMenuItem onClick={() => setFilterPerformance('all')}>All</DropdownMenuItem>
                    <DropdownMenuItem onClick={() => setFilterPerformance('excellent')}>Excellent (90%+)</DropdownMenuItem>
                    <DropdownMenuItem onClick={() => setFilterPerformance('good')}>Good (75-90%)</DropdownMenuItem>
                    <DropdownMenuItem onClick={() => setFilterPerformance('average')}>Average (60-75%)</DropdownMenuItem>
                    <DropdownMenuItem onClick={() => setFilterPerformance('atrisk')}>At Risk (&lt;60%)</DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Summary Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <Card>
            <CardContent className="p-4">
              <p className="text-sm text-gray-500">Total Students</p>
              <p className="text-2xl font-bold">{filteredStudents.length}</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <p className="text-sm text-gray-500">Class Average</p>
              <p className="text-2xl font-bold text-blue-600">
                {filteredStudents.length > 0 
                  ? Math.round(filteredStudents.reduce((acc, s) => acc + s.progress.overallScore, 0) / filteredStudents.length)
                  : 0}%
              </p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <p className="text-sm text-gray-500">Top Performers</p>
              <p className="text-2xl font-bold text-green-600">
                {filteredStudents.filter(s => s.progress.overallScore >= 90).length}
              </p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <p className="text-sm text-gray-500">At Risk</p>
              <p className="text-2xl font-bold text-red-600">
                {filteredStudents.filter(s => s.progress.overallScore < 60).length}
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Students Table */}
        <Card>
          <CardHeader>
            <CardTitle>Student List</CardTitle>
            <CardDescription>
              Showing {filteredStudents.length} of {students.length} students
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Student</TableHead>
                    <TableHead>Class</TableHead>
                    <TableHead>Roll Number</TableHead>
                    <TableHead>Overall Score</TableHead>
                    <TableHead>Quizzes</TableHead>
                    <TableHead>Last Active</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredStudents.map((student) => (
                    <TableRow key={student.id}>
                      <TableCell>
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 bg-indigo-100 rounded-full flex items-center justify-center">
                            <span className="font-bold text-indigo-600">{student.fullName.charAt(0)}</span>
                          </div>
                          <div>
                            <p className="font-medium">{student.fullName}</p>
                            <p className="text-sm text-gray-500">{student.email}</p>
                          </div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div>
                          <p className="text-sm">{student.classLevel}</p>
                          {student.stream && <p className="text-xs text-gray-500">{student.stream}</p>}
                          {student.branch && <p className="text-xs text-gray-500">{student.branch}</p>}
                        </div>
                      </TableCell>
                      <TableCell>{student.rollNumber || 'N/A'}</TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <span className={`font-bold ${
                            student.progress.overallScore >= 75 ? 'text-green-600' :
                            student.progress.overallScore >= 60 ? 'text-yellow-600' : 'text-red-600'
                          }`}>
                            {student.progress.overallScore}%
                          </span>
                          {student.progress.overallScore >= 75 ? (
                            <TrendingUp className="w-4 h-4 text-green-600" />
                          ) : student.progress.overallScore < 60 ? (
                            <TrendingDown className="w-4 h-4 text-red-600" />
                          ) : null}
                        </div>
                      </TableCell>
                      <TableCell>{student.progress.quizzesTaken}</TableCell>
                      <TableCell>{getLastActiveText(student.progress.lastActive)}</TableCell>
                      <TableCell>{getPerformanceBadge(student.progress.overallScore)}</TableCell>
                      <TableCell className="text-right">
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button variant="ghost" size="icon">
                              <MoreVertical className="w-4 h-4" />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end">
                            <DropdownMenuItem onClick={() => handleViewReport(student.id)}>
                              <Eye className="w-4 h-4 mr-2" />
                              View Full Report
                            </DropdownMenuItem>
                            <DropdownMenuItem onClick={() => handleSendMessage(student)}>
                              <Mail className="w-4 h-4 mr-2" />
                              Send Message
                            </DropdownMenuItem>
                            <DropdownMenuItem onClick={() => navigate(`/teacher/compare?student1=${student.id}`)}>
                              <FileText className="w-4 h-4 mr-2" />
                              Compare
                            </DropdownMenuItem>
                            <DropdownMenuItem 
                              onClick={() => handleRemoveStudent(student)}
                              className="text-red-600"
                            >
                              <Trash2 className="w-4 h-4 mr-2" />
                              Remove
                            </DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>

            {filteredStudents.length === 0 && (
              <div className="text-center py-12">
                <Search className="w-12 h-12 mx-auto text-gray-300 mb-4" />
                <h3 className="text-lg font-medium text-gray-900 mb-2">No students found</h3>
                <p className="text-gray-500">Try adjusting your search or filters</p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </TeacherLayout>
  );
};

export default TeacherStudents;
