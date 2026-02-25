import React, { useState } from 'react';
import { useAuth } from '@/context/AuthContext';
import type { Student, CareerPath } from '@/types';
import { StudentLayout } from '@/components/layouts/StudentLayout';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

import { Progress } from '@/components/ui/progress';
import { 
  Compass, 
  TrendingUp, 
  DollarSign, 
  CheckCircle, 
  Circle, 
  Briefcase,
  Code,
  Stethoscope,
  Cpu,
  Palette,
  Calculator,
  Beaker,
  ChevronRight,
  Target,
  Lightbulb
} from 'lucide-react';
import { mockCareerPaths } from '@/data/mockData';

const StudentCareer: React.FC = () => {
  const { user } = useAuth();
  const student = user as Student;
  const [selectedCareer, setSelectedCareer] = useState<CareerPath | null>(null);

  const getCategoryIcon = (category: string) => {
    switch (category.toLowerCase()) {
      case 'technology': return Code;
      case 'healthcare': return Stethoscope;
      case 'engineering': return Cpu;
      case 'arts': return Palette;
      case 'finance': return Calculator;
      case 'science': return Beaker;
      default: return Briefcase;
    }
  };

  const getSkillLevelColor = (level: string) => {
    switch (level) {
      case 'beginner': return 'bg-green-100 text-green-700';
      case 'intermediate': return 'bg-yellow-100 text-yellow-700';
      case 'advanced': return 'bg-red-100 text-red-700';
      default: return 'bg-gray-100 text-gray-700';
    }
  };

  // Calculate skill match percentage based on student's subjects
  const calculateSkillMatch = (career: CareerPath) => {
    const studentSubjects = student.progress.subjects.map(s => s.subjectName.toLowerCase());
    const relevantSkills = career.requiredSkills.filter(skill => 
      studentSubjects.some(sub => 
        skill.name.toLowerCase().includes(sub) || 
        sub.includes(skill.name.toLowerCase())
      )
    );
    return Math.round((relevantSkills.length / career.requiredSkills.length) * 100);
  };

  if (selectedCareer) {
    const Icon = getCategoryIcon(selectedCareer.category);
    const skillMatch = calculateSkillMatch(selectedCareer);

    return (
      <StudentLayout>
        <div className="p-6 space-y-6">
          {/* Back Button & Header */}
          <div className="flex items-center gap-4">
            <Button variant="outline" onClick={() => setSelectedCareer(null)}>
              ← Back to Careers
            </Button>
          </div>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-start gap-6">
                <div className="w-20 h-20 bg-indigo-100 rounded-2xl flex items-center justify-center flex-shrink-0">
                  <Icon className="w-10 h-10 text-indigo-600" />
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <h1 className="text-3xl font-bold">{selectedCareer.title}</h1>
                    <Badge className="bg-indigo-100 text-indigo-700">{selectedCareer.category}</Badge>
                  </div>
                  <p className="text-gray-600 mb-4">{selectedCareer.description}</p>
                  
                  <div className="flex flex-wrap gap-4">
                    <div className="flex items-center gap-2 px-4 py-2 bg-green-50 rounded-lg">
                      <DollarSign className="w-5 h-5 text-green-600" />
                      <span className="font-medium text-green-700">{selectedCareer.averageSalary}</span>
                    </div>
                    <div className="flex items-center gap-2 px-4 py-2 bg-blue-50 rounded-lg">
                      <TrendingUp className="w-5 h-5 text-blue-600" />
                      <span className="font-medium text-blue-700">{selectedCareer.growthOutlook}</span>
                    </div>
                    <div className="flex items-center gap-2 px-4 py-2 bg-purple-50 rounded-lg">
                      <Target className="w-5 h-5 text-purple-600" />
                      <span className="font-medium text-purple-700">{skillMatch}% Skill Match</span>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Required Skills */}
            <Card className="lg:col-span-1">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Lightbulb className="w-5 h-5 text-yellow-500" />
                  Required Skills
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {selectedCareer.requiredSkills.map((skill) => (
                  <div key={skill.id} className="p-3 border rounded-lg">
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-medium text-sm">{skill.name}</span>
                      <Badge className={getSkillLevelColor(skill.level)}>{skill.level}</Badge>
                    </div>
                    <p className="text-xs text-gray-500">{skill.category}</p>
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* Career Roadmap */}
            <Card className="lg:col-span-2">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Compass className="w-5 h-5 text-indigo-600" />
                  Career Roadmap
                </CardTitle>
                <CardDescription>Step-by-step path to achieve your career goal</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {selectedCareer.roadmap.map((step, idx) => (
                    <div key={step.id} className="flex gap-4">
                      <div className="flex flex-col items-center">
                        <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                          step.isCompleted 
                            ? 'bg-green-500 text-white' 
                            : 'bg-gray-200 text-gray-600'
                        }`}>
                          {step.isCompleted ? (
                            <CheckCircle className="w-5 h-5" />
                          ) : (
                            <span className="font-bold">{idx + 1}</span>
                          )}
                        </div>
                        {idx < selectedCareer.roadmap.length - 1 && (
                          <div className="w-0.5 h-full bg-gray-200 my-2" />
                        )}
                      </div>
                      <div className="flex-1 pb-6">
                        <div className="p-4 border rounded-lg hover:shadow-md transition-shadow">
                          <div className="flex items-start justify-between">
                            <div>
                              <h4 className="font-semibold">{step.title}</h4>
                              <p className="text-sm text-gray-600 mt-1">{step.description}</p>
                            </div>
                            <Badge variant="outline">{step.estimatedTime}</Badge>
                          </div>
                          {step.resources.length > 0 && (
                            <div className="mt-3">
                              <p className="text-xs text-gray-500 mb-2">Recommended Resources:</p>
                              <div className="flex flex-wrap gap-2">
                                {step.resources.map((resource, ridx) => (
                                  <Badge key={ridx} variant="secondary" className="text-xs">
                                    {resource}
                                  </Badge>
                                ))}
                              </div>
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </StudentLayout>
    );
  }

  return (
    <StudentLayout>
      <div className="p-6 space-y-6">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Career Guidance</h1>
          <p className="text-gray-500">
            Explore career paths, discover required skills, and get personalized recommendations 
            based on your academic performance.
          </p>
        </div>

        {/* AI Career Counselor */}
        <Card className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white">
          <CardContent className="p-6">
            <div className="flex items-center gap-6">
              <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center">
                <Compass className="w-8 h-8" />
              </div>
              <div className="flex-1">
                <h2 className="text-2xl font-bold mb-2">AI Career Counselor</h2>
                <p className="text-indigo-100 mb-4">
                  Chat with our AI to get personalized career advice based on your interests, 
                  skills, and academic performance.
                </p>
                <Button variant="secondary" className="bg-white text-indigo-600 hover:bg-indigo-50">
                  Start Career Chat
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Career Recommendations */}
        <div>
          <h2 className="text-xl font-semibold mb-4">Recommended Career Paths</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {mockCareerPaths.map((career) => {
              const Icon = getCategoryIcon(career.category);
              const skillMatch = calculateSkillMatch(career);
              
              return (
                <Card key={career.id} className="hover:shadow-lg transition-shadow cursor-pointer"
                      onClick={() => setSelectedCareer(career)}>
                  <CardContent className="p-5">
                    <div className="flex items-start gap-4">
                      <div className="w-14 h-14 bg-indigo-100 rounded-xl flex items-center justify-center flex-shrink-0">
                        <Icon className="w-7 h-7 text-indigo-600" />
                      </div>
                      <div className="flex-1">
                        <h3 className="font-semibold text-lg mb-1">{career.title}</h3>
                        <p className="text-sm text-gray-500 mb-3 line-clamp-2">{career.description}</p>
                        
                        <div className="space-y-2">
                          <div className="flex items-center justify-between text-sm">
                            <span className="text-gray-500">Skill Match</span>
                            <span className="font-medium">{skillMatch}%</span>
                          </div>
                          <Progress value={skillMatch} className="h-2" />
                        </div>

                        <div className="flex items-center gap-3 mt-4 text-sm">
                          <span className="flex items-center gap-1 text-green-600">
                            <DollarSign className="w-4 h-4" />
                            {career.averageSalary.split('-')[0]}+
                          </span>
                          <span className="flex items-center gap-1 text-blue-600">
                            <TrendingUp className="w-4 h-4" />
                            Growing
                          </span>
                        </div>
                      </div>
                    </div>
                    
                    <Button className="w-full mt-4 bg-indigo-600 hover:bg-indigo-700">
                      Explore Path <ChevronRight className="w-4 h-4 ml-1" />
                    </Button>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>

        {/* Skills Gap Analysis */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Target className="w-5 h-5 text-orange-500" />
              Skills Gap Analysis
            </CardTitle>
            <CardDescription>
              Based on your current courses and performance, here are skills you should focus on
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-4 bg-green-50 rounded-lg">
                <h4 className="font-semibold text-green-800 mb-2">Your Strengths</h4>
                <ul className="space-y-2">
                  {student.progress.subjects
                    .filter(s => s.score >= 80)
                    .map(subject => (
                      <li key={subject.subjectId} className="flex items-center gap-2 text-sm text-green-700">
                        <CheckCircle className="w-4 h-4" />
                        {subject.subjectName} ({subject.score}%)
                      </li>
                    ))}
                </ul>
              </div>
              <div className="p-4 bg-orange-50 rounded-lg">
                <h4 className="font-semibold text-orange-800 mb-2">Areas to Improve</h4>
                <ul className="space-y-2">
                  {student.progress.subjects
                    .filter(s => s.score < 70)
                    .map(subject => (
                      <li key={subject.subjectId} className="flex items-center gap-2 text-sm text-orange-700">
                        <Circle className="w-4 h-4" />
                        {subject.subjectName} ({subject.score}%)
                      </li>
                    ))}
                </ul>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </StudentLayout>
  );
};

export default StudentCareer;
