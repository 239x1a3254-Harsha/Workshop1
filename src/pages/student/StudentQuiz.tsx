import React, { useState } from 'react';
import { useAuth } from '@/context/AuthContext';
import type { Student, Quiz } from '@/types';
import { StudentLayout } from '@/components/layouts/StudentLayout';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { Progress } from '@/components/ui/progress';
import { 
  Target, 
  Clock, 
  CheckCircle, 
  XCircle, 
  AlertCircle,
  Trophy,
  RotateCcw,
  Play
} from 'lucide-react';
import { mockQuizzes, mockQuizAttempts } from '@/data/mockData';
import { toast } from 'sonner';

const StudentQuiz: React.FC = () => {
  const { user } = useAuth();
  const student = user as Student;
  
  const [activeQuiz, setActiveQuiz] = useState<Quiz | null>(null);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, string | number>>({});
  const [quizCompleted, setQuizCompleted] = useState(false);
  const [quizResults, setQuizResults] = useState<{ score: number; total: number; percentage: number } | null>(null);
  const [timeLeft, setTimeLeft] = useState(0);

  // Filter quizzes based on student's enrolled courses
  const availableQuizzes = mockQuizzes.filter(quiz => 
    student.enrolledCourses.includes(quiz.courseId)
  );

  // Get past attempts
  const pastAttempts = mockQuizAttempts.filter(qa => qa.studentId === student.id);

  React.useEffect(() => {
    let timer: ReturnType<typeof setInterval>;
    if (activeQuiz && timeLeft > 0 && !quizCompleted) {
      timer = setInterval(() => {
        setTimeLeft(prev => {
          if (prev <= 1) {
            submitQuiz();
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }
    return () => clearInterval(timer);
  }, [activeQuiz, timeLeft, quizCompleted]);

  const startQuiz = (quiz: Quiz) => {
    setActiveQuiz(quiz);
    setCurrentQuestion(0);
    setSelectedAnswers({});
    setQuizCompleted(false);
    setQuizResults(null);
    setTimeLeft(quiz.timeLimit * 60);
  };

  const handleAnswer = (answer: string | number) => {
    if (activeQuiz) {
      setSelectedAnswers(prev => ({
        ...prev,
        [activeQuiz.questions[currentQuestion].id]: answer
      }));
    }
  };

  const nextQuestion = () => {
    if (activeQuiz && currentQuestion < activeQuiz.questions.length - 1) {
      setCurrentQuestion(prev => prev + 1);
    }
  };

  const prevQuestion = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(prev => prev - 1);
    }
  };

  const submitQuiz = () => {
    if (!activeQuiz) return;

    let score = 0;
    let total = 0;

    activeQuiz.questions.forEach(q => {
      total += q.marks;
      if (selectedAnswers[q.id] === q.correctAnswer) {
        score += q.marks;
      }
    });

    const percentage = Math.round((score / total) * 100);
    setQuizResults({ score, total, percentage });
    setQuizCompleted(true);
    toast.success(`Quiz completed! You scored ${percentage}%`);
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'easy': return 'bg-green-100 text-green-700';
      case 'medium': return 'bg-yellow-100 text-yellow-700';
      case 'hard': return 'bg-red-100 text-red-700';
      default: return 'bg-gray-100 text-gray-700';
    }
  };

  if (activeQuiz && !quizCompleted) {
    const question = activeQuiz.questions[currentQuestion];
    const progress = ((currentQuestion + 1) / activeQuiz.questions.length) * 100;

    return (
      <StudentLayout>
        <div className="p-6 max-w-4xl mx-auto">
          {/* Quiz Header */}
          <Card className="mb-6">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-xl font-bold">{activeQuiz.title}</h2>
                  <p className="text-sm text-gray-500">Question {currentQuestion + 1} of {activeQuiz.questions.length}</p>
                </div>
                <div className="flex items-center gap-4">
                  <div className={`flex items-center gap-2 px-4 py-2 rounded-lg ${timeLeft < 60 ? 'bg-red-100 text-red-700' : 'bg-blue-100 text-blue-700'}`}>
                    <Clock className="w-5 h-5" />
                    <span className="font-mono font-bold">{formatTime(timeLeft)}</span>
                  </div>
                </div>
              </div>
              <Progress value={progress} className="mt-4" />
            </CardContent>
          </Card>

          {/* Question Card */}
          <Card className="mb-6">
            <CardContent className="p-6">
              <div className="mb-6">
                <Badge className="mb-4">{question.marks} marks</Badge>
                <h3 className="text-lg font-medium">{question.question}</h3>
              </div>

              {question.type === 'mcq' && question.options && (
                <RadioGroup 
                  value={selectedAnswers[question.id]?.toString()} 
                  onValueChange={(value) => handleAnswer(parseInt(value))}
                  className="space-y-3"
                >
                  {question.options.map((option, idx) => (
                    <div key={idx} className="flex items-center space-x-3 p-3 border rounded-lg hover:bg-gray-50">
                      <RadioGroupItem value={idx.toString()} id={`option-${idx}`} />
                      <Label htmlFor={`option-${idx}`} className="flex-1 cursor-pointer">{option}</Label>
                    </div>
                  ))}
                </RadioGroup>
              )}
            </CardContent>
            <CardFooter className="flex justify-between p-4 border-t">
              <Button 
                variant="outline" 
                onClick={prevQuestion}
                disabled={currentQuestion === 0}
              >
                Previous
              </Button>
              
              {currentQuestion === activeQuiz.questions.length - 1 ? (
                <Button onClick={submitQuiz} className="bg-green-600 hover:bg-green-700">
                  Submit Quiz
                </Button>
              ) : (
                <Button onClick={nextQuestion} className="bg-indigo-600 hover:bg-indigo-700">
                  Next
                </Button>
              )}
            </CardFooter>
          </Card>

          {/* Question Navigator */}
          <Card>
            <CardContent className="p-4">
              <p className="text-sm font-medium mb-3">Question Navigator</p>
              <div className="flex flex-wrap gap-2">
                {activeQuiz.questions.map((q, idx) => (
                  <button
                    key={q.id}
                    onClick={() => setCurrentQuestion(idx)}
                    className={`w-10 h-10 rounded-lg font-medium text-sm ${
                      idx === currentQuestion 
                        ? 'bg-indigo-600 text-white' 
                        : selectedAnswers[q.id] 
                          ? 'bg-green-100 text-green-700' 
                          : 'bg-gray-100 text-gray-600'
                    }`}
                  >
                    {idx + 1}
                  </button>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </StudentLayout>
    );
  }

  if (quizCompleted && quizResults) {
    return (
      <StudentLayout>
        <div className="p-6 max-w-2xl mx-auto">
          <Card className="text-center p-8">
            <div className="mb-6">
              {quizResults.percentage >= 75 ? (
                <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Trophy className="w-10 h-10 text-green-600" />
                </div>
              ) : quizResults.percentage >= 60 ? (
                <div className="w-20 h-20 bg-yellow-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <CheckCircle className="w-10 h-10 text-yellow-600" />
                </div>
              ) : (
                <div className="w-20 h-20 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <AlertCircle className="w-10 h-10 text-red-600" />
                </div>
              )}
              
              <h2 className="text-2xl font-bold mb-2">Quiz Completed!</h2>
              <p className="text-gray-500">Here are your results</p>
            </div>

            <div className="bg-gray-50 rounded-xl p-6 mb-6">
              <div className="text-5xl font-bold text-indigo-600 mb-2">
                {quizResults.percentage}%
              </div>
              <p className="text-gray-600">
                You scored {quizResults.score} out of {quizResults.total} marks
              </p>
            </div>

            <div className="space-y-3">
              <h3 className="font-semibold text-left">Answer Review</h3>
              {activeQuiz?.questions.map((q, idx) => {
                const isCorrect = selectedAnswers[q.id] === q.correctAnswer;
                return (
                  <div key={q.id} className={`p-4 rounded-lg text-left ${isCorrect ? 'bg-green-50' : 'bg-red-50'}`}>
                    <div className="flex items-start gap-3">
                      {isCorrect ? (
                        <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                      ) : (
                        <XCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
                      )}
                      <div>
                        <p className="font-medium text-sm">{idx + 1}. {q.question}</p>
                        <p className="text-sm text-gray-600 mt-1">
                          Your answer: {q.options?.[selectedAnswers[q.id] as number] || 'Not answered'}
                        </p>
                        {!isCorrect && (
                          <p className="text-sm text-green-600 mt-1">
                            Correct answer: {q.options?.[q.correctAnswer as number]}
                          </p>
                        )}
                        <p className="text-sm text-gray-500 mt-2">{q.explanation}</p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="flex gap-4 mt-6">
              <Button variant="outline" className="flex-1" onClick={() => setActiveQuiz(null)}>
                Back to Quizzes
              </Button>
              <Button className="flex-1 bg-indigo-600 hover:bg-indigo-700" onClick={() => activeQuiz && startQuiz(activeQuiz)}>
                <RotateCcw className="w-4 h-4 mr-2" />
                Retake Quiz
              </Button>
            </div>
          </Card>
        </div>
      </StudentLayout>
    );
  }

  return (
    <StudentLayout>
      <div className="p-6 space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Quizzes</h1>
          <p className="text-gray-500 mt-1">Test your knowledge and track your progress</p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Card>
            <CardContent className="p-4 flex items-center gap-4">
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                <Target className="w-6 h-6 text-blue-600" />
              </div>
              <div>
                <p className="text-2xl font-bold">{pastAttempts.length}</p>
                <p className="text-sm text-gray-500">Quizzes Taken</p>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4 flex items-center gap-4">
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                <Trophy className="w-6 h-6 text-green-600" />
              </div>
              <div>
                <p className="text-2xl font-bold">
                  {pastAttempts.length > 0 
                    ? Math.round(pastAttempts.reduce((acc, a) => acc + a.percentage, 0) / pastAttempts.length)
                    : 0}%
                </p>
                <p className="text-sm text-gray-500">Average Score</p>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4 flex items-center gap-4">
              <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
                <CheckCircle className="w-6 h-6 text-purple-600" />
              </div>
              <div>
                <p className="text-2xl font-bold">
                  {pastAttempts.filter(a => a.percentage >= 75).length}
                </p>
                <p className="text-sm text-gray-500">Passed</p>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4 flex items-center gap-4">
              <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center">
                <Clock className="w-6 h-6 text-orange-600" />
              </div>
              <div>
                <p className="text-2xl font-bold">
                  {Math.round(pastAttempts.reduce((acc, a) => acc + a.timeTaken, 0) / 60)}
                </p>
                <p className="text-sm text-gray-500">Minutes Spent</p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Available Quizzes */}
        <div>
          <h2 className="text-xl font-semibold mb-4">Available Quizzes</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {availableQuizzes.map((quiz) => (
              <Card key={quiz.id} className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <CardTitle className="text-lg">{quiz.title}</CardTitle>
                    <Badge className={getDifficultyColor(quiz.difficulty)}>
                      {quiz.difficulty}
                    </Badge>
                  </div>
                  <CardDescription>{quiz.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center gap-4 text-sm text-gray-500 mb-4">
                    <span className="flex items-center gap-1">
                      <Target className="w-4 h-4" />
                      {quiz.questions.length} questions
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock className="w-4 h-4" />
                      {quiz.timeLimit} mins
                    </span>
                    <span className="flex items-center gap-1">
                      <Trophy className="w-4 h-4" />
                      {quiz.totalMarks} marks
                    </span>
                  </div>
                  <Button 
                    className="w-full bg-indigo-600 hover:bg-indigo-700"
                    onClick={() => startQuiz(quiz)}
                  >
                    <Play className="w-4 h-4 mr-2" />
                    Start Quiz
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Past Attempts */}
        {pastAttempts.length > 0 && (
          <div>
            <h2 className="text-xl font-semibold mb-4">Recent Attempts</h2>
            <Card>
              <CardContent className="p-0">
                <div className="divide-y">
                  {pastAttempts.slice(-5).reverse().map((attempt) => (
                    <div key={attempt.id} className="p-4 flex items-center justify-between">
                      <div>
                        <p className="font-medium">
                          {availableQuizzes.find(q => q.id === attempt.quizId)?.title || 'Unknown Quiz'}
                        </p>
                        <p className="text-sm text-gray-500">
                          {new Date(attempt.submittedAt).toLocaleDateString()}
                        </p>
                      </div>
                      <div className="text-right">
                        <p className={`font-bold ${
                          attempt.percentage >= 75 ? 'text-green-600' : 
                          attempt.percentage >= 60 ? 'text-yellow-600' : 'text-red-600'
                        }`}>
                          {attempt.percentage}%
                        </p>
                        <p className="text-sm text-gray-500">
                          {attempt.score}/{attempt.totalMarks}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        )}
      </div>
    </StudentLayout>
  );
};

export default StudentQuiz;
