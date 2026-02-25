// User Types
export type UserRole = 'student' | 'teacher' | 'admin';

export interface User {
  id: string;
  username: string;
  email: string;
  fullName: string;
  role: UserRole;
  avatar?: string;
  createdAt: Date;
  lastLogin: Date;
  isActive: boolean;
}

// Student Types
export interface Student extends User {
  classLevel: ClassLevel;
  stream?: Stream;
  branch?: Branch;
  rollNumber?: string;
  parentEmail?: string;
  parentPhone?: string;
  teacherId?: string;
  enrolledCourses: string[];
  progress: StudentProgress;
  achievements: Achievement[];
  activityLog: ActivityEntry[];
}

export type ClassLevel = 
  | '10th Standard' 
  | 'Intermediate 1st Year' 
  | 'Intermediate 2nd Year'
  | 'B.Tech 1st Year'
  | 'B.Tech 2nd Year'
  | 'B.Tech 3rd Year'
  | 'B.Tech 4th Year';

export type Stream = 'MPC' | 'BiPC' | 'CEC' | 'MEC';
export type Branch = 'CSE' | 'ECE' | 'Mechanical' | 'Civil' | 'EEE';

export interface StudentProgress {
  overallScore: number;
  subjects: SubjectProgress[];
  totalTimeSpent: number; // in minutes
  quizzesTaken: number;
  streakDays: number;
  lastActive: Date;
}

export interface SubjectProgress {
  subjectId: string;
  subjectName: string;
  score: number;
  attempts: number;
  lastQuizDate?: Date;
  topics: TopicProgress[];
}

export interface TopicProgress {
  topicId: string;
  topicName: string;
  mastery: number;
  attempts: number;
}

export interface Achievement {
  id: string;
  title: string;
  description: string;
  icon: string;
  earnedAt: Date;
}

export interface ActivityEntry {
  date: Date;
  minutesSpent: number;
  activity: string;
}

// Teacher Types
export interface Teacher extends User {
  qualification: string;
  specialization: string;
  joiningDate: Date;
  isApproved: boolean;
  monitoredStudents: string[]; // student IDs
  classes: string[];
}

// Course Types
export interface Course {
  id: string;
  title: string;
  description: string;
  thumbnail: string;
  level: ClassLevel;
  subject: string;
  stream?: Stream;
  branch?: Branch;
  chapters: Chapter[];
  resources: Resource[];
  enrolledCount: number;
  rating: number;
  createdAt: Date;
}

export interface Chapter {
  id: string;
  title: string;
  description: string;
  order: number;
  content: string;
  videoUrl?: string;
  duration: number; // in minutes
  isCompleted?: boolean;
}

export interface Resource {
  id: string;
  title: string;
  type: 'pdf' | 'video' | 'link' | 'doc';
  url: string;
  uploadedAt: Date;
}

// Quiz Types
export interface Quiz {
  id: string;
  title: string;
  description: string;
  courseId: string;
  chapterId?: string;
  questions: Question[];
  timeLimit: number; // in minutes
  totalMarks: number;
  difficulty: 'easy' | 'medium' | 'hard';
}

export interface Question {
  id: string;
  type: 'mcq' | 'true-false' | 'fill-blank';
  question: string;
  options?: string[];
  correctAnswer: string | number;
  explanation: string;
  marks: number;
}

export interface QuizAttempt {
  id: string;
  quizId: string;
  studentId: string;
  score: number;
  totalMarks: number;
  percentage: number;
  timeTaken: number; // in seconds
  answers: Record<string, string | number>;
  submittedAt: Date;
}

// Career Guidance Types
export interface CareerPath {
  id: string;
  title: string;
  description: string;
  category: string;
  requiredSkills: Skill[];
  averageSalary: string;
  growthOutlook: string;
  roadmap: RoadmapNode[];
}

export interface Skill {
  id: string;
  name: string;
  level: 'beginner' | 'intermediate' | 'advanced';
  category: string;
}

export interface RoadmapNode {
  id: string;
  title: string;
  description: string;
  order: number;
  dependencies: string[];
  resources: string[];
  estimatedTime: string;
  isCompleted?: boolean;
}

// Community Types
export interface ChatMessage {
  id: string;
  senderId: string;
  senderName: string;
  senderAvatar?: string;
  content: string;
  roomId: string;
  timestamp: Date;
  isTyping?: boolean;
}

export interface ChatRoom {
  id: string;
  name: string;
  description: string;
  type: 'global' | 'subject' | 'group';
  subject?: string;
  members: string[];
  messageCount: number;
  lastMessage?: ChatMessage;
}

export interface ForumPost {
  id: string;
  title: string;
  content: string;
  authorId: string;
  authorName: string;
  category: string;
  tags: string[];
  upvotes: number;
  replies: ForumReply[];
  createdAt: Date;
}

export interface ForumReply {
  id: string;
  content: string;
  authorId: string;
  authorName: string;
  upvotes: number;
  createdAt: Date;
}

// Analytics Types
export interface ClassAnalytics {
  classId: string;
  className: string;
  totalStudents: number;
  averageScore: number;
  scoreChange: number; // percentage change from last month
  performanceDistribution: {
    above90: number;
    between75_90: number;
    between60_75: number;
    below60: number;
  };
  topStudents: StudentRanking[];
  atRiskStudents: StudentRanking[];
  difficultTopics: DifficultTopic[];
  attendanceTrend: AttendanceData[];
}

export interface StudentRanking {
  studentId: string;
  name: string;
  rollNumber?: string;
  score: number;
  rank: number;
}

export interface DifficultTopic {
  topicId: string;
  topicName: string;
  averageScore: number;
  attempts: number;
}

export interface AttendanceData {
  date: Date;
  activeStudents: number;
  totalStudents: number;
}

// Comparison Types
export interface StudentComparison {
  student1: Student;
  student2: Student;
  metrics: ComparisonMetric[];
}

export interface ComparisonMetric {
  name: string;
  student1Value: number;
  student2Value: number;
  unit?: string;
}

// Admin Types
export interface PlatformStats {
  totalUsers: number;
  totalStudents: number;
  totalTeachers: number;
  activeToday: number;
  activeThisWeek: number;
  newUsersThisMonth: number;
  totalCourses: number;
  totalQuizzes: number;
  quizAttempts: number;
  averageScore: number;
}

export interface TeacherApproval {
  teacherId: string;
  fullName: string;
  email: string;
  qualification: string;
  specialization: string;
  appliedAt: Date;
  status: 'pending' | 'approved' | 'rejected';
}
