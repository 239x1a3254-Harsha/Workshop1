import React, { useState } from 'react';
import { AdminLayout } from '@/components/layouts/AdminLayout';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  Dialog, 
  DialogContent, 
  DialogHeader, 
  DialogTitle, 
  DialogDescription,
  DialogFooter
} from '@/components/ui/dialog';
import { 
  UserCheck, 
  GraduationCap, 
  CheckCircle, 
  XCircle, 
  Mail,
  Calendar,
  FileText,
  AlertCircle
} from 'lucide-react';
import { mockTeacherApprovals, mockTeachers } from '@/data/mockData';
import { toast } from 'sonner';

const AdminTeachers: React.FC = () => {
  const [approvals, setApprovals] = useState(mockTeacherApprovals);
  const [selectedTeacher, setSelectedTeacher] = useState<typeof mockTeacherApprovals[0] | null>(null);
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  const pendingApprovals = approvals.filter(a => a.status === 'pending');
  const approvedTeachers = mockTeachers.filter(t => t.isApproved);

  const handleViewDetails = (teacher: typeof mockTeacherApprovals[0]) => {
    setSelectedTeacher(teacher);
    setIsDialogOpen(true);
  };

  const handleApprove = (teacherId: string) => {
    setApprovals(approvals.map(a => 
      a.teacherId === teacherId ? { ...a, status: 'approved' } : a
    ));
    toast.success('Teacher approved successfully');
    setIsDialogOpen(false);
  };

  const handleReject = (teacherId: string) => {
    setApprovals(approvals.map(a => 
      a.teacherId === teacherId ? { ...a, status: 'rejected' } : a
    ));
    toast.error('Teacher application rejected');
    setIsDialogOpen(false);
  };

  return (
    <AdminLayout>
      <div className="p-6 space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Teacher Approvals</h1>
          <p className="text-gray-500 mt-1">
            Review and approve teacher applications
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-yellow-100 rounded-lg flex items-center justify-center">
                  <AlertCircle className="w-5 h-5 text-yellow-600" />
                </div>
                <div>
                  <p className="text-2xl font-bold">{pendingApprovals.length}</p>
                  <p className="text-sm text-gray-500">Pending</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                  <CheckCircle className="w-5 h-5 text-green-600" />
                </div>
                <div>
                  <p className="text-2xl font-bold">{approvedTeachers.length}</p>
                  <p className="text-sm text-gray-500">Approved</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-indigo-100 rounded-lg flex items-center justify-center">
                  <UserCheck className="w-5 h-5 text-indigo-600" />
                </div>
                <div>
                  <p className="text-2xl font-bold">{mockTeachers.length}</p>
                  <p className="text-sm text-gray-500">Total Teachers</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                  <GraduationCap className="w-5 h-5 text-blue-600" />
                </div>
                <div>
                  <p className="text-2xl font-bold">
                    {mockTeachers.reduce((acc, t) => acc + t.monitoredStudents.length, 0)}
                  </p>
                  <p className="text-sm text-gray-500">Total Students</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Pending Approvals */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <AlertCircle className="w-5 h-5 text-yellow-500" />
              Pending Approvals
            </CardTitle>
            <CardDescription>
              Teachers waiting for approval to join the platform
            </CardDescription>
          </CardHeader>
          <CardContent>
            {pendingApprovals.length > 0 ? (
              <div className="space-y-4">
                {pendingApprovals.map((teacher) => (
                  <div key={teacher.teacherId} className="flex items-center gap-4 p-4 border rounded-lg hover:bg-gray-50">
                    <div className="w-14 h-14 bg-indigo-100 rounded-xl flex items-center justify-center">
                      <span className="text-xl font-bold text-indigo-600">{teacher.fullName.charAt(0)}</span>
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-3">
                        <h3 className="font-semibold text-lg">{teacher.fullName}</h3>
                        <Badge variant="outline" className="text-yellow-600 border-yellow-300">
                          Pending
                        </Badge>
                      </div>
                      <div className="flex flex-wrap gap-4 mt-1 text-sm text-gray-500">
                        <span className="flex items-center gap-1">
                          <Mail className="w-4 h-4" />
                          {teacher.email}
                        </span>
                        <span className="flex items-center gap-1">
                          <GraduationCap className="w-4 h-4" />
                          {teacher.qualification}
                        </span>
                        <span className="flex items-center gap-1">
                          <FileText className="w-4 h-4" />
                          {teacher.specialization}
                        </span>
                        <span className="flex items-center gap-1">
                          <Calendar className="w-4 h-4" />
                          Applied: {new Date(teacher.appliedAt).toLocaleDateString()}
                        </span>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <Button 
                        variant="outline" 
                        onClick={() => handleViewDetails(teacher)}
                      >
                        View Details
                      </Button>
                      <Button 
                        className="bg-green-600 hover:bg-green-700"
                        onClick={() => handleApprove(teacher.teacherId)}
                      >
                        <CheckCircle className="w-4 h-4 mr-2" />
                        Approve
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-12">
                <CheckCircle className="w-16 h-16 mx-auto text-green-500 mb-4" />
                <h3 className="text-lg font-medium text-gray-900 mb-2">All Caught Up!</h3>
                <p className="text-gray-500">No pending teacher approvals at the moment.</p>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Approved Teachers */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <UserCheck className="w-5 h-5 text-green-500" />
              Approved Teachers
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {approvedTeachers.map((teacher) => (
                <div key={teacher.id} className="p-4 border rounded-lg">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center">
                      <span className="font-bold text-green-600">{teacher.fullName.charAt(0)}</span>
                    </div>
                    <div>
                      <h4 className="font-semibold">{teacher.fullName}</h4>
                      <p className="text-sm text-gray-500">{teacher.specialization}</p>
                    </div>
                  </div>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-gray-500">Students:</span>
                      <span className="font-medium">{teacher.monitoredStudents.length}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-500">Classes:</span>
                      <span className="font-medium">{teacher.classes.length}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-500">Joined:</span>
                      <span className="font-medium">{new Date(teacher.joiningDate).toLocaleDateString()}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Teacher Details Dialog */}
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogContent className="max-w-lg">
            <DialogHeader>
              <DialogTitle>Teacher Application Details</DialogTitle>
              <DialogDescription>
                Review the teacher's qualifications and information
              </DialogDescription>
            </DialogHeader>
            
            {selectedTeacher && (
              <div className="space-y-4 py-4">
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 bg-indigo-100 rounded-xl flex items-center justify-center">
                    <span className="text-2xl font-bold text-indigo-600">{selectedTeacher.fullName.charAt(0)}</span>
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg">{selectedTeacher.fullName}</h3>
                    <p className="text-sm text-gray-500">{selectedTeacher.email}</p>
                  </div>
                </div>

                <div className="space-y-3">
                  <div className="p-3 bg-gray-50 rounded-lg">
                    <p className="text-sm text-gray-500">Qualification</p>
                    <p className="font-medium">{selectedTeacher.qualification}</p>
                  </div>
                  <div className="p-3 bg-gray-50 rounded-lg">
                    <p className="text-sm text-gray-500">Specialization</p>
                    <p className="font-medium">{selectedTeacher.specialization}</p>
                  </div>
                  <div className="p-3 bg-gray-50 rounded-lg">
                    <p className="text-sm text-gray-500">Applied On</p>
                    <p className="font-medium">{new Date(selectedTeacher.appliedAt).toLocaleDateString()}</p>
                  </div>
                </div>
              </div>
            )}
            
            <DialogFooter className="gap-2">
              <Button 
                variant="outline" 
                onClick={() => setIsDialogOpen(false)}
              >
                Cancel
              </Button>
              <Button 
                variant="destructive"
                onClick={() => selectedTeacher && handleReject(selectedTeacher.teacherId)}
              >
                <XCircle className="w-4 h-4 mr-2" />
                Reject
              </Button>
              <Button 
                className="bg-green-600 hover:bg-green-700"
                onClick={() => selectedTeacher && handleApprove(selectedTeacher.teacherId)}
              >
                <CheckCircle className="w-4 h-4 mr-2" />
                Approve
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>
    </AdminLayout>
  );
};

export default AdminTeachers;
