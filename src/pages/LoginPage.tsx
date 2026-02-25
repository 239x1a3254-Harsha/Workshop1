import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/context/AuthContext';
import type { UserRole } from '@/types';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { toast } from 'sonner';
import { 
  GraduationCap, 
  Users, 
  Shield, 
  BookOpen, 
  Brain, 
  MessageCircle, 
  LineChart,
  Sparkles
} from 'lucide-react';

const LoginPage: React.FC = () => {
  const navigate = useNavigate();
  const { login, switchRole } = useAuth();
  const [isLoading, setIsLoading] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = async (role: UserRole) => {
    setIsLoading(true);
    try {
      // For demo purposes, we'll use auto-login with mock credentials
      let loginEmail = email;
      if (!email) {
        switch (role) {
          case 'student':
            loginEmail = 'rahul.sharma@eduverse.com';
            break;
          case 'teacher':
            loginEmail = 'dr.sharma@eduverse.com';
            break;
          case 'admin':
            loginEmail = 'admin@eduverse.com';
            break;
        }
      }

      const success = await login(loginEmail, password || 'password', role);
      if (success) {
        toast.success(`Welcome to EduVerse AI!`);
        switch (role) {
          case 'student':
            navigate('/student/dashboard');
            break;
          case 'teacher':
            navigate('/teacher/dashboard');
            break;
          case 'admin':
            navigate('/admin/dashboard');
            break;
        }
      } else {
        toast.error('Invalid credentials');
      }
    } catch (error) {
      toast.error('Login failed. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleQuickLogin = (role: UserRole) => {
    switchRole(role);
    toast.success(`Switched to ${role} view`);
    switch (role) {
      case 'student':
        navigate('/student/dashboard');
        break;
      case 'teacher':
        navigate('/teacher/dashboard');
        break;
      case 'admin':
        navigate('/admin/dashboard');
        break;
    }
  };

  const features = [
    { icon: BookOpen, title: 'Interactive Learning', desc: 'AI-powered courses and quizzes' },
    { icon: Brain, title: 'Career Guidance', desc: 'Personalized roadmaps & mind maps' },
    { icon: MessageCircle, title: 'Community', desc: 'Connect with peers & mentors' },
    { icon: LineChart, title: 'Progress Tracking', desc: 'Real-time analytics & insights' },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-purple-50 flex">
      {/* Left Side - Hero Section */}
      <div className="hidden lg:flex lg:w-1/2 bg-gradient-to-br from-indigo-600 to-purple-700 text-white p-12 flex-col justify-between">
        <div>
          <div className="flex items-center gap-3 mb-8">
            <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center">
              <GraduationCap className="w-7 h-7" />
            </div>
            <span className="text-2xl font-bold">EduVerse AI</span>
          </div>
          
          <h1 className="text-4xl font-bold mb-6">
            The Future of<br />
            <span className="text-yellow-300">Education is Here</span>
          </h1>
          
          <p className="text-indigo-100 text-lg mb-8 max-w-md">
            Experience AI-powered learning, personalized career guidance, 
            and real-time collaboration in one comprehensive platform.
          </p>

          <div className="grid grid-cols-2 gap-4">
            {features.map((feature, idx) => (
              <div key={idx} className="bg-white/10 backdrop-blur-sm rounded-xl p-4">
                <feature.icon className="w-6 h-6 mb-2 text-yellow-300" />
                <h3 className="font-semibold text-sm">{feature.title}</h3>
                <p className="text-xs text-indigo-200">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="text-sm text-indigo-200">
          <p>Trusted by 1,000+ students and teachers worldwide</p>
        </div>
      </div>

      {/* Right Side - Login Form */}
      <div className="flex-1 flex items-center justify-center p-6">
        <div className="w-full max-w-md">
          {/* Mobile Logo */}
          <div className="lg:hidden flex items-center justify-center gap-3 mb-8">
            <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center">
              <GraduationCap className="w-6 h-6 text-white" />
            </div>
            <span className="text-xl font-bold text-gray-900">EduVerse AI</span>
          </div>

          <Card className="border-0 shadow-xl">
            <CardHeader className="text-center">
              <CardTitle className="text-2xl flex items-center justify-center gap-2">
                <Sparkles className="w-5 h-5 text-indigo-600" />
                Welcome Back
              </CardTitle>
              <CardDescription>
                Choose your role to continue
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Tabs defaultValue="student" className="w-full">
                <TabsList className="grid w-full grid-cols-3 mb-6">
                  <TabsTrigger value="student" className="flex items-center gap-2">
                    <Users className="w-4 h-4" />
                    <span className="hidden sm:inline">Student</span>
                  </TabsTrigger>
                  <TabsTrigger value="teacher" className="flex items-center gap-2">
                    <BookOpen className="w-4 h-4" />
                    <span className="hidden sm:inline">Teacher</span>
                  </TabsTrigger>
                  <TabsTrigger value="admin" className="flex items-center gap-2">
                    <Shield className="w-4 h-4" />
                    <span className="hidden sm:inline">Admin</span>
                  </TabsTrigger>
                </TabsList>

                <TabsContent value="student">
                  <div className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="student-email">Email</Label>
                      <Input 
                        id="student-email" 
                        type="email" 
                        placeholder="student@eduverse.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="student-password">Password</Label>
                      <Input 
                        id="student-password" 
                        type="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                      />
                    </div>
                    <Button 
                      className="w-full bg-indigo-600 hover:bg-indigo-700"
                      onClick={() => handleLogin('student')}
                      disabled={isLoading}
                    >
                      {isLoading ? 'Signing in...' : 'Sign in as Student'}
                    </Button>
                    <Button 
                      variant="outline" 
                      className="w-full"
                      onClick={() => handleQuickLogin('student')}
                    >
                      Quick Demo Login
                    </Button>
                    <p className="text-xs text-center text-gray-500">
                      Demo: rahul.sharma@eduverse.com
                    </p>
                  </div>
                </TabsContent>

                <TabsContent value="teacher">
                  <div className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="teacher-email">Email</Label>
                      <Input 
                        id="teacher-email" 
                        type="email" 
                        placeholder="teacher@eduverse.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="teacher-password">Password</Label>
                      <Input 
                        id="teacher-password" 
                        type="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                      />
                    </div>
                    <Button 
                      className="w-full bg-indigo-600 hover:bg-indigo-700"
                      onClick={() => handleLogin('teacher')}
                      disabled={isLoading}
                    >
                      {isLoading ? 'Signing in...' : 'Sign in as Teacher'}
                    </Button>
                    <Button 
                      variant="outline" 
                      className="w-full"
                      onClick={() => handleQuickLogin('teacher')}
                    >
                      Quick Demo Login
                    </Button>
                    <p className="text-xs text-center text-gray-500">
                      Demo: dr.sharma@eduverse.com
                    </p>
                  </div>
                </TabsContent>

                <TabsContent value="admin">
                  <div className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="admin-email">Email</Label>
                      <Input 
                        id="admin-email" 
                        type="email" 
                        placeholder="admin@eduverse.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="admin-password">Password</Label>
                      <Input 
                        id="admin-password" 
                        type="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                      />
                    </div>
                    <Button 
                      className="w-full bg-indigo-600 hover:bg-indigo-700"
                      onClick={() => handleLogin('admin')}
                      disabled={isLoading}
                    >
                      {isLoading ? 'Signing in...' : 'Sign in as Admin'}
                    </Button>
                    <Button 
                      variant="outline" 
                      className="w-full"
                      onClick={() => handleQuickLogin('admin')}
                    >
                      Quick Demo Login
                    </Button>
                    <p className="text-xs text-center text-gray-500">
                      Demo: admin@eduverse.com
                    </p>
                  </div>
                </TabsContent>
              </Tabs>
            </CardContent>
          </Card>

          {/* Quick Access Info */}
          <div className="mt-6 p-4 bg-blue-50 rounded-lg border border-blue-100">
            <h4 className="text-sm font-semibold text-blue-900 mb-2">Quick Demo Access</h4>
            <p className="text-xs text-blue-700 mb-2">
              Click "Quick Demo Login" for any role to explore the platform instantly.
            </p>
            <div className="text-xs text-blue-600 space-y-1">
              <p><strong>Student:</strong> Access courses, quizzes, career guidance</p>
              <p><strong>Teacher:</strong> Manage students, view analytics, compare progress</p>
              <p><strong>Admin:</strong> Platform management, content, user control</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
