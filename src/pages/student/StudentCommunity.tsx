import React, { useState } from 'react';
import { useAuth } from '@/context/AuthContext';
import type { Student, ChatRoom } from '@/types';
import { StudentLayout } from '@/components/layouts/StudentLayout';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { ScrollArea } from '@/components/ui/scroll-area';
import { 
  MessageCircle, 
  Users, 
  Send, 
  ThumbsUp, 
  MessageSquare,
  Search,
  Plus,
  Hash,
  Globe,
  BookOpen
} from 'lucide-react';
import { mockChatRooms, mockChatMessages, mockForumPosts } from '@/data/mockData';
import { toast } from 'sonner';

const StudentCommunity: React.FC = () => {
  const { user } = useAuth();
  const student = user as Student;
  
  const [activeRoom, setActiveRoom] = useState<ChatRoom | null>(null);
  const [messageInput, setMessageInput] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [upvotedPosts, setUpvotedPosts] = useState<Set<string>>(new Set());

  const handleSendMessage = () => {
    if (!messageInput.trim() || !activeRoom) return;
    
    // In a real app, this would send to backend
    toast.success('Message sent!');
    setMessageInput('');
  };

  const handleUpvote = (postId: string) => {
    setUpvotedPosts(prev => {
      const newSet = new Set(prev);
      if (newSet.has(postId)) {
        newSet.delete(postId);
      } else {
        newSet.add(postId);
      }
      return newSet;
    });
  };

  const filteredRooms = mockChatRooms.filter(room =>
    room.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const getRoomIcon = (type: string) => {
    switch (type) {
      case 'global': return Globe;
      case 'subject': return BookOpen;
      case 'group': return Users;
      default: return Hash;
    }
  };

  if (activeRoom) {
    const messages = mockChatMessages[activeRoom.id] || [];
    
    return (
      <StudentLayout>
        <div className="h-[calc(100vh-4rem)] flex flex-col">
          {/* Chat Header */}
          <div className="flex items-center justify-between p-4 border-b bg-white">
            <div className="flex items-center gap-3">
              <Button variant="ghost" size="sm" onClick={() => setActiveRoom(null)}>
                ← Back
              </Button>
              <div className="w-10 h-10 bg-indigo-100 rounded-lg flex items-center justify-center">
                {React.createElement(getRoomIcon(activeRoom.type), { className: 'w-5 h-5 text-indigo-600' })}
              </div>
              <div>
                <h2 className="font-semibold">{activeRoom.name}</h2>
                <p className="text-xs text-gray-500">{activeRoom.members.length} members</p>
              </div>
            </div>
            <Badge variant="outline">{activeRoom.type}</Badge>
          </div>

          {/* Messages */}
          <ScrollArea className="flex-1 p-4">
            <div className="space-y-4">
              {messages.map((message) => (
                <div 
                  key={message.id} 
                  className={`flex gap-3 ${message.senderId === student.id ? 'flex-row-reverse' : ''}`}
                >
                  <Avatar className="w-8 h-8">
                    <AvatarImage src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${message.senderId}`} />
                    <AvatarFallback>{message.senderName[0]}</AvatarFallback>
                  </Avatar>
                  <div className={`max-w-[70%] ${message.senderId === student.id ? 'items-end' : ''}`}>
                    <div className={`px-4 py-2 rounded-2xl ${
                      message.senderId === student.id 
                        ? 'bg-indigo-600 text-white' 
                        : 'bg-gray-100 text-gray-900'
                    }`}>
                      <p className="text-sm">{message.content}</p>
                    </div>
                    <p className="text-xs text-gray-400 mt-1">
                      {message.senderName} • {new Date(message.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </ScrollArea>

          {/* Message Input */}
          <div className="p-4 border-t bg-white">
            <div className="flex gap-2">
              <Input 
                placeholder="Type a message..."
                value={messageInput}
                onChange={(e) => setMessageInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
                className="flex-1"
              />
              <Button onClick={handleSendMessage} className="bg-indigo-600 hover:bg-indigo-700">
                <Send className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </div>
      </StudentLayout>
    );
  }

  return (
    <StudentLayout>
      <div className="p-6 space-y-6">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Community</h1>
            <p className="text-gray-500 mt-1">Connect with peers, join discussions, and share knowledge</p>
          </div>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <Input 
              placeholder="Search rooms or topics..."
              className="pl-10 w-full md:w-80"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        </div>

        <Tabs defaultValue="chat" className="w-full">
          <TabsList className="mb-6">
            <TabsTrigger value="chat" className="flex items-center gap-2">
              <MessageCircle className="w-4 h-4" />
              Chat Rooms
            </TabsTrigger>
            <TabsTrigger value="forum" className="flex items-center gap-2">
              <MessageSquare className="w-4 h-4" />
              Discussion Forum
            </TabsTrigger>
          </TabsList>

          <TabsContent value="chat" className="space-y-6">
            {/* Create Room Button */}
            <div className="flex justify-end">
              <Button className="bg-indigo-600 hover:bg-indigo-700">
                <Plus className="w-4 h-4 mr-2" />
                Create Study Group
              </Button>
            </div>

            {/* Chat Rooms Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {filteredRooms.map((room) => {
                const Icon = getRoomIcon(room.type);
                return (
                  <Card 
                    key={room.id} 
                    className="hover:shadow-md transition-shadow cursor-pointer"
                    onClick={() => setActiveRoom(room)}
                  >
                    <CardContent className="p-4">
                      <div className="flex items-start gap-4">
                        <div className="w-12 h-12 bg-indigo-100 rounded-xl flex items-center justify-center flex-shrink-0">
                          <Icon className="w-6 h-6 text-indigo-600" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center justify-between">
                            <h3 className="font-semibold truncate">{room.name}</h3>
                            <Badge variant="outline" className="text-xs">{room.type}</Badge>
                          </div>
                          <p className="text-sm text-gray-500 line-clamp-1 mt-1">{room.description}</p>
                          <div className="flex items-center gap-4 mt-3 text-sm text-gray-500">
                            <span className="flex items-center gap-1">
                              <Users className="w-4 h-4" />
                              {room.members.length}
                            </span>
                            <span className="flex items-center gap-1">
                              <MessageCircle className="w-4 h-4" />
                              {room.messageCount}
                            </span>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </TabsContent>

          <TabsContent value="forum" className="space-y-6">
            {/* Create Post Button */}
            <div className="flex justify-end">
              <Button className="bg-indigo-600 hover:bg-indigo-700">
                <Plus className="w-4 h-4 mr-2" />
                New Discussion
              </Button>
            </div>

            {/* Forum Posts */}
            <div className="space-y-4">
              {mockForumPosts.map((post) => (
                <Card key={post.id} className="hover:shadow-md transition-shadow">
                  <CardContent className="p-5">
                    <div className="flex items-start gap-4">
                      <Avatar className="w-10 h-10">
                        <AvatarImage src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${post.authorId}`} />
                        <AvatarFallback>{post.authorName[0]}</AvatarFallback>
                      </Avatar>
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <span className="font-medium">{post.authorName}</span>
                          <span className="text-gray-400">•</span>
                          <span className="text-sm text-gray-500">
                            {new Date(post.createdAt).toLocaleDateString()}
                          </span>
                          <Badge variant="secondary" className="text-xs">{post.category}</Badge>
                        </div>
                        
                        <h3 className="text-lg font-semibold mb-2">{post.title}</h3>
                        <p className="text-gray-600 mb-4">{post.content}</p>
                        
                        <div className="flex items-center gap-4">
                          <Button 
                            variant="ghost" 
                            size="sm"
                            onClick={() => handleUpvote(post.id)}
                            className={upvotedPosts.has(post.id) ? 'text-indigo-600' : ''}
                          >
                            <ThumbsUp className={`w-4 h-4 mr-1 ${upvotedPosts.has(post.id) ? 'fill-current' : ''}`} />
                            {post.upvotes + (upvotedPosts.has(post.id) ? 1 : 0)}
                          </Button>
                          <Button variant="ghost" size="sm">
                            <MessageSquare className="w-4 h-4 mr-1" />
                            {post.replies.length} replies
                          </Button>
                          <div className="flex gap-2">
                            {post.tags.map((tag) => (
                              <Badge key={tag} variant="outline" className="text-xs">
                                #{tag}
                              </Badge>
                            ))}
                          </div>
                        </div>

                        {/* Replies */}
                        {post.replies.length > 0 && (
                          <div className="mt-4 space-y-3">
                            {post.replies.map((reply) => (
                              <div key={reply.id} className="pl-4 border-l-2 border-gray-200">
                                <div className="flex items-center gap-2 mb-1">
                                  <span className="font-medium text-sm">{reply.authorName}</span>
                                  <span className="text-xs text-gray-500">
                                    {new Date(reply.createdAt).toLocaleDateString()}
                                  </span>
                                </div>
                                <p className="text-sm text-gray-600">{reply.content}</p>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </StudentLayout>
  );
};

export default StudentCommunity;
