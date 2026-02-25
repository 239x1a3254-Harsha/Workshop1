import React, { useState } from 'react';
import { useAuth } from '@/context/AuthContext';
import type { Student } from '@/types';
import { StudentLayout } from '@/components/layouts/StudentLayout';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Progress } from '@/components/ui/progress';
import { 
  Search, 
  BookOpen, 
  Clock, 
  Star, 
  Play, 
  CheckCircle,
  FileText,
  Video,
  ExternalLink
} from 'lucide-react';
import { mockCourses, getCourseById } from '@/data/mockData';

const StudentCourses: React.FC = () => {
  const { user } = useAuth();
  const student = user as Student;
  const [searchQuery, setSearchQuery] = useState('');

  const enrolledCourses = student.enrolledCourses.map(id => getCourseById(id)).filter(Boolean);
  
  const filteredCourses = mockCourses.filter(course => 
    course.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    course.subject.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const getProgress = (courseId: string) => {
    const course = getCourseById(courseId);
    if (!course) return 0;
    const completed = course.chapters.filter(ch => ch.isCompleted).length;
    return Math.round((completed / course.chapters.length) * 100);
  };

  return (
    <StudentLayout>
      <div className="p-6 space-y-6">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">My Courses</h1>
            <p className="text-gray-500 mt-1">Explore and continue your learning journey</p>
          </div>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <Input 
              placeholder="Search courses..."
              className="pl-10 w-full md:w-80"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        </div>

        <Tabs defaultValue="enrolled" className="w-full">
          <TabsList className="mb-6">
            <TabsTrigger value="enrolled">My Enrolled Courses</TabsTrigger>
            <TabsTrigger value="browse">Browse All Courses</TabsTrigger>
          </TabsList>

          <TabsContent value="enrolled" className="space-y-6">
            {enrolledCourses.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {enrolledCourses.map((course) => (
                  <Card key={course!.id} className="overflow-hidden hover:shadow-lg transition-shadow">
                    <div className="h-40 bg-gray-200 relative">
                      <img 
                        src={course!.thumbnail} 
                        alt={course!.title}
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute top-3 right-3">
                        <Badge className="bg-white/90 text-gray-900">
                          {course!.subject}
                        </Badge>
                      </div>
                    </div>
                    <CardContent className="p-5">
                      <h3 className="font-semibold text-lg mb-2 line-clamp-1">{course!.title}</h3>
                      <p className="text-sm text-gray-500 mb-4 line-clamp-2">{course!.description}</p>
                      
                      <div className="space-y-3">
                        <div className="flex items-center justify-between text-sm">
                          <span className="text-gray-500">Progress</span>
                          <span className="font-medium">{getProgress(course!.id)}%</span>
                        </div>
                        <Progress value={getProgress(course!.id)} className="h-2" />
                        
                        <div className="flex items-center gap-4 text-sm text-gray-500">
                          <span className="flex items-center gap-1">
                            <BookOpen className="w-4 h-4" />
                            {course!.chapters.length} chapters
                          </span>
                          <span className="flex items-center gap-1">
                            <Clock className="w-4 h-4" />
                            {course!.chapters.reduce((acc, ch) => acc + ch.duration, 0)} mins
                          </span>
                        </div>
                      </div>

                      <Button className="w-full mt-4 bg-indigo-600 hover:bg-indigo-700">
                        <Play className="w-4 h-4 mr-2" />
                        Continue Learning
                      </Button>
                    </CardContent>
                  </Card>
                ))}
              </div>
            ) : (
              <Card className="p-12 text-center">
                <BookOpen className="w-16 h-16 mx-auto text-gray-300 mb-4" />
                <h3 className="text-lg font-medium text-gray-900 mb-2">No courses enrolled yet</h3>
                <p className="text-gray-500 mb-4">Browse our catalog and start learning today!</p>
                <Button onClick={() => document.querySelector('[value="browse"]')?.dispatchEvent(new Event('click'))}>
                  Browse Courses
                </Button>
              </Card>
            )}
          </TabsContent>

          <TabsContent value="browse" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredCourses.map((course) => (
                <Card key={course.id} className="overflow-hidden hover:shadow-lg transition-shadow">
                  <div className="h-40 bg-gray-200 relative">
                    <img 
                      src={course.thumbnail} 
                      alt={course.title}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute top-3 right-3 flex gap-2">
                      <Badge className="bg-white/90 text-gray-900">
                        {course.level}
                      </Badge>
                    </div>
                  </div>
                  <CardContent className="p-5">
                    <div className="flex items-start justify-between mb-2">
                      <h3 className="font-semibold text-lg line-clamp-1">{course.title}</h3>
                      <div className="flex items-center gap-1 text-yellow-500">
                        <Star className="w-4 h-4 fill-current" />
                        <span className="text-sm font-medium">{course.rating}</span>
                      </div>
                    </div>
                    <p className="text-sm text-gray-500 mb-4 line-clamp-2">{course.description}</p>
                    
                    <div className="flex items-center gap-4 text-sm text-gray-500 mb-4">
                      <span className="flex items-center gap-1">
                        <BookOpen className="w-4 h-4" />
                        {course.chapters.length} chapters
                      </span>
                      <span className="flex items-center gap-1">
                        <Clock className="w-4 h-4" />
                        {course.chapters.reduce((acc, ch) => acc + ch.duration, 0)} mins
                      </span>
                    </div>

                    <div className="flex gap-2">
                      <Button 
                        className="flex-1 bg-indigo-600 hover:bg-indigo-700"
                        disabled={student.enrolledCourses.includes(course.id)}
                      >
                        {student.enrolledCourses.includes(course.id) ? (
                          <>
                            <CheckCircle className="w-4 h-4 mr-2" />
                            Enrolled
                          </>
                        ) : (
                          'Enroll Now'
                        )}
                      </Button>
                      <Button variant="outline" size="icon">
                        <ExternalLink className="w-4 h-4" />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>
        </Tabs>

        {/* Course Resources */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <FileText className="w-5 h-5 text-indigo-600" />
              Learning Resources
            </CardTitle>
            <CardDescription>Additional materials to support your learning</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {enrolledCourses.slice(0, 2).flatMap(course => 
                course!.resources.map(resource => (
                  <div key={resource.id} className="flex items-center gap-3 p-3 border rounded-lg hover:bg-gray-50 cursor-pointer">
                    {resource.type === 'pdf' && <FileText className="w-8 h-8 text-red-500" />}
                    {resource.type === 'video' && <Video className="w-8 h-8 text-blue-500" />}
                    {resource.type === 'link' && <ExternalLink className="w-8 h-8 text-green-500" />}
                    {resource.type === 'doc' && <FileText className="w-8 h-8 text-blue-700" />}
                    <div className="flex-1 min-w-0">
                      <p className="font-medium text-sm truncate">{resource.title}</p>
                      <p className="text-xs text-gray-500 uppercase">{resource.type}</p>
                    </div>
                  </div>
                ))
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </StudentLayout>
  );
};

export default StudentCourses;
