import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Users, Plus, Search, MessageCircle, Star,
  Calendar, MapPin, UserPlus, Check, Sparkles, Filter
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
} from '@/components/ui/dialog';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { StudentLayout } from '@/components/layouts/StudentLayout';
import { toast } from 'sonner';

interface StudyGroup {
  id: string;
  name: string;
  description: string;
  subject: string;
  members: number;
  maxMembers: number;
  meetingTime: string;
  location: string;
  tags: string[];
  isJoined: boolean;
  matchScore?: number;
}

const mockGroups: StudyGroup[] = [
  {
    id: '1',
    name: 'Calculus Masters',
    description: 'Weekly study sessions for advanced calculus topics. We solve problems together and prepare for exams.',
    subject: 'Mathematics',
    members: 5,
    maxMembers: 8,
    meetingTime: 'Mon, Wed 4:00 PM',
    location: 'Library Room 204',
    tags: ['Calculus', 'Problem Solving', 'Exam Prep'],
    isJoined: false,
    matchScore: 95,
  },
  {
    id: '2',
    name: 'Physics Problem Solvers',
    description: 'Focus on mechanics and electromagnetism. Bring your toughest problems!',
    subject: 'Physics',
    members: 7,
    maxMembers: 10,
    meetingTime: 'Tue, Thu 3:00 PM',
    location: 'Science Building 301',
    tags: ['Mechanics', 'Electromagnetism', 'Problem Solving'],
    isJoined: true,
    matchScore: 88,
  },
  {
    id: '3',
    name: 'Chemistry Lab Prep',
    description: 'Prepare for chemistry labs and understand experimental procedures.',
    subject: 'Chemistry',
    members: 4,
    maxMembers: 6,
    meetingTime: 'Fri 2:00 PM',
    location: 'Chemistry Lab',
    tags: ['Organic Chemistry', 'Lab Work', 'Experiments'],
    isJoined: false,
    matchScore: 82,
  },
  {
    id: '4',
    name: 'Programming Club',
    description: 'Learn programming together. Python, JavaScript, and more!',
    subject: 'Computer Science',
    members: 12,
    maxMembers: 15,
    meetingTime: 'Sat 10:00 AM',
    location: 'Computer Lab B',
    tags: ['Python', 'JavaScript', 'Coding'],
    isJoined: false,
    matchScore: 78,
  },
  {
    id: '5',
    name: 'Literature Circle',
    description: 'Discuss classic and modern literature. Book discussions every week.',
    subject: 'English',
    members: 6,
    maxMembers: 8,
    meetingTime: 'Wed 5:00 PM',
    location: 'Reading Room',
    tags: ['Literature', 'Discussion', 'Reading'],
    isJoined: false,
    matchScore: 65,
  },
];

const subjects = ['All', 'Mathematics', 'Physics', 'Chemistry', 'Biology', 'Computer Science', 'English', 'History'];

export const StudentStudyGroups: React.FC = () => {
  const [groups, setGroups] = useState<StudyGroup[]>(mockGroups);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedSubject, setSelectedSubject] = useState('All');
  const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false);
  const [showRecommendations, setShowRecommendations] = useState(true);
  const [newGroup, setNewGroup] = useState<Partial<StudyGroup>>({
    subject: 'Mathematics',
    maxMembers: 8,
  });

  const filteredGroups = groups.filter(group => {
    const matchesSearch = group.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         group.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         group.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()));
    const matchesSubject = selectedSubject === 'All' || group.subject === selectedSubject;
    return matchesSearch && matchesSubject;
  });

  const recommendedGroups = groups
    .filter(g => !g.isJoined && g.matchScore && g.matchScore > 80)
    .sort((a, b) => (b.matchScore || 0) - (a.matchScore || 0));

  const myGroups = groups.filter(g => g.isJoined);

  const handleJoinGroup = (groupId: string) => {
    setGroups(groups.map(g =>
      g.id === groupId ? { ...g, isJoined: true, members: g.members + 1 } : g
    ));
    toast.success('You have joined the study group!');
  };

  const handleLeaveGroup = (groupId: string) => {
    setGroups(groups.map(g =>
      g.id === groupId ? { ...g, isJoined: false, members: g.members - 1 } : g
    ));
    toast.success('You have left the study group.');
  };

  const handleCreateGroup = () => {
    if (!newGroup.name) return;

    const group: StudyGroup = {
      id: Date.now().toString(),
      name: newGroup.name,
      description: newGroup.description || '',
      subject: newGroup.subject || 'Mathematics',
      members: 1,
      maxMembers: newGroup.maxMembers || 8,
      meetingTime: newGroup.meetingTime || 'TBD',
      location: newGroup.location || 'TBD',
      tags: newGroup.tags || [],
      isJoined: true,
    };

    setGroups([...groups, group]);
    setIsCreateDialogOpen(false);
    setNewGroup({ subject: 'Mathematics', maxMembers: 8 });
    toast.success('Study group created successfully!');
  };

  return (
    <StudentLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold">Study Groups</h1>
            <p className="text-muted-foreground">Find and join study groups based on your interests</p>
          </div>
          <Dialog open={isCreateDialogOpen} onOpenChange={setIsCreateDialogOpen}>
            <DialogTrigger asChild>
              <Button>
                <Plus className="mr-2 h-4 w-4" />
                Create Group
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-lg">
              <DialogHeader>
                <DialogTitle>Create Study Group</DialogTitle>
                <DialogDescription>
                  Start a new study group and invite others to join
                </DialogDescription>
              </DialogHeader>
              <div className="space-y-4 py-4">
                <div className="space-y-2">
                  <Label>Group Name</Label>
                  <Input
                    placeholder="Enter group name"
                    value={newGroup.name || ''}
                    onChange={(e) => setNewGroup({ ...newGroup, name: e.target.value })}
                  />
                </div>
                <div className="space-y-2">
                  <Label>Subject</Label>
                  <Select
                    value={newGroup.subject}
                    onValueChange={(value) => setNewGroup({ ...newGroup, subject: value })}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {subjects.filter(s => s !== 'All').map(subject => (
                        <SelectItem key={subject} value={subject}>{subject}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label>Description</Label>
                  <Textarea
                    placeholder="Describe your study group..."
                    value={newGroup.description || ''}
                    onChange={(e) => setNewGroup({ ...newGroup, description: e.target.value })}
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label>Meeting Time</Label>
                    <Input
                      placeholder="e.g., Mon 4:00 PM"
                      value={newGroup.meetingTime || ''}
                      onChange={(e) => setNewGroup({ ...newGroup, meetingTime: e.target.value })}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>Location</Label>
                    <Input
                      placeholder="e.g., Library"
                      value={newGroup.location || ''}
                      onChange={(e) => setNewGroup({ ...newGroup, location: e.target.value })}
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label>Max Members</Label>
                  <Input
                    type="number"
                    min={2}
                    max={20}
                    value={newGroup.maxMembers}
                    onChange={(e) => setNewGroup({ ...newGroup, maxMembers: parseInt(e.target.value) })}
                  />
                </div>
              </div>
              <DialogFooter>
                <Button variant="outline" onClick={() => setIsCreateDialogOpen(false)}>
                  Cancel
                </Button>
                <Button onClick={handleCreateGroup}>Create Group</Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </div>

        {/* My Groups */}
        {myGroups.length > 0 && (
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Check className="h-5 w-5 text-green-500" />
                My Groups
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {myGroups.map((group) => (
                  <Card key={group.id} className="border-green-200 bg-green-50/50">
                    <CardContent className="p-4">
                      <div className="flex items-start justify-between">
                        <div>
                          <h3 className="font-semibold">{group.name}</h3>
                          <p className="text-sm text-muted-foreground">{group.subject}</p>
                        </div>
                        <Badge variant="outline">{group.members}/{group.maxMembers}</Badge>
                      </div>
                      <div className="mt-3 flex items-center gap-4 text-sm text-muted-foreground">
                        <div className="flex items-center gap-1">
                          <Calendar className="h-4 w-4" />
                          {group.meetingTime}
                        </div>
                      </div>
                      <div className="mt-3 flex gap-2">
                        <Button variant="outline" size="sm" className="flex-1">
                          <MessageCircle className="mr-2 h-4 w-4" />
                          Chat
                        </Button>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => handleLeaveGroup(group.id)}
                        >
                          Leave
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </CardContent>
          </Card>
        )}

        {/* AI Recommendations */}
        {showRecommendations && recommendedGroups.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <Card className="border-primary/20 bg-primary/5">
              <CardHeader className="flex flex-row items-center justify-between">
                <div className="flex items-center gap-2">
                  <Sparkles className="h-5 w-5 text-primary" />
                  <CardTitle>AI Recommended for You</CardTitle>
                </div>
                <Button variant="ghost" size="sm" onClick={() => setShowRecommendations(false)}>
                  Dismiss
                </Button>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {recommendedGroups.slice(0, 3).map((group) => (
                    <Card key={group.id} className="border-primary/20">
                      <CardContent className="p-4">
                        <div className="flex items-start justify-between">
                          <div>
                            <h3 className="font-semibold">{group.name}</h3>
                            <p className="text-sm text-muted-foreground">{group.subject}</p>
                          </div>
                          <Badge className="bg-primary">
                            <Star className="h-3 w-3 mr-1" />
                            {group.matchScore}% Match
                          </Badge>
                        </div>
                        <p className="mt-2 text-sm line-clamp-2">{group.description}</p>
                        <div className="mt-3 flex flex-wrap gap-1">
                          {group.tags.slice(0, 2).map(tag => (
                            <Badge key={tag} variant="secondary" className="text-xs">{tag}</Badge>
                          ))}
                        </div>
                        <Button
                          className="w-full mt-3"
                          size="sm"
                          onClick={() => handleJoinGroup(group.id)}
                        >
                          <UserPlus className="mr-2 h-4 w-4" />
                          Join Group
                        </Button>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </CardContent>
            </Card>
          </motion.div>
        )}

        {/* Search and Filter */}
        <Card>
          <CardContent className="p-4">
            <div className="flex flex-col md:flex-row gap-4">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search groups..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10"
                />
              </div>
              <div className="flex gap-2 flex-wrap">
                <Filter className="h-4 w-4 text-muted-foreground self-center" />
                {subjects.map(subject => (
                  <Button
                    key={subject}
                    variant={selectedSubject === subject ? 'default' : 'outline'}
                    size="sm"
                    onClick={() => setSelectedSubject(subject)}
                  >
                    {subject}
                  </Button>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>

        {/* All Groups */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredGroups.filter(g => !g.isJoined).map((group) => (
            <motion.div
              key={group.id}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.2 }}
            >
              <Card className="h-full">
                <CardContent className="p-4">
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-3">
                      <Avatar className="h-10 w-10">
                        <AvatarFallback className="bg-primary/10 text-primary">
                          {group.name.charAt(0)}
                        </AvatarFallback>
                      </Avatar>
                      <div>
                        <h3 className="font-semibold">{group.name}</h3>
                        <p className="text-sm text-muted-foreground">{group.subject}</p>
                      </div>
                    </div>
                    <Badge variant="outline">{group.members}/{group.maxMembers}</Badge>
                  </div>

                  <p className="mt-3 text-sm text-muted-foreground line-clamp-2">
                    {group.description}
                  </p>

                  <div className="mt-3 flex flex-wrap gap-1">
                    {group.tags.map(tag => (
                      <Badge key={tag} variant="secondary" className="text-xs">{tag}</Badge>
                    ))}
                  </div>

                  <div className="mt-3 space-y-1 text-sm text-muted-foreground">
                    <div className="flex items-center gap-2">
                      <Calendar className="h-4 w-4" />
                      {group.meetingTime}
                    </div>
                    <div className="flex items-center gap-2">
                      <MapPin className="h-4 w-4" />
                      {group.location}
                    </div>
                  </div>

                  <Button
                    className="w-full mt-4"
                    onClick={() => handleJoinGroup(group.id)}
                    disabled={group.members >= group.maxMembers}
                  >
                    <UserPlus className="mr-2 h-4 w-4" />
                    {group.members >= group.maxMembers ? 'Full' : 'Join Group'}
                  </Button>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        {filteredGroups.filter(g => !g.isJoined).length === 0 && (
          <Card>
            <CardContent className="p-8 text-center">
              <Users className="h-12 w-12 mx-auto text-muted-foreground" />
              <h3 className="mt-4 text-lg font-semibold">No groups found</h3>
              <p className="text-muted-foreground">Try adjusting your search or create a new group</p>
            </CardContent>
          </Card>
        )}
      </div>
    </StudentLayout>
  );
};

export default StudentStudyGroups;
