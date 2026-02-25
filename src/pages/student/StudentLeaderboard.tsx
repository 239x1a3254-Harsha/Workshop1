import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Trophy, Medal, Star, Flame, Target, Zap, Crown,
  TrendingUp, Users, BookOpen, Calendar, Award
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Progress } from '@/components/ui/progress';
import { StudentLayout } from '@/components/layouts/StudentLayout';
import { useAuth } from '@/context/AuthContext';

interface LeaderboardEntry {
  rank: number;
  name: string;
  avatar?: string;
  xp: number;
  level: number;
  streak: number;
  badges: number;
  quizzesCompleted: number;
  isCurrentUser?: boolean;
}

const mockLeaderboard: LeaderboardEntry[] = [
  { rank: 1, name: 'Rahul Sharma', xp: 15420, level: 25, streak: 45, badges: 18, quizzesCompleted: 87 },
  { rank: 2, name: 'Priya Patel', xp: 14850, level: 24, streak: 38, badges: 16, quizzesCompleted: 82 },
  { rank: 3, name: 'Amit Kumar', xp: 14200, level: 23, streak: 42, badges: 15, quizzesCompleted: 78 },
  { rank: 4, name: 'Sneha Gupta', xp: 13500, level: 22, streak: 30, badges: 14, quizzesCompleted: 75 },
  { rank: 5, name: 'Vikram Singh', xp: 12800, level: 21, streak: 25, badges: 13, quizzesCompleted: 70 },
  { rank: 6, name: 'Neha Reddy', xp: 12100, level: 20, streak: 28, badges: 12, quizzesCompleted: 68 },
  { rank: 7, name: 'Arjun Mehta', xp: 11500, level: 19, streak: 20, badges: 11, quizzesCompleted: 65 },
  { rank: 8, name: 'Divya Nair', xp: 10800, level: 18, streak: 22, badges: 10, quizzesCompleted: 60 },
  { rank: 9, name: 'Karan Joshi', xp: 10200, level: 17, streak: 15, badges: 9, quizzesCompleted: 55 },
  { rank: 10, name: 'Ananya Desai', xp: 9500, level: 16, streak: 18, badges: 8, quizzesCompleted: 52 },
];

const classLeaderboard: LeaderboardEntry[] = [
  { rank: 1, name: 'Rahul Sharma', xp: 15420, level: 25, streak: 45, badges: 18, quizzesCompleted: 87, isCurrentUser: true },
  { rank: 2, name: 'Priya Patel', xp: 14850, level: 24, streak: 38, badges: 16, quizzesCompleted: 82 },
  { rank: 3, name: 'Amit Kumar', xp: 14200, level: 23, streak: 42, badges: 15, quizzesCompleted: 78 },
  { rank: 4, name: 'Sneha Gupta', xp: 13500, level: 22, streak: 30, badges: 14, quizzesCompleted: 75 },
  { rank: 5, name: 'Vikram Singh', xp: 12800, level: 21, streak: 25, badges: 13, quizzesCompleted: 70 },
];

const badges = [
  { id: 'quiz-master', name: 'Quiz Master', description: 'Complete 10 quizzes with 90%+ score', icon: Target, color: 'bg-yellow-500', earned: true },
  { id: 'lab-expert', name: 'Lab Expert', description: 'Complete all virtual labs', icon: FlaskConical, color: 'bg-blue-500', earned: true },
  { id: 'bookworm', name: 'Bookworm', description: 'Read 50 learning materials', icon: BookOpen, color: 'bg-green-500', earned: true },
  { id: 'streak-champion', name: 'Streak Champion', description: '30-day login streak', icon: Flame, color: 'bg-orange-500', earned: false },
  { id: 'helper', name: 'Helper', description: 'Help 20 peers', icon: Users, color: 'bg-purple-500', earned: false },
  { id: 'early-bird', name: 'Early Bird', description: 'Complete 5 assignments before deadline', icon: Calendar, color: 'bg-pink-500', earned: true },
  { id: 'perfectionist', name: 'Perfectionist', description: 'Get 100% in 5 quizzes', icon: Star, color: 'bg-red-500', earned: false },
  { id: 'speed-demon', name: 'Speed Demon', description: 'Complete quiz in under 2 minutes', icon: Zap, color: 'bg-cyan-500', earned: true },
];

import { FlaskConical } from 'lucide-react';

const getRankIcon = (rank: number) => {
  switch (rank) {
    case 1:
      return <Crown className="h-6 w-6 text-yellow-500" />;
    case 2:
      return <Medal className="h-6 w-6 text-gray-400" />;
    case 3:
      return <Medal className="h-6 w-6 text-amber-600" />;
    default:
      return <span className="text-lg font-bold text-muted-foreground">#{rank}</span>;
  }
};

const getRankStyle = (rank: number) => {
  switch (rank) {
    case 1:
      return 'bg-yellow-500/10 border-yellow-500/30';
    case 2:
      return 'bg-gray-400/10 border-gray-400/30';
    case 3:
      return 'bg-amber-600/10 border-amber-600/30';
    default:
      return 'bg-card';
  }
};

export const StudentLeaderboard: React.FC = () => {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState('global');

  const currentUserStats = {
    rank: 6,
    xp: 12100,
    level: 20,
    streak: 28,
    badges: 12,
    nextLevelXp: 15000,
    quizzesCompleted: 68,
  };

  const xpProgress = (currentUserStats.xp / currentUserStats.nextLevelXp) * 100;

  return (
    <StudentLayout>
      <div className="space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-bold">Leaderboard</h1>
          <p className="text-muted-foreground">Compete with peers and earn rewards</p>
        </div>

        {/* User Stats Card */}
        <Card className="bg-gradient-to-r from-primary/10 via-primary/5 to-background">
          <CardContent className="p-6">
            <div className="flex flex-col md:flex-row items-center gap-6">
              <div className="relative">
                <Avatar className="h-24 w-24 border-4 border-primary">
                  <AvatarFallback className="text-2xl bg-primary text-primary-foreground">
                    {(user as any)?.name?.charAt(0) || 'U'}
                  </AvatarFallback>
                </Avatar>
                <div className="absolute -bottom-2 -right-2 bg-primary text-primary-foreground rounded-full p-2">
                  <Trophy className="h-5 w-5" />
                </div>
              </div>

              <div className="flex-1 text-center md:text-left">
                <h2 className="text-2xl font-bold">{(user as any)?.name || 'Student'}</h2>
                <p className="text-muted-foreground">Level {currentUserStats.level} • Rank #{currentUserStats.rank}</p>

                <div className="mt-4 space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>XP: {currentUserStats.xp.toLocaleString()}</span>
                    <span>Next: {currentUserStats.nextLevelXp.toLocaleString()}</span>
                  </div>
                  <Progress value={xpProgress} className="h-2" />
                </div>
              </div>

              <div className="grid grid-cols-3 gap-4 text-center">
                <div className="p-3 bg-background rounded-lg">
                  <Flame className="h-6 w-6 mx-auto text-orange-500" />
                  <p className="text-2xl font-bold">{currentUserStats.streak}</p>
                  <p className="text-xs text-muted-foreground">Day Streak</p>
                </div>
                <div className="p-3 bg-background rounded-lg">
                  <Award className="h-6 w-6 mx-auto text-purple-500" />
                  <p className="text-2xl font-bold">{currentUserStats.badges}</p>
                  <p className="text-xs text-muted-foreground">Badges</p>
                </div>
                <div className="p-3 bg-background rounded-lg">
                  <Target className="h-6 w-6 mx-auto text-green-500" />
                  <p className="text-2xl font-bold">{currentUserStats.quizzesCompleted}</p>
                  <p className="text-xs text-muted-foreground">Quizzes</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Leaderboard Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="global">
              <Trophy className="mr-2 h-4 w-4" />
              Global
            </TabsTrigger>
            <TabsTrigger value="class">
              <Users className="mr-2 h-4 w-4" />
              My Class
            </TabsTrigger>
          </TabsList>

          <TabsContent value="global" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Global Leaderboard</CardTitle>
                <CardDescription>Top performers across all students</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  {mockLeaderboard.map((entry, index) => (
                    <motion.div
                      key={entry.rank}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.05 }}
                      className={`
                        flex items-center gap-4 p-4 rounded-lg border
                        ${entry.isCurrentUser ? 'bg-primary/5 border-primary' : getRankStyle(entry.rank)}
                      `}
                    >
                      <div className="w-12 flex justify-center">
                        {getRankIcon(entry.rank)}
                      </div>

                      <Avatar className="h-10 w-10">
                        <AvatarFallback className="bg-primary/10">
                          {entry.name.charAt(0)}
                        </AvatarFallback>
                      </Avatar>

                      <div className="flex-1">
                        <div className="flex items-center gap-2">
                          <span className="font-semibold">{entry.name}</span>
                          {entry.isCurrentUser && (
                            <Badge variant="outline" className="text-xs">You</Badge>
                          )}
                        </div>
                        <div className="flex items-center gap-4 text-sm text-muted-foreground">
                          <span className="flex items-center gap-1">
                            <Zap className="h-3 w-3" />
                            Level {entry.level}
                          </span>
                          <span className="flex items-center gap-1">
                            <Flame className="h-3 w-3" />
                            {entry.streak} day streak
                          </span>
                        </div>
                      </div>

                      <div className="text-right">
                        <p className="text-xl font-bold">{entry.xp.toLocaleString()}</p>
                        <p className="text-xs text-muted-foreground">XP</p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="class" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Class Leaderboard</CardTitle>
                <CardDescription>Compete with your classmates</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  {classLeaderboard.map((entry, index) => (
                    <motion.div
                      key={entry.rank}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.05 }}
                      className={`
                        flex items-center gap-4 p-4 rounded-lg border
                        ${entry.isCurrentUser ? 'bg-primary/5 border-primary' : getRankStyle(entry.rank)}
                      `}
                    >
                      <div className="w-12 flex justify-center">
                        {getRankIcon(entry.rank)}
                      </div>

                      <Avatar className="h-10 w-10">
                        <AvatarFallback className="bg-primary/10">
                          {entry.name.charAt(0)}
                        </AvatarFallback>
                      </Avatar>

                      <div className="flex-1">
                        <div className="flex items-center gap-2">
                          <span className="font-semibold">{entry.name}</span>
                          {entry.isCurrentUser && (
                            <Badge variant="outline" className="text-xs">You</Badge>
                          )}
                        </div>
                        <div className="flex items-center gap-4 text-sm text-muted-foreground">
                          <span className="flex items-center gap-1">
                            <Zap className="h-3 w-3" />
                            Level {entry.level}
                          </span>
                          <span className="flex items-center gap-1">
                            <Flame className="h-3 w-3" />
                            {entry.streak} day streak
                          </span>
                        </div>
                      </div>

                      <div className="text-right">
                        <p className="text-xl font-bold">{entry.xp.toLocaleString()}</p>
                        <p className="text-xs text-muted-foreground">XP</p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>

        {/* Badges Section */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Award className="h-5 w-5" />
              Your Badges
            </CardTitle>
            <CardDescription>
              Earn badges by completing achievements
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {badges.map((badge) => (
                <motion.div
                  key={badge.id}
                  whileHover={{ scale: 1.02 }}
                  className={`
                    p-4 rounded-lg border text-center
                    ${badge.earned ? 'bg-card' : 'bg-muted/50 opacity-60'}
                  `}
                >
                  <div className={`
                    w-12 h-12 mx-auto rounded-full flex items-center justify-center
                    ${badge.earned ? badge.color : 'bg-gray-300'}
                  `}>
                    <badge.icon className="h-6 w-6 text-white" />
                  </div>
                  <h4 className="mt-3 font-medium text-sm">{badge.name}</h4>
                  <p className="text-xs text-muted-foreground mt-1">{badge.description}</p>
                  {badge.earned ? (
                    <Badge variant="default" className="mt-2 text-xs">Earned</Badge>
                  ) : (
                    <Badge variant="outline" className="mt-2 text-xs">Locked</Badge>
                  )}
                </motion.div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* XP Breakdown */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <TrendingUp className="h-5 w-5" />
              XP Breakdown
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {[
                { label: 'Quizzes', xp: 3500, icon: Target, color: 'text-blue-500' },
                { label: 'Study Sessions', xp: 2800, icon: BookOpen, color: 'text-green-500' },
                { label: 'Daily Login', xp: 2100, icon: Calendar, color: 'text-orange-500' },
                { label: 'Helping Others', xp: 1500, icon: Users, color: 'text-purple-500' },
              ].map((item) => (
                <div key={item.label} className="p-4 bg-muted rounded-lg">
                  <div className="flex items-center gap-2 mb-2">
                    <item.icon className={`h-5 w-5 ${item.color}`} />
                    <span className="text-sm font-medium">{item.label}</span>
                  </div>
                  <p className="text-2xl font-bold">+{item.xp.toLocaleString()}</p>
                  <p className="text-xs text-muted-foreground">XP earned</p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </StudentLayout>
  );
};

export default StudentLeaderboard;
