import type { 
  User, Student, Teacher, Course, Quiz, QuizAttempt, 
  CareerPath, ChatRoom, ForumPost, ClassAnalytics, 
  PlatformStats, TeacherApproval
} from '@/types';

// Current date helper
const now = new Date();
const daysAgo = (days: number) => new Date(now.getTime() - days * 24 * 60 * 60 * 1000);

// Sample Students
export const mockStudents: Student[] = [
  {
    id: 's1',
    username: 'rahul_sharma',
    email: 'rahul.sharma@eduverse.com',
    fullName: 'Rahul Sharma',
    role: 'student',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=rahul',
    createdAt: daysAgo(90),
    lastLogin: daysAgo(0),
    isActive: true,
    classLevel: '10th Standard',
    rollNumber: '10A001',
    parentEmail: 'parent.rahul@email.com',
    teacherId: 't1',
    enrolledCourses: ['c1', 'c2', 'c3', 'c4'],
    progress: {
      overallScore: 85,
      subjects: [
        {
          subjectId: 'math',
          subjectName: 'Mathematics',
          score: 92,
          attempts: 12,
          lastQuizDate: daysAgo(2),
          topics: [
            { topicId: 't1', topicName: 'Quadratic Equations', mastery: 88, attempts: 5 },
            { topicId: 't2', topicName: 'Linear Algebra', mastery: 95, attempts: 4 },
            { topicId: 't3', topicName: 'Geometry', mastery: 90, attempts: 3 }
          ]
        },
        {
          subjectId: 'sci',
          subjectName: 'Science',
          score: 78,
          attempts: 8,
          lastQuizDate: daysAgo(5),
          topics: [
            { topicId: 't4', topicName: 'Carbon Compounds', mastery: 55, attempts: 4 },
            { topicId: 't5', topicName: 'Electricity', mastery: 82, attempts: 3 },
            { topicId: 't6', topicName: 'Motion', mastery: 85, attempts: 1 }
          ]
        },
        {
          subjectId: 'soc',
          subjectName: 'Social Studies',
          score: 88,
          attempts: 6,
          lastQuizDate: daysAgo(7),
          topics: [
            { topicId: 't7', topicName: 'Indian History', mastery: 90, attempts: 3 },
            { topicId: 't8', topicName: 'Geography', mastery: 85, attempts: 2 },
            { topicId: 't9', topicName: 'Civics', mastery: 88, attempts: 1 }
          ]
        },
        {
          subjectId: 'eng',
          subjectName: 'English',
          score: 82,
          attempts: 4,
          lastQuizDate: daysAgo(3),
          topics: [
            { topicId: 't10', topicName: 'Grammar', mastery: 85, attempts: 2 },
            { topicId: 't11', topicName: 'Literature', mastery: 78, attempts: 2 }
          ]
        }
      ],
      totalTimeSpent: 2340,
      quizzesTaken: 32,
      streakDays: 12,
      lastActive: daysAgo(0)
    },
    achievements: [
      { id: 'a1', title: 'Quick Learner', description: 'Completed 5 quizzes in a day', icon: 'zap', earnedAt: daysAgo(15) },
      { id: 'a2', title: 'Math Wizard', description: 'Scored 90%+ in 3 math quizzes', icon: 'calculator', earnedAt: daysAgo(10) },
      { id: 'a3', title: 'Consistent Learner', description: '7-day login streak', icon: 'flame', earnedAt: daysAgo(5) }
    ],
    activityLog: [
      { date: daysAgo(6), minutesSpent: 45, activity: 'Mathematics Quiz' },
      { date: daysAgo(5), minutesSpent: 30, activity: 'Science Reading' },
      { date: daysAgo(4), minutesSpent: 60, activity: 'English Practice' },
      { date: daysAgo(3), minutesSpent: 0, activity: 'No Activity' },
      { date: daysAgo(2), minutesSpent: 90, activity: 'Mathematics Quiz' },
      { date: daysAgo(1), minutesSpent: 120, activity: 'Science Lab' },
      { date: daysAgo(0), minutesSpent: 15, activity: 'Quick Review' }
    ]
  },
  {
    id: 's2',
    username: 'priya_patel',
    email: 'priya.patel@eduverse.com',
    fullName: 'Priya Patel',
    role: 'student',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=priya',
    createdAt: daysAgo(85),
    lastLogin: daysAgo(0),
    isActive: true,
    classLevel: 'Intermediate 1st Year',
    stream: 'MPC',
    rollNumber: 'MPC102',
    parentEmail: 'parent.priya@email.com',
    teacherId: 't1',
    enrolledCourses: ['c5', 'c6', 'c7'],
    progress: {
      overallScore: 92,
      subjects: [
        {
          subjectId: 'math',
          subjectName: 'Mathematics',
          score: 88,
          attempts: 15,
          lastQuizDate: daysAgo(1),
          topics: [
            { topicId: 't1', topicName: 'Calculus', mastery: 90, attempts: 6 },
            { topicId: 't2', topicName: 'Trigonometry', mastery: 85, attempts: 5 },
            { topicId: 't3', topicName: 'Coordinate Geometry', mastery: 88, attempts: 4 }
          ]
        },
        {
          subjectId: 'phy',
          subjectName: 'Physics',
          score: 95,
          attempts: 12,
          lastQuizDate: daysAgo(2),
          topics: [
            { topicId: 't4', topicName: 'Mechanics', mastery: 95, attempts: 5 },
            { topicId: 't5', topicName: 'Thermodynamics', mastery: 92, attempts: 4 },
            { topicId: 't6', topicName: 'Optics', mastery: 96, attempts: 3 }
          ]
        },
        {
          subjectId: 'chem',
          subjectName: 'Chemistry',
          score: 91,
          attempts: 10,
          lastQuizDate: daysAgo(3),
          topics: [
            { topicId: 't7', topicName: 'Organic Chemistry', mastery: 88, attempts: 4 },
            { topicId: 't8', topicName: 'Physical Chemistry', mastery: 93, attempts: 3 },
            { topicId: 't9', topicName: 'Inorganic Chemistry', mastery: 90, attempts: 3 }
          ]
        }
      ],
      totalTimeSpent: 3120,
      quizzesTaken: 41,
      streakDays: 21,
      lastActive: daysAgo(0)
    },
    achievements: [
      { id: 'a1', title: 'Physics Champion', description: 'Scored 95%+ in Physics', icon: 'atom', earnedAt: daysAgo(20) },
      { id: 'a2', title: 'Dedicated Learner', description: '14-day login streak', icon: 'award', earnedAt: daysAgo(7) },
      { id: 'a3', title: 'Top Performer', description: 'Ranked #1 in class', icon: 'trophy', earnedAt: daysAgo(5) }
    ],
    activityLog: [
      { date: daysAgo(6), minutesSpent: 60, activity: 'Physics Practice' },
      { date: daysAgo(5), minutesSpent: 75, activity: 'Chemistry Lab' },
      { date: daysAgo(4), minutesSpent: 90, activity: 'Mathematics Quiz' },
      { date: daysAgo(3), minutesSpent: 45, activity: 'Physics Reading' },
      { date: daysAgo(2), minutesSpent: 120, activity: 'Chemistry Quiz' },
      { date: daysAgo(1), minutesSpent: 90, activity: 'Mathematics Practice' },
      { date: daysAgo(0), minutesSpent: 60, activity: 'Physics Quiz' }
    ]
  },
  {
    id: 's3',
    username: 'arjun_singh',
    email: 'arjun.singh@eduverse.com',
    fullName: 'Arjun Singh',
    role: 'student',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=arjun',
    createdAt: daysAgo(80),
    lastLogin: daysAgo(1),
    isActive: true,
    classLevel: 'B.Tech 2nd Year',
    branch: 'CSE',
    rollNumber: 'CSE2021',
    parentEmail: 'parent.arjun@email.com',
    teacherId: 't2',
    enrolledCourses: ['c8', 'c9', 'c10'],
    progress: {
      overallScore: 67,
      subjects: [
        {
          subjectId: 'cs',
          subjectName: 'Computer Science',
          score: 72,
          attempts: 8,
          lastQuizDate: daysAgo(3),
          topics: [
            { topicId: 't1', topicName: 'Data Structures', mastery: 75, attempts: 3 },
            { topicId: 't2', topicName: 'Algorithms', mastery: 68, attempts: 3 },
            { topicId: 't3', topicName: 'OOP', mastery: 72, attempts: 2 }
          ]
        },
        {
          subjectId: 'db',
          subjectName: 'Database Systems',
          score: 65,
          attempts: 6,
          lastQuizDate: daysAgo(5),
          topics: [
            { topicId: 't4', topicName: 'SQL', mastery: 70, attempts: 3 },
            { topicId: 't5', topicName: 'Normalization', mastery: 60, attempts: 2 },
            { topicId: 't6', topicName: 'Transactions', mastery: 62, attempts: 1 }
          ]
        },
        {
          subjectId: 'net',
          subjectName: 'Computer Networks',
          score: 63,
          attempts: 5,
          lastQuizDate: daysAgo(7),
          topics: [
            { topicId: 't7', topicName: 'OSI Model', mastery: 68, attempts: 2 },
            { topicId: 't8', topicName: 'TCP/IP', mastery: 58, attempts: 2 },
            { topicId: 't9', topicName: 'Routing', mastery: 60, attempts: 1 }
          ]
        }
      ],
      totalTimeSpent: 1560,
      quizzesTaken: 19,
      streakDays: 3,
      lastActive: daysAgo(1)
    },
    achievements: [
      { id: 'a1', title: 'First Quiz', description: 'Completed first quiz', icon: 'star', earnedAt: daysAgo(75) }
    ],
    activityLog: [
      { date: daysAgo(6), minutesSpent: 30, activity: 'Coding Practice' },
      { date: daysAgo(5), minutesSpent: 0, activity: 'No Activity' },
      { date: daysAgo(4), minutesSpent: 45, activity: 'Database Quiz' },
      { date: daysAgo(3), minutesSpent: 60, activity: 'CS Reading' },
      { date: daysAgo(2), minutesSpent: 0, activity: 'No Activity' },
      { date: daysAgo(1), minutesSpent: 90, activity: 'Network Lab' },
      { date: daysAgo(0), minutesSpent: 0, activity: 'No Activity' }
    ]
  },
  {
    id: 's4',
    username: 'anjali_gupta',
    email: 'anjali.gupta@eduverse.com',
    fullName: 'Anjali Gupta',
    role: 'student',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=anjali',
    createdAt: daysAgo(88),
    lastLogin: daysAgo(0),
    isActive: true,
    classLevel: '10th Standard',
    rollNumber: '10A015',
    parentEmail: 'parent.anjali@email.com',
    teacherId: 't1',
    enrolledCourses: ['c1', 'c2', 'c3'],
    progress: {
      overallScore: 89,
      subjects: [
        {
          subjectId: 'math',
          subjectName: 'Mathematics',
          score: 94,
          attempts: 14,
          lastQuizDate: daysAgo(1),
          topics: [
            { topicId: 't1', topicName: 'Quadratic Equations', mastery: 95, attempts: 5 },
            { topicId: 't2', topicName: 'Linear Algebra', mastery: 92, attempts: 5 },
            { topicId: 't3', topicName: 'Geometry', mastery: 94, attempts: 4 }
          ]
        },
        {
          subjectId: 'sci',
          subjectName: 'Science',
          score: 86,
          attempts: 10,
          lastQuizDate: daysAgo(2),
          topics: [
            { topicId: 't4', topicName: 'Carbon Compounds', mastery: 82, attempts: 4 },
            { topicId: 't5', topicName: 'Electricity', mastery: 88, attempts: 3 },
            { topicId: 't6', topicName: 'Motion', mastery: 85, attempts: 3 }
          ]
        },
        {
          subjectId: 'soc',
          subjectName: 'Social Studies',
          score: 88,
          attempts: 8,
          lastQuizDate: daysAgo(4),
          topics: [
            { topicId: 't7', topicName: 'Indian History', mastery: 90, attempts: 3 },
            { topicId: 't8', topicName: 'Geography', mastery: 85, attempts: 3 },
            { topicId: 't9', topicName: 'Civics', mastery: 88, attempts: 2 }
          ]
        }
      ],
      totalTimeSpent: 2780,
      quizzesTaken: 35,
      streakDays: 18,
      lastActive: daysAgo(0)
    },
    achievements: [
      { id: 'a1', title: 'Math Champion', description: 'Scored 95%+ in Mathematics', icon: 'calculator', earnedAt: daysAgo(15) },
      { id: 'a2', title: 'Science Star', description: 'Scored 85%+ in Science', icon: 'flask', earnedAt: daysAgo(10) }
    ],
    activityLog: [
      { date: daysAgo(6), minutesSpent: 60, activity: 'Mathematics Quiz' },
      { date: daysAgo(5), minutesSpent: 45, activity: 'Science Reading' },
      { date: daysAgo(4), minutesSpent: 90, activity: 'Social Studies' },
      { date: daysAgo(3), minutesSpent: 75, activity: 'Mathematics Practice' },
      { date: daysAgo(2), minutesSpent: 60, activity: 'Science Quiz' },
      { date: daysAgo(1), minutesSpent: 120, activity: 'Mathematics Quiz' },
      { date: daysAgo(0), minutesSpent: 45, activity: 'Quick Review' }
    ]
  },
  {
    id: 's5',
    username: 'vikram_reddy',
    email: 'vikram.reddy@eduverse.com',
    fullName: 'Vikram Reddy',
    role: 'student',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=vikram',
    createdAt: daysAgo(82),
    lastLogin: daysAgo(2),
    isActive: true,
    classLevel: 'Intermediate 2nd Year',
    stream: 'BiPC',
    rollNumber: 'BiPC205',
    parentEmail: 'parent.vikram@email.com',
    teacherId: 't3',
    enrolledCourses: ['c11', 'c12', 'c13'],
    progress: {
      overallScore: 87,
      subjects: [
        {
          subjectId: 'bio',
          subjectName: 'Biology',
          score: 92,
          attempts: 12,
          lastQuizDate: daysAgo(2),
          topics: [
            { topicId: 't1', topicName: 'Genetics', mastery: 94, attempts: 4 },
            { topicId: 't2', topicName: 'Ecology', mastery: 90, attempts: 4 },
            { topicId: 't3', topicName: 'Human Physiology', mastery: 91, attempts: 4 }
          ]
        },
        {
          subjectId: 'phy',
          subjectName: 'Physics',
          score: 84,
          attempts: 10,
          lastQuizDate: daysAgo(4),
          topics: [
            { topicId: 't4', topicName: 'Electromagnetism', mastery: 85, attempts: 4 },
            { topicId: 't5', topicName: 'Modern Physics', mastery: 82, attempts: 3 },
            { topicId: 't6', topicName: 'Semiconductors', mastery: 84, attempts: 3 }
          ]
        },
        {
          subjectId: 'chem',
          subjectName: 'Chemistry',
          score: 85,
          attempts: 9,
          lastQuizDate: daysAgo(5),
          topics: [
            { topicId: 't7', topicName: 'Biomolecules', mastery: 88, attempts: 3 },
            { topicId: 't8', topicName: 'Polymers', mastery: 82, attempts: 3 },
            { topicId: 't9', topicName: 'Chemistry in Life', mastery: 85, attempts: 3 }
          ]
        }
      ],
      totalTimeSpent: 2450,
      quizzesTaken: 31,
      streakDays: 8,
      lastActive: daysAgo(2)
    },
    achievements: [
      { id: 'a1', title: 'Biology Expert', description: 'Scored 90%+ in Biology', icon: 'dna', earnedAt: daysAgo(12) },
      { id: 'a2', title: 'Consistent Learner', description: '7-day login streak', icon: 'flame', earnedAt: daysAgo(3) }
    ],
    activityLog: [
      { date: daysAgo(6), minutesSpent: 75, activity: 'Biology Reading' },
      { date: daysAgo(5), minutesSpent: 60, activity: 'Chemistry Quiz' },
      { date: daysAgo(4), minutesSpent: 90, activity: 'Physics Practice' },
      { date: daysAgo(3), minutesSpent: 45, activity: 'Biology Quiz' },
      { date: daysAgo(2), minutesSpent: 120, activity: 'Lab Work' },
      { date: daysAgo(1), minutesSpent: 0, activity: 'No Activity' },
      { date: daysAgo(0), minutesSpent: 0, activity: 'No Activity' }
    ]
  },
  {
    id: 's6',
    username: 'neha_gupta',
    email: 'neha.gupta@eduverse.com',
    fullName: 'Neha Gupta',
    role: 'student',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=neha',
    createdAt: daysAgo(78),
    lastLogin: daysAgo(1),
    isActive: true,
    classLevel: '10th Standard',
    rollNumber: '10A022',
    parentEmail: 'parent.neha@email.com',
    teacherId: 't1',
    enrolledCourses: ['c1', 'c2', 'c3'],
    progress: {
      overallScore: 86,
      subjects: [
        {
          subjectId: 'math',
          subjectName: 'Mathematics',
          score: 88,
          attempts: 11,
          lastQuizDate: daysAgo(3),
          topics: [
            { topicId: 't1', topicName: 'Quadratic Equations', mastery: 85, attempts: 4 },
            { topicId: 't2', topicName: 'Linear Algebra', mastery: 90, attempts: 4 },
            { topicId: 't3', topicName: 'Geometry', mastery: 88, attempts: 3 }
          ]
        },
        {
          subjectId: 'sci',
          subjectName: 'Science',
          score: 84,
          attempts: 9,
          lastQuizDate: daysAgo(5),
          topics: [
            { topicId: 't4', topicName: 'Carbon Compounds', mastery: 80, attempts: 3 },
            { topicId: 't5', topicName: 'Electricity', mastery: 86, attempts: 3 },
            { topicId: 't6', topicName: 'Motion', mastery: 85, attempts: 3 }
          ]
        },
        {
          subjectId: 'soc',
          subjectName: 'Social Studies',
          score: 87,
          attempts: 7,
          lastQuizDate: daysAgo(6),
          topics: [
            { topicId: 't7', topicName: 'Indian History', mastery: 88, attempts: 3 },
            { topicId: 't8', topicName: 'Geography', mastery: 85, attempts: 2 },
            { topicId: 't9', topicName: 'Civics', mastery: 87, attempts: 2 }
          ]
        }
      ],
      totalTimeSpent: 2100,
      quizzesTaken: 27,
      streakDays: 10,
      lastActive: daysAgo(1)
    },
    achievements: [
      { id: 'a1', title: 'Math Star', description: 'Scored 85%+ in Mathematics', icon: 'star', earnedAt: daysAgo(14) },
      { id: 'a2', title: 'Regular Learner', description: '5-day login streak', icon: 'calendar', earnedAt: daysAgo(5) }
    ],
    activityLog: [
      { date: daysAgo(6), minutesSpent: 45, activity: 'Mathematics Practice' },
      { date: daysAgo(5), minutesSpent: 60, activity: 'Science Quiz' },
      { date: daysAgo(4), minutesSpent: 30, activity: 'Social Studies' },
      { date: daysAgo(3), minutesSpent: 90, activity: 'Mathematics Quiz' },
      { date: daysAgo(2), minutesSpent: 45, activity: 'Science Reading' },
      { date: daysAgo(1), minutesSpent: 75, activity: 'Revision' },
      { date: daysAgo(0), minutesSpent: 0, activity: 'No Activity' }
    ]
  },
  {
    id: 's7',
    username: 'arjun_kumar',
    email: 'arjun.kumar@eduverse.com',
    fullName: 'Arjun Kumar',
    role: 'student',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=arjunk',
    createdAt: daysAgo(70),
    lastLogin: daysAgo(5),
    isActive: true,
    classLevel: '10th Standard',
    rollNumber: '10A031',
    parentEmail: 'parent.arjunk@email.com',
    teacherId: 't1',
    enrolledCourses: ['c1', 'c2'],
    progress: {
      overallScore: 45,
      subjects: [
        {
          subjectId: 'math',
          subjectName: 'Mathematics',
          score: 42,
          attempts: 6,
          lastQuizDate: daysAgo(10),
          topics: [
            { topicId: 't1', topicName: 'Quadratic Equations', mastery: 35, attempts: 3 },
            { topicId: 't2', topicName: 'Linear Algebra', mastery: 45, attempts: 2 },
            { topicId: 't3', topicName: 'Geometry', mastery: 48, attempts: 1 }
          ]
        },
        {
          subjectId: 'sci',
          subjectName: 'Science',
          score: 48,
          attempts: 5,
          lastQuizDate: daysAgo(12),
          topics: [
            { topicId: 't4', topicName: 'Carbon Compounds', mastery: 42, attempts: 2 },
            { topicId: 't5', topicName: 'Electricity', mastery: 50, attempts: 2 },
            { topicId: 't6', topicName: 'Motion', mastery: 52, attempts: 1 }
          ]
        }
      ],
      totalTimeSpent: 680,
      quizzesTaken: 11,
      streakDays: 0,
      lastActive: daysAgo(5)
    },
    achievements: [],
    activityLog: [
      { date: daysAgo(6), minutesSpent: 0, activity: 'No Activity' },
      { date: daysAgo(5), minutesSpent: 30, activity: 'Mathematics Quiz' },
      { date: daysAgo(4), minutesSpent: 0, activity: 'No Activity' },
      { date: daysAgo(3), minutesSpent: 0, activity: 'No Activity' },
      { date: daysAgo(2), minutesSpent: 0, activity: 'No Activity' },
      { date: daysAgo(1), minutesSpent: 0, activity: 'No Activity' },
      { date: daysAgo(0), minutesSpent: 0, activity: 'No Activity' }
    ]
  },
  {
    id: 's8',
    username: 'ravi_teja',
    email: 'ravi.teja@eduverse.com',
    fullName: 'Ravi Teja',
    role: 'student',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=ravi',
    createdAt: daysAgo(75),
    lastLogin: daysAgo(3),
    isActive: true,
    classLevel: '10th Standard',
    rollNumber: '10A028',
    parentEmail: 'parent.ravi@email.com',
    teacherId: 't1',
    enrolledCourses: ['c1', 'c2', 'c3'],
    progress: {
      overallScore: 52,
      subjects: [
        {
          subjectId: 'math',
          subjectName: 'Mathematics',
          score: 50,
          attempts: 7,
          lastQuizDate: daysAgo(8),
          topics: [
            { topicId: 't1', topicName: 'Quadratic Equations', mastery: 45, attempts: 3 },
            { topicId: 't2', topicName: 'Linear Algebra', mastery: 52, attempts: 2 },
            { topicId: 't3', topicName: 'Geometry', mastery: 55, attempts: 2 }
          ]
        },
        {
          subjectId: 'sci',
          subjectName: 'Science',
          score: 54,
          attempts: 6,
          lastQuizDate: daysAgo(10),
          topics: [
            { topicId: 't4', topicName: 'Carbon Compounds', mastery: 48, attempts: 2 },
            { topicId: 't5', topicName: 'Electricity', mastery: 56, attempts: 2 },
            { topicId: 't6', topicName: 'Motion', mastery: 58, attempts: 2 }
          ]
        }
      ],
      totalTimeSpent: 920,
      quizzesTaken: 13,
      streakDays: 1,
      lastActive: daysAgo(3)
    },
    achievements: [],
    activityLog: [
      { date: daysAgo(6), minutesSpent: 0, activity: 'No Activity' },
      { date: daysAgo(5), minutesSpent: 0, activity: 'No Activity' },
      { date: daysAgo(4), minutesSpent: 0, activity: 'No Activity' },
      { date: daysAgo(3), minutesSpent: 45, activity: 'Mathematics Quiz' },
      { date: daysAgo(2), minutesSpent: 0, activity: 'No Activity' },
      { date: daysAgo(1), minutesSpent: 0, activity: 'No Activity' },
      { date: daysAgo(0), minutesSpent: 0, activity: 'No Activity' }
    ]
  }
];

// Sample Teachers
export const mockTeachers: Teacher[] = [
  {
    id: 't1',
    username: 'dr_sharma',
    email: 'dr.sharma@eduverse.com',
    fullName: 'Dr. Rajesh Sharma',
    role: 'teacher',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=drsharma',
    createdAt: daysAgo(180),
    lastLogin: daysAgo(0),
    isActive: true,
    qualification: 'Ph.D. in Mathematics',
    specialization: 'Mathematics, Science',
    joiningDate: daysAgo(180),
    isApproved: true,
    monitoredStudents: ['s1', 's2', 's4', 's6', 's7', 's8'],
    classes: ['10th Standard', 'Intermediate 1st Year']
  },
  {
    id: 't2',
    username: 'prof_gupta',
    email: 'prof.gupta@eduverse.com',
    fullName: 'Prof. Priya Gupta',
    role: 'teacher',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=profgupta',
    createdAt: daysAgo(150),
    lastLogin: daysAgo(1),
    isActive: true,
    qualification: 'M.Tech in Computer Science',
    specialization: 'Computer Science, Programming',
    joiningDate: daysAgo(150),
    isApproved: true,
    monitoredStudents: ['s3'],
    classes: ['B.Tech 1st Year', 'B.Tech 2nd Year']
  },
  {
    id: 't3',
    username: 'dr_reddy',
    email: 'dr.reddy@eduverse.com',
    fullName: 'Dr. Lakshmi Reddy',
    role: 'teacher',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=drreddy',
    createdAt: daysAgo(120),
    lastLogin: daysAgo(2),
    isActive: true,
    qualification: 'Ph.D. in Biology',
    specialization: 'Biology, Chemistry',
    joiningDate: daysAgo(120),
    isApproved: true,
    monitoredStudents: ['s5'],
    classes: ['Intermediate 2nd Year']
  }
];

// Sample Admin
export const mockAdmin: User = {
  id: 'a1',
  username: 'admin',
  email: 'admin@eduverse.com',
  fullName: 'System Administrator',
  role: 'admin',
  avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=admin',
  createdAt: daysAgo(365),
  lastLogin: daysAgo(0),
  isActive: true
};

// Sample Courses
export const mockCourses: Course[] = [
  {
    id: 'c1',
    title: 'Mathematics - 10th Standard',
    description: 'Complete mathematics curriculum for 10th standard including algebra, geometry, and trigonometry.',
    thumbnail: 'https://images.unsplash.com/photo-1635070041078-e363dbe005cb?w=400',
    level: '10th Standard',
    subject: 'Mathematics',
    chapters: [
      { id: 'ch1', title: 'Real Numbers', description: 'Understanding real numbers and their properties', order: 1, content: 'Real numbers include rational and irrational numbers...', duration: 45, isCompleted: true },
      { id: 'ch2', title: 'Polynomials', description: 'Algebraic expressions and polynomial operations', order: 2, content: 'Polynomials are expressions consisting of variables...', duration: 50, isCompleted: true },
      { id: 'ch3', title: 'Quadratic Equations', description: 'Solving quadratic equations and applications', order: 3, content: 'Quadratic equations are second-degree polynomials...', duration: 60, isCompleted: false },
      { id: 'ch4', title: 'Arithmetic Progressions', description: 'Sequences and series', order: 4, content: 'An arithmetic progression is a sequence...', duration: 40, isCompleted: false },
      { id: 'ch5', title: 'Coordinate Geometry', description: 'Graphs and coordinate systems', order: 5, content: 'Coordinate geometry connects algebra and geometry...', duration: 55, isCompleted: false }
    ],
    resources: [
      { id: 'r1', title: 'Formula Sheet', type: 'pdf', url: '/resources/math-formulas.pdf', uploadedAt: daysAgo(30) },
      { id: 'r2', title: 'Practice Problems', type: 'doc', url: '/resources/math-problems.docx', uploadedAt: daysAgo(25) }
    ],
    enrolledCount: 156,
    rating: 4.7,
    createdAt: daysAgo(60)
  },
  {
    id: 'c2',
    title: 'Science - 10th Standard',
    description: 'Physics, Chemistry, and Biology fundamentals for 10th standard.',
    thumbnail: 'https://images.unsplash.com/photo-1532094349884-543bc11b234d?w=400',
    level: '10th Standard',
    subject: 'Science',
    chapters: [
      { id: 'ch6', title: 'Chemical Reactions', description: 'Types of chemical reactions', order: 1, content: 'Chemical reactions involve transformation...', duration: 50, isCompleted: true },
      { id: 'ch7', title: 'Acids, Bases and Salts', description: 'pH scale and chemical properties', order: 2, content: 'Acids and bases are fundamental...', duration: 45, isCompleted: true },
      { id: 'ch8', title: 'Carbon Compounds', description: 'Organic chemistry basics', order: 3, content: 'Carbon compounds form the basis...', duration: 65, isCompleted: false },
      { id: 'ch9', title: 'Electricity', description: 'Electric circuits and Ohm\'s law', order: 4, content: 'Electricity is the flow of electrons...', duration: 55, isCompleted: false },
      { id: 'ch10', title: 'Magnetic Effects', description: 'Magnetism and electromagnetism', order: 5, content: 'Magnetic effects of electric current...', duration: 50, isCompleted: false }
    ],
    resources: [
      { id: 'r3', title: 'Lab Manual', type: 'pdf', url: '/resources/science-lab.pdf', uploadedAt: daysAgo(28) }
    ],
    enrolledCount: 142,
    rating: 4.5,
    createdAt: daysAgo(58)
  },
  {
    id: 'c3',
    title: 'Social Studies - 10th Standard',
    description: 'History, Geography, and Civics for 10th standard.',
    thumbnail: 'https://images.unsplash.com/photo-1461360370896-922624d12aa1?w=400',
    level: '10th Standard',
    subject: 'Social Studies',
    chapters: [
      { id: 'ch11', title: 'Rise of Nationalism', description: 'Indian freedom movement', order: 1, content: 'The rise of nationalism in India...', duration: 60, isCompleted: true },
      { id: 'ch12', title: 'Resources and Development', description: 'Natural resources', order: 2, content: 'Resources are essential for development...', duration: 45, isCompleted: false },
      { id: 'ch13', title: 'Democracy', description: 'Political systems', order: 3, content: 'Democracy is a form of government...', duration: 50, isCompleted: false }
    ],
    resources: [
      { id: 'r4', title: 'History Timeline', type: 'pdf', url: '/resources/history-timeline.pdf', uploadedAt: daysAgo(20) }
    ],
    enrolledCount: 128,
    rating: 4.3,
    createdAt: daysAgo(55)
  },
  {
    id: 'c4',
    title: 'English - 10th Standard',
    description: 'English language and literature for 10th standard.',
    thumbnail: 'https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?w=400',
    level: '10th Standard',
    subject: 'English',
    chapters: [
      { id: 'ch14', title: 'Reading Comprehension', description: 'Understanding texts', order: 1, content: 'Reading comprehension is the ability...', duration: 40, isCompleted: true },
      { id: 'ch15', title: 'Grammar', description: 'English grammar rules', order: 2, content: 'Grammar forms the foundation...', duration: 50, isCompleted: false },
      { id: 'ch16', title: 'Writing Skills', description: 'Essay and letter writing', order: 3, content: 'Writing skills are essential...', duration: 45, isCompleted: false }
    ],
    resources: [
      { id: 'r5', title: 'Grammar Guide', type: 'pdf', url: '/resources/grammar-guide.pdf', uploadedAt: daysAgo(22) }
    ],
    enrolledCount: 135,
    rating: 4.4,
    createdAt: daysAgo(52)
  },
  {
    id: 'c5',
    title: 'Mathematics - Intermediate 1st Year',
    description: 'Advanced mathematics for MPC stream.',
    thumbnail: 'https://images.unsplash.com/photo-1596495577886-d920f1fb7238?w=400',
    level: 'Intermediate 1st Year',
    stream: 'MPC',
    subject: 'Mathematics',
    chapters: [
      { id: 'ch17', title: 'Functions', description: 'Types and properties of functions', order: 1, content: 'Functions are relations...', duration: 55, isCompleted: true },
      { id: 'ch18', title: 'Limits and Continuity', description: 'Calculus fundamentals', order: 2, content: 'Limits describe the behavior...', duration: 65, isCompleted: true },
      { id: 'ch19', title: 'Differentiation', description: 'Derivatives and applications', order: 3, content: 'Differentiation is the process...', duration: 70, isCompleted: false },
      { id: 'ch20', title: 'Integration', description: 'Integral calculus', order: 4, content: 'Integration is the reverse...', duration: 75, isCompleted: false }
    ],
    resources: [
      { id: 'r6', title: 'Calculus Notes', type: 'pdf', url: '/resources/calculus-notes.pdf', uploadedAt: daysAgo(18) }
    ],
    enrolledCount: 89,
    rating: 4.6,
    createdAt: daysAgo(50)
  },
  {
    id: 'c6',
    title: 'Physics - Intermediate 1st Year',
    description: 'Mechanics, thermodynamics, and waves.',
    thumbnail: 'https://images.unsplash.com/photo-1636466497217-26a8cbeaf0aa?w=400',
    level: 'Intermediate 1st Year',
    stream: 'MPC',
    subject: 'Physics',
    chapters: [
      { id: 'ch21', title: 'Units and Measurements', description: 'Physical quantities', order: 1, content: 'Physics is about measurement...', duration: 45, isCompleted: true },
      { id: 'ch22', title: 'Motion in a Straight Line', description: 'Kinematics', order: 2, content: 'Motion is a change in position...', duration: 55, isCompleted: true },
      { id: 'ch23', title: 'Laws of Motion', description: 'Newton\'s laws', order: 3, content: 'Newton\'s laws describe motion...', duration: 60, isCompleted: true },
      { id: 'ch24', title: 'Work, Energy and Power', description: 'Energy concepts', order: 4, content: 'Work and energy are related...', duration: 50, isCompleted: false }
    ],
    resources: [
      { id: 'r7', title: 'Physics Experiments', type: 'pdf', url: '/resources/physics-exp.pdf', uploadedAt: daysAgo(15) }
    ],
    enrolledCount: 92,
    rating: 4.8,
    createdAt: daysAgo(48)
  },
  {
    id: 'c7',
    title: 'Chemistry - Intermediate 1st Year',
    description: 'Atomic structure, chemical bonding, and thermodynamics.',
    thumbnail: 'https://images.unsplash.com/photo-1603126857599-f6e157fa2fe6?w=400',
    level: 'Intermediate 1st Year',
    stream: 'MPC',
    subject: 'Chemistry',
    chapters: [
      { id: 'ch25', title: 'Atomic Structure', description: 'Structure of atom', order: 1, content: 'Atoms are the building blocks...', duration: 55, isCompleted: true },
      { id: 'ch26', title: 'Chemical Bonding', description: 'Types of bonds', order: 2, content: 'Chemical bonds hold atoms...', duration: 60, isCompleted: true },
      { id: 'ch27', title: 'Thermodynamics', description: 'Energy changes', order: 3, content: 'Thermodynamics studies energy...', duration: 65, isCompleted: false }
    ],
    resources: [
      { id: 'r8', title: 'Periodic Table', type: 'pdf', url: '/resources/periodic-table.pdf', uploadedAt: daysAgo(12) }
    ],
    enrolledCount: 85,
    rating: 4.5,
    createdAt: daysAgo(45)
  },
  {
    id: 'c8',
    title: 'Data Structures & Algorithms',
    description: 'Core computer science concepts for B.Tech.',
    thumbnail: 'https://images.unsplash.com/photo-1516116216624-53e697fedbea?w=400',
    level: 'B.Tech 2nd Year',
    branch: 'CSE',
    subject: 'Computer Science',
    chapters: [
      { id: 'ch28', title: 'Arrays and Linked Lists', description: 'Linear data structures', order: 1, content: 'Arrays and linked lists store data...', duration: 70, isCompleted: true },
      { id: 'ch29', title: 'Stacks and Queues', description: 'Abstract data types', order: 2, content: 'Stacks follow LIFO...', duration: 65, isCompleted: true },
      { id: 'ch30', title: 'Trees', description: 'Hierarchical data structures', order: 3, content: 'Trees are hierarchical...', duration: 80, isCompleted: false },
      { id: 'ch31', title: 'Graphs', description: 'Graph algorithms', order: 4, content: 'Graphs represent connections...', duration: 85, isCompleted: false },
      { id: 'ch32', title: 'Sorting Algorithms', description: 'Comparison and non-comparison sorts', order: 5, content: 'Sorting arranges data...', duration: 75, isCompleted: false }
    ],
    resources: [
      { id: 'r9', title: 'Algorithm Cheat Sheet', type: 'pdf', url: '/resources/algo-cheatsheet.pdf', uploadedAt: daysAgo(10) },
      { id: 'r10', title: 'Code Repository', type: 'link', url: 'https://github.com/eduverse/dsa', uploadedAt: daysAgo(8) }
    ],
    enrolledCount: 120,
    rating: 4.7,
    createdAt: daysAgo(40)
  },
  {
    id: 'c9',
    title: 'Database Management Systems',
    description: 'SQL, normalization, and transaction management.',
    thumbnail: 'https://images.unsplash.com/photo-1544383835-bda2bc66a55d?w=400',
    level: 'B.Tech 2nd Year',
    branch: 'CSE',
    subject: 'Database Systems',
    chapters: [
      { id: 'ch33', title: 'Introduction to DBMS', description: 'Database concepts', order: 1, content: 'DBMS manages data...', duration: 50, isCompleted: true },
      { id: 'ch34', title: 'SQL', description: 'Structured Query Language', order: 2, content: 'SQL is used to query...', duration: 70, isCompleted: true },
      { id: 'ch35', title: 'Normalization', description: 'Database design', order: 3, content: 'Normalization reduces redundancy...', duration: 65, isCompleted: false },
      { id: 'ch36', title: 'Transactions', description: 'ACID properties', order: 4, content: 'Transactions ensure integrity...', duration: 60, isCompleted: false }
    ],
    resources: [
      { id: 'r11', title: 'SQL Reference', type: 'pdf', url: '/resources/sql-ref.pdf', uploadedAt: daysAgo(7) }
    ],
    enrolledCount: 115,
    rating: 4.6,
    createdAt: daysAgo(38)
  },
  {
    id: 'c10',
    title: 'Computer Networks',
    description: 'Network protocols, OSI model, and TCP/IP.',
    thumbnail: 'https://images.unsplash.com/photo-1544197150-b99a580bb7a8?w=400',
    level: 'B.Tech 2nd Year',
    branch: 'CSE',
    subject: 'Computer Networks',
    chapters: [
      { id: 'ch37', title: 'Network Fundamentals', description: 'Introduction to networks', order: 1, content: 'Networks connect devices...', duration: 55, isCompleted: true },
      { id: 'ch38', title: 'OSI Model', description: 'Seven layers of networking', order: 2, content: 'OSI model standardizes...', duration: 60, isCompleted: true },
      { id: 'ch39', title: 'TCP/IP Protocol', description: 'Internet protocol suite', order: 3, content: 'TCP/IP powers the internet...', duration: 70, isCompleted: false },
      { id: 'ch40', title: 'Routing', description: 'Network routing algorithms', order: 4, content: 'Routing directs traffic...', duration: 65, isCompleted: false }
    ],
    resources: [
      { id: 'r12', title: 'Network Diagrams', type: 'pdf', url: '/resources/network-diagrams.pdf', uploadedAt: daysAgo(5) }
    ],
    enrolledCount: 108,
    rating: 4.4,
    createdAt: daysAgo(35)
  }
];

// Sample Quizzes
export const mockQuizzes: Quiz[] = [
  {
    id: 'q1',
    title: 'Quadratic Equations Quiz',
    description: 'Test your understanding of quadratic equations',
    courseId: 'c1',
    chapterId: 'ch3',
    timeLimit: 20,
    totalMarks: 50,
    difficulty: 'medium',
    questions: [
      {
        id: 'ques1',
        type: 'mcq',
        question: 'What is the standard form of a quadratic equation?',
        options: ['ax + b = 0', 'ax² + bx + c = 0', 'ax³ + bx² + cx + d = 0', 'y = mx + c'],
        correctAnswer: 1,
        explanation: 'A quadratic equation has the form ax² + bx + c = 0 where a ≠ 0.',
        marks: 5
      },
      {
        id: 'ques2',
        type: 'mcq',
        question: 'If x² - 5x + 6 = 0, what are the roots?',
        options: ['2 and 3', '1 and 6', '-2 and -3', '-1 and -6'],
        correctAnswer: 0,
        explanation: 'Factoring: (x-2)(x-3) = 0, so x = 2 or x = 3.',
        marks: 5
      },
      {
        id: 'ques3',
        type: 'mcq',
        question: 'What is the discriminant of x² + 4x + 4 = 0?',
        options: ['0', '8', '16', '-16'],
        correctAnswer: 0,
        explanation: 'Discriminant = b² - 4ac = 16 - 16 = 0.',
        marks: 5
      }
    ]
  },
  {
    id: 'q2',
    title: 'Carbon Compounds Quiz',
    description: 'Test your knowledge of organic chemistry basics',
    courseId: 'c2',
    chapterId: 'ch8',
    timeLimit: 25,
    totalMarks: 50,
    difficulty: 'hard',
    questions: [
      {
        id: 'ques4',
        type: 'mcq',
        question: 'What is the general formula for alkanes?',
        options: ['CnH2n', 'CnH2n+2', 'CnH2n-2', 'CnHn'],
        correctAnswer: 1,
        explanation: 'Alkanes have the general formula CnH2n+2.',
        marks: 5
      },
      {
        id: 'ques5',
        type: 'mcq',
        question: 'Which bond is present in saturated hydrocarbons?',
        options: ['Single bonds only', 'Double bonds', 'Triple bonds', 'Both single and double'],
        correctAnswer: 0,
        explanation: 'Saturated hydrocarbons contain only single covalent bonds.',
        marks: 5
      }
    ]
  },
  {
    id: 'q3',
    title: 'Data Structures Basics',
    description: 'Test your understanding of basic data structures',
    courseId: 'c8',
    chapterId: 'ch28',
    timeLimit: 30,
    totalMarks: 60,
    difficulty: 'medium',
    questions: [
      {
        id: 'ques6',
        type: 'mcq',
        question: 'What is the time complexity of accessing an array element by index?',
        options: ['O(1)', 'O(n)', 'O(log n)', 'O(n²)'],
        correctAnswer: 0,
        explanation: 'Array access by index is O(1) due to contiguous memory.',
        marks: 10
      },
      {
        id: 'ques7',
        type: 'mcq',
        question: 'Which data structure follows LIFO?',
        options: ['Queue', 'Stack', 'Linked List', 'Tree'],
        correctAnswer: 1,
        explanation: 'Stack follows Last In First Out (LIFO) principle.',
        marks: 10
      }
    ]
  }
];

// Sample Quiz Attempts
export const mockQuizAttempts: QuizAttempt[] = [
  {
    id: 'qa1',
    quizId: 'q1',
    studentId: 's1',
    score: 45,
    totalMarks: 50,
    percentage: 90,
    timeTaken: 900,
    answers: { ques1: 1, ques2: 0, ques3: 0 },
    submittedAt: daysAgo(2)
  },
  {
    id: 'qa2',
    quizId: 'q2',
    studentId: 's1',
    score: 28,
    totalMarks: 50,
    percentage: 56,
    timeTaken: 1200,
    answers: { ques4: 1, ques5: 0 },
    submittedAt: daysAgo(10)
  },
  {
    id: 'qa3',
    quizId: 'q1',
    studentId: 's2',
    score: 48,
    totalMarks: 50,
    percentage: 96,
    timeTaken: 850,
    answers: { ques1: 1, ques2: 0, ques3: 0 },
    submittedAt: daysAgo(1)
  }
];

// Sample Career Paths
export const mockCareerPaths: CareerPath[] = [
  {
    id: 'cp1',
    title: 'Software Engineer',
    description: 'Design, develop, and maintain software applications and systems.',
    category: 'Technology',
    requiredSkills: [
      { id: 'sk1', name: 'Programming (Python/Java/C++)', level: 'advanced', category: 'Technical' },
      { id: 'sk2', name: 'Data Structures & Algorithms', level: 'advanced', category: 'Technical' },
      { id: 'sk3', name: 'Problem Solving', level: 'advanced', category: 'Soft Skills' },
      { id: 'sk4', name: 'Version Control (Git)', level: 'intermediate', category: 'Technical' }
    ],
    averageSalary: '$80,000 - $150,000',
    growthOutlook: '22% growth expected (Much faster than average)',
    roadmap: [
      { id: 'r1', title: 'Learn Programming Basics', description: 'Master one programming language', order: 1, dependencies: [], resources: ['Online courses', 'Practice problems'], estimatedTime: '3 months' },
      { id: 'r2', title: 'Data Structures', description: 'Learn arrays, linked lists, stacks, queues', order: 2, dependencies: ['r1'], resources: ['DSA courses', 'LeetCode'], estimatedTime: '2 months' },
      { id: 'r3', title: 'Algorithms', description: 'Sorting, searching, dynamic programming', order: 3, dependencies: ['r2'], resources: ['Algorithm books', 'Coding platforms'], estimatedTime: '3 months' },
      { id: 'r4', title: 'Build Projects', description: 'Create real-world applications', order: 4, dependencies: ['r1', 'r2'], resources: ['GitHub', 'Portfolio'], estimatedTime: '2 months' },
      { id: 'r5', title: 'Internship/Job', description: 'Gain professional experience', order: 5, dependencies: ['r3', 'r4'], resources: ['Job portals', 'Networking'], estimatedTime: 'Ongoing' }
    ]
  },
  {
    id: 'cp2',
    title: 'Data Scientist',
    description: 'Analyze complex data to help organizations make better decisions.',
    category: 'Technology',
    requiredSkills: [
      { id: 'sk5', name: 'Python/R Programming', level: 'advanced', category: 'Technical' },
      { id: 'sk6', name: 'Statistics & Mathematics', level: 'advanced', category: 'Technical' },
      { id: 'sk7', name: 'Machine Learning', level: 'intermediate', category: 'Technical' },
      { id: 'sk8', name: 'Data Visualization', level: 'intermediate', category: 'Technical' }
    ],
    averageSalary: '$95,000 - $165,000',
    growthOutlook: '35% growth expected (Much faster than average)',
    roadmap: [
      { id: 'r6', title: 'Learn Python', description: 'Master Python programming', order: 1, dependencies: [], resources: ['Python courses'], estimatedTime: '2 months' },
      { id: 'r7', title: 'Statistics Fundamentals', description: 'Probability, distributions, hypothesis testing', order: 2, dependencies: [], resources: ['Statistics courses'], estimatedTime: '2 months' },
      { id: 'r8', title: 'Data Analysis', description: 'Pandas, NumPy, data cleaning', order: 3, dependencies: ['r6', 'r7'], resources: ['Data analysis courses'], estimatedTime: '2 months' },
      { id: 'r9', title: 'Machine Learning', description: 'Supervised and unsupervised learning', order: 4, dependencies: ['r8'], resources: ['ML courses', 'Kaggle'], estimatedTime: '3 months' },
      { id: 'r10', title: 'Deep Learning', description: 'Neural networks, TensorFlow/PyTorch', order: 5, dependencies: ['r9'], resources: ['DL specialization'], estimatedTime: '3 months' }
    ]
  },
  {
    id: 'cp3',
    title: 'Doctor (MBBS)',
    description: 'Diagnose and treat illnesses, injuries, and other health problems.',
    category: 'Healthcare',
    requiredSkills: [
      { id: 'sk9', name: 'Biology & Chemistry', level: 'advanced', category: 'Academic' },
      { id: 'sk10', name: 'Anatomy & Physiology', level: 'advanced', category: 'Medical' },
      { id: 'sk11', name: 'Patient Care', level: 'advanced', category: 'Clinical' },
      { id: 'sk12', name: 'Critical Thinking', level: 'advanced', category: 'Soft Skills' }
    ],
    averageSalary: '$200,000 - $400,000',
    growthOutlook: '3% growth expected',
    roadmap: [
      { id: 'r11', title: 'Complete 10+2 (BiPC)', description: 'Biology, Physics, Chemistry', order: 1, dependencies: [], resources: ['NCERT textbooks'], estimatedTime: '2 years' },
      { id: 'r12', title: 'NEET Preparation', description: 'Medical entrance exam', order: 2, dependencies: ['r11'], resources: ['NEET coaching'], estimatedTime: '1 year' },
      { id: 'r13', title: 'MBBS Degree', description: '5.5 year medical program', order: 3, dependencies: ['r12'], resources: ['Medical college'], estimatedTime: '5.5 years' },
      { id: 'r14', title: 'Internship', description: 'Compulsory rotating internship', order: 4, dependencies: ['r13'], resources: ['Hospital'], estimatedTime: '1 year' },
      { id: 'r15', title: 'Specialization (MD/MS)', description: 'Post-graduation', order: 5, dependencies: ['r14'], resources: ['PG entrance'], estimatedTime: '3 years' }
    ]
  }
];

// Sample Chat Rooms
export const mockChatRooms: ChatRoom[] = [
  {
    id: 'cr1',
    name: 'Global Chat',
    description: 'Connect with all EduVerse students',
    type: 'global',
    members: ['s1', 's2', 's3', 's4', 's5', 's6'],
    messageCount: 1256
  },
  {
    id: 'cr2',
    name: 'Mathematics Discussion',
    description: 'Discuss math problems and concepts',
    type: 'subject',
    subject: 'Mathematics',
    members: ['s1', 's2', 's4', 's6'],
    messageCount: 432
  },
  {
    id: 'cr3',
    name: 'Physics Forum',
    description: 'Physics problems and theory discussion',
    type: 'subject',
    subject: 'Physics',
    members: ['s2', 's5'],
    messageCount: 298
  },
  {
    id: 'cr4',
    name: 'Programming Hub',
    description: 'Code, debug, and learn together',
    type: 'subject',
    subject: 'Computer Science',
    members: ['s3'],
    messageCount: 567
  },
  {
    id: 'cr5',
    name: 'Study Group Alpha',
    description: 'Private study group for 10th standard',
    type: 'group',
    members: ['s1', 's4', 's6'],
    messageCount: 89
  }
];

// Sample Chat Messages
export const mockChatMessages: Record<string, { id: string; senderId: string; senderName: string; content: string; timestamp: Date }[]> = {
  cr1: [
    { id: 'm1', senderId: 's1', senderName: 'Rahul Sharma', content: 'Hey everyone! How is your preparation going?', timestamp: daysAgo(0) },
    { id: 'm2', senderId: 's2', senderName: 'Priya Patel', content: 'Going great! Just finished the calculus module.', timestamp: daysAgo(0) },
    { id: 'm3', senderId: 's4', senderName: 'Anjali Gupta', content: 'Can someone help me with quadratic equations?', timestamp: daysAgo(0) },
    { id: 'm4', senderId: 's2', senderName: 'Priya Patel', content: 'Sure Anjali! What specifically are you stuck on?', timestamp: daysAgo(0) }
  ],
  cr2: [
    { id: 'm5', senderId: 's1', senderName: 'Rahul Sharma', content: 'Has anyone solved problem 5 from the assignment?', timestamp: daysAgo(1) },
    { id: 'm6', senderId: 's6', senderName: 'Neha Gupta', content: 'Yes, I got x = 3 and x = -2', timestamp: daysAgo(1) },
    { id: 'm7', senderId: 's4', senderName: 'Anjali Gupta', content: 'Thanks Neha! I was getting the same.', timestamp: daysAgo(1) }
  ],
  cr4: [
    { id: 'm8', senderId: 's3', senderName: 'Arjun Singh', content: 'What is the time complexity of binary search?', timestamp: daysAgo(2) },
    { id: 'm9', senderId: 's3', senderName: 'Arjun Singh', content: 'I think it is O(log n)', timestamp: daysAgo(2) }
  ]
};

// Sample Forum Posts
export const mockForumPosts: ForumPost[] = [
  {
    id: 'fp1',
    title: 'Best resources for learning Calculus?',
    content: 'I am looking for good online resources to learn calculus. Any recommendations?',
    authorId: 's2',
    authorName: 'Priya Patel',
    category: 'Mathematics',
    tags: ['calculus', 'resources', 'learning'],
    upvotes: 15,
    replies: [
      { id: 'fr1', content: 'Khan Academy has excellent calculus courses!', authorId: 's1', authorName: 'Rahul Sharma', upvotes: 8, createdAt: daysAgo(1) },
      { id: 'fr2', content: 'Try MIT OpenCourseWare for advanced topics.', authorId: 's4', authorName: 'Anjali Gupta', upvotes: 5, createdAt: daysAgo(1) }
    ],
    createdAt: daysAgo(2)
  },
  {
    id: 'fp2',
    title: 'Tips for NEET preparation',
    content: 'What are some effective strategies for NEET exam preparation?',
    authorId: 's5',
    authorName: 'Vikram Reddy',
    category: 'Exams',
    tags: ['neet', 'preparation', 'biology'],
    upvotes: 23,
    replies: [
      { id: 'fr3', content: 'Focus on NCERT textbooks first, then move to reference books.', authorId: 's2', authorName: 'Priya Patel', upvotes: 12, createdAt: daysAgo(1) }
    ],
    createdAt: daysAgo(3)
  },
  {
    id: 'fp3',
    title: 'How to improve coding skills?',
    content: 'I want to become a better programmer. What should I practice?',
    authorId: 's3',
    authorName: 'Arjun Singh',
    category: 'Programming',
    tags: ['coding', 'programming', 'practice'],
    upvotes: 18,
    replies: [
      { id: 'fr4', content: 'Solve problems on LeetCode and HackerRank daily.', authorId: 's1', authorName: 'Rahul Sharma', upvotes: 10, createdAt: daysAgo(1) },
      { id: 'fr5', content: 'Build projects to apply what you learn.', authorId: 's4', authorName: 'Anjali Gupta', upvotes: 7, createdAt: daysAgo(0) }
    ],
    createdAt: daysAgo(2)
  }
];

// Sample Class Analytics
export const mockClassAnalytics: ClassAnalytics = {
  classId: '10A',
  className: '10th Standard - Section A',
  totalStudents: 45,
  averageScore: 78,
  scoreChange: 5,
  performanceDistribution: {
    above90: 8,
    between75_90: 15,
    between60_75: 12,
    below60: 5
  },
  topStudents: [
    { studentId: 's2', name: 'Priya Patel', rollNumber: 'MPC102', score: 96, rank: 1 },
    { studentId: 's4', name: 'Anjali Gupta', rollNumber: '10A015', score: 92, rank: 2 },
    { studentId: 's1', name: 'Rahul Sharma', rollNumber: '10A001', score: 89, rank: 3 },
    { studentId: 's5', name: 'Vikram Reddy', rollNumber: 'BiPC205', score: 87, rank: 4 },
    { studentId: 's6', name: 'Neha Gupta', rollNumber: '10A022', score: 86, rank: 5 }
  ],
  atRiskStudents: [
    { studentId: 's7', name: 'Arjun Kumar', rollNumber: '10A031', score: 45, rank: 45 },
    { studentId: 's8', name: 'Ravi Teja', rollNumber: '10A028', score: 52, rank: 44 }
  ],
  difficultTopics: [
    { topicId: 't1', topicName: 'Quadratic Equations', averageScore: 62, attempts: 156 },
    { topicId: 't4', topicName: 'Carbon Compounds', averageScore: 58, attempts: 142 },
    { topicId: 't5', topicName: 'Electricity', averageScore: 65, attempts: 138 }
  ],
  attendanceTrend: [
    { date: daysAgo(6), activeStudents: 38, totalStudents: 45 },
    { date: daysAgo(5), activeStudents: 40, totalStudents: 45 },
    { date: daysAgo(4), activeStudents: 35, totalStudents: 45 },
    { date: daysAgo(3), activeStudents: 42, totalStudents: 45 },
    { date: daysAgo(2), activeStudents: 39, totalStudents: 45 },
    { date: daysAgo(1), activeStudents: 41, totalStudents: 45 },
    { date: daysAgo(0), activeStudents: 43, totalStudents: 45 }
  ]
};

// Sample Platform Stats
export const mockPlatformStats: PlatformStats = {
  totalUsers: 1256,
  totalStudents: 1189,
  totalTeachers: 62,
  activeToday: 423,
  activeThisWeek: 892,
  newUsersThisMonth: 156,
  totalCourses: 48,
  totalQuizzes: 234,
  quizAttempts: 12456,
  averageScore: 74
};

// Sample Teacher Approvals
export const mockTeacherApprovals: TeacherApproval[] = [
  {
    teacherId: 't4',
    fullName: 'Dr. Amit Kumar',
    email: 'amit.kumar@eduverse.com',
    qualification: 'Ph.D. in Physics',
    specialization: 'Physics, Mathematics',
    appliedAt: daysAgo(3),
    status: 'pending'
  },
  {
    teacherId: 't5',
    fullName: 'Prof. Sunita Devi',
    email: 'sunita.devi@eduverse.com',
    qualification: 'M.Tech in Chemistry',
    specialization: 'Chemistry, Biochemistry',
    appliedAt: daysAgo(5),
    status: 'pending'
  }
];

// Helper functions
export const getStudentById = (id: string): Student | undefined => {
  return mockStudents.find(s => s.id === id);
};

export const getTeacherById = (id: string): Teacher | undefined => {
  return mockTeachers.find(t => t.id === id);
};

export const getCourseById = (id: string): Course | undefined => {
  return mockCourses.find(c => c.id === id);
};

export const getQuizById = (id: string): Quiz | undefined => {
  return mockQuizzes.find(q => q.id === id);
};

export const getTeacherStudents = (teacherId: string): Student[] => {
  const teacher = getTeacherById(teacherId);
  if (!teacher) return [];
  return mockStudents.filter(s => teacher.monitoredStudents.includes(s.id));
};

export const getStudentQuizAttempts = (studentId: string): QuizAttempt[] => {
  return mockQuizAttempts.filter(qa => qa.studentId === studentId);
};
