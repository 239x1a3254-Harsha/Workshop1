import React, { useState } from 'react';
import { TeacherLayout } from '@/components/layouts/TeacherLayout';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

import { Checkbox } from '@/components/ui/checkbox';
import { 
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { 
  UserPlus, 
  Upload, 
  Download, 
  CheckCircle, 
  AlertCircle,
  FileText
} from 'lucide-react';
import { toast } from 'sonner';

const TeacherAddStudent: React.FC = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [generatedCredentials, setGeneratedCredentials] = useState<{username: string; password: string} | null>(null);
  
  // Form state
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    classLevel: '',
    stream: '',
    branch: '',
    rollNumber: '',
    parentEmail: '',
    parentPhone: '',
    autoGenerateCreds: true,
    sendEmail: true
  });

  const [csvFile, setCsvFile] = useState<File | null>(null);
  const [uploadProgress, setUploadProgress] = useState(0);

  const classLevels = [
    '10th Standard',
    'Intermediate 1st Year',
    'Intermediate 2nd Year',
    'B.Tech 1st Year',
    'B.Tech 2nd Year',
    'B.Tech 3rd Year',
    'B.Tech 4th Year'
  ];

  const streams = ['MPC', 'BiPC', 'CEC', 'MEC'];
  const branches = ['CSE', 'ECE', 'Mechanical', 'Civil', 'EEE'];

  const generatePassword = () => {
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%';
    let password = '';
    for (let i = 0; i < 10; i++) {
      password += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return password;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500));

    const username = formData.email.split('@')[0];
    const password = generatePassword();
    
    setGeneratedCredentials({ username, password });
    toast.success(`Student ${formData.fullName} added successfully!`);
    setIsSubmitting(false);
  };

  const handleBulkUpload = async () => {
    if (!csvFile) {
      toast.error('Please select a CSV file');
      return;
    }

    setIsSubmitting(true);
    
    // Simulate upload progress
    for (let i = 0; i <= 100; i += 10) {
      await new Promise(resolve => setTimeout(resolve, 200));
      setUploadProgress(i);
    }

    toast.success('Bulk upload completed! 5 students added successfully.');
    setIsSubmitting(false);
    setUploadProgress(0);
    setCsvFile(null);
  };

  const downloadTemplate = () => {
    const csvContent = 'full_name,email,class,stream,branch,roll_number,parent_email,parent_phone\n' +
      'John Doe,john.doe@example.com,10th Standard,,,10A001,parent@example.com,9876543210\n' +
      'Jane Smith,jane.smith@example.com,Intermediate 1st Year,MPC,,MPC101,parent2@example.com,9876543211';
    
    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'student_import_template.csv';
    a.click();
    window.URL.revokeObjectURL(url);
    
    toast.success('Template downloaded!');
  };

  return (
    <TeacherLayout>
      <div className="p-6 space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Add Students</h1>
          <p className="text-gray-500 mt-1">
            Add students manually or upload in bulk via CSV
          </p>
        </div>

        <Tabs defaultValue="manual" className="w-full">
          <TabsList className="mb-6">
            <TabsTrigger value="manual" className="flex items-center gap-2">
              <UserPlus className="w-4 h-4" />
              Manual Entry
            </TabsTrigger>
            <TabsTrigger value="bulk" className="flex items-center gap-2">
              <Upload className="w-4 h-4" />
              Bulk Upload
            </TabsTrigger>
          </TabsList>

          <TabsContent value="manual" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Form */}
              <Card className="lg:col-span-2">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <UserPlus className="w-5 h-5 text-indigo-600" />
                    Student Information
                  </CardTitle>
                  <CardDescription>
                    Enter the student's details below
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="fullName">Full Name *</Label>
                        <Input 
                          id="fullName"
                          placeholder="Enter student's full name"
                          value={formData.fullName}
                          onChange={(e) => setFormData({...formData, fullName: e.target.value})}
                          required
                        />
                      </div>
                      
                      <div className="space-y-2">
                        <Label htmlFor="email">Email Address *</Label>
                        <Input 
                          id="email"
                          type="email"
                          placeholder="student@example.com"
                          value={formData.email}
                          onChange={(e) => setFormData({...formData, email: e.target.value})}
                          required
                        />
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="classLevel">Class/Grade *</Label>
                        <Select 
                          value={formData.classLevel} 
                          onValueChange={(value) => setFormData({...formData, classLevel: value, stream: '', branch: ''})}
                        >
                          <SelectTrigger>
                            <SelectValue placeholder="Select class" />
                          </SelectTrigger>
                          <SelectContent>
                            {classLevels.map(cls => (
                              <SelectItem key={cls} value={cls}>{cls}</SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="rollNumber">Roll Number</Label>
                        <Input 
                          id="rollNumber"
                          placeholder="e.g., 10A001"
                          value={formData.rollNumber}
                          onChange={(e) => setFormData({...formData, rollNumber: e.target.value})}
                        />
                      </div>

                      {/* Conditional fields based on class */}
                      {formData.classLevel.includes('Intermediate') && (
                        <div className="space-y-2">
                          <Label htmlFor="stream">Stream *</Label>
                          <Select 
                            value={formData.stream} 
                            onValueChange={(value) => setFormData({...formData, stream: value})}
                          >
                            <SelectTrigger>
                              <SelectValue placeholder="Select stream" />
                            </SelectTrigger>
                            <SelectContent>
                              {streams.map(stream => (
                                <SelectItem key={stream} value={stream}>{stream}</SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                        </div>
                      )}

                      {formData.classLevel.includes('B.Tech') && (
                        <div className="space-y-2">
                          <Label htmlFor="branch">Branch *</Label>
                          <Select 
                            value={formData.branch} 
                            onValueChange={(value) => setFormData({...formData, branch: value})}
                          >
                            <SelectTrigger>
                              <SelectValue placeholder="Select branch" />
                            </SelectTrigger>
                            <SelectContent>
                              {branches.map(branch => (
                                <SelectItem key={branch} value={branch}>{branch}</SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                        </div>
                      )}

                      <div className="space-y-2">
                        <Label htmlFor="parentEmail">Parent Email</Label>
                        <Input 
                          id="parentEmail"
                          type="email"
                          placeholder="parent@example.com"
                          value={formData.parentEmail}
                          onChange={(e) => setFormData({...formData, parentEmail: e.target.value})}
                        />
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="parentPhone">Parent Phone</Label>
                        <Input 
                          id="parentPhone"
                          placeholder="9876543210"
                          value={formData.parentPhone}
                          onChange={(e) => setFormData({...formData, parentPhone: e.target.value})}
                        />
                      </div>
                    </div>

                    <div className="space-y-4 pt-4 border-t">
                      <div className="flex items-center space-x-2">
                        <Checkbox 
                          id="autoGenerateCreds"
                          checked={formData.autoGenerateCreds}
                          onCheckedChange={(checked) => 
                            setFormData({...formData, autoGenerateCreds: checked as boolean})
                          }
                        />
                        <Label htmlFor="autoGenerateCreds" className="font-normal">
                          Auto-generate login credentials
                        </Label>
                      </div>
                      
                      <div className="flex items-center space-x-2">
                        <Checkbox 
                          id="sendEmail"
                          checked={formData.sendEmail}
                          onCheckedChange={(checked) => 
                            setFormData({...formData, sendEmail: checked as boolean})
                          }
                        />
                        <Label htmlFor="sendEmail" className="font-normal">
                          Send credentials via email to student and parent
                        </Label>
                      </div>
                    </div>

                    <Button 
                      type="submit" 
                      className="w-full bg-indigo-600 hover:bg-indigo-700"
                      disabled={isSubmitting}
                    >
                      {isSubmitting ? 'Adding Student...' : 'Add Student'}
                    </Button>
                  </form>
                </CardContent>
              </Card>

              {/* Info Panel */}
              <div className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">How It Works</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex items-start gap-3">
                      <div className="w-8 h-8 bg-indigo-100 rounded-full flex items-center justify-center flex-shrink-0">
                        <span className="font-bold text-indigo-600 text-sm">1</span>
                      </div>
                      <div>
                        <p className="font-medium text-sm">Fill Student Details</p>
                        <p className="text-xs text-gray-500">Enter all required information</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <div className="w-8 h-8 bg-indigo-100 rounded-full flex items-center justify-center flex-shrink-0">
                        <span className="font-bold text-indigo-600 text-sm">2</span>
                      </div>
                      <div>
                        <p className="font-medium text-sm">Generate Credentials</p>
                        <p className="text-xs text-gray-500">System creates secure login</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <div className="w-8 h-8 bg-indigo-100 rounded-full flex items-center justify-center flex-shrink-0">
                        <span className="font-bold text-indigo-600 text-sm">3</span>
                      </div>
                      <div>
                        <p className="font-medium text-sm">Send Invites</p>
                        <p className="text-xs text-gray-500">Email sent automatically</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {generatedCredentials && (
                  <Card className="border-green-200 bg-green-50">
                    <CardHeader>
                      <CardTitle className="text-lg flex items-center gap-2 text-green-700">
                        <CheckCircle className="w-5 h-5" />
                        Student Added!
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      <div className="p-3 bg-white rounded-lg border">
                        <p className="text-sm text-gray-500">Username</p>
                        <p className="font-mono font-medium">{generatedCredentials.username}</p>
                      </div>
                      <div className="p-3 bg-white rounded-lg border">
                        <p className="text-sm text-gray-500">Password</p>
                        <p className="font-mono font-medium">{generatedCredentials.password}</p>
                      </div>
                      <p className="text-xs text-gray-500">
                        Credentials have been sent to the student's email.
                      </p>
                    </CardContent>
                  </Card>
                )}
              </div>
            </div>
          </TabsContent>

          <TabsContent value="bulk" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <Card className="lg:col-span-2">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Upload className="w-5 h-5 text-indigo-600" />
                    Bulk Upload Students
                  </CardTitle>
                  <CardDescription>
                    Upload a CSV file with multiple student records
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  {/* Template Download */}
                  <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
                    <div className="flex items-start gap-4">
                      <FileText className="w-8 h-8 text-blue-600" />
                      <div className="flex-1">
                        <h4 className="font-medium text-blue-900">Download Template</h4>
                        <p className="text-sm text-blue-700 mb-3">
                          Use our CSV template to ensure correct formatting
                        </p>
                        <Button variant="outline" size="sm" onClick={downloadTemplate}>
                          <Download className="w-4 h-4 mr-2" />
                          Download CSV Template
                        </Button>
                      </div>
                    </div>
                  </div>

                  {/* File Upload */}
                  <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center">
                    <Upload className="w-12 h-12 mx-auto text-gray-400 mb-4" />
                    <h4 className="font-medium text-gray-900 mb-2">Upload CSV File</h4>
                    <p className="text-sm text-gray-500 mb-4">
                      Drag and drop your file here, or click to browse
                    </p>
                    <Input 
                      type="file" 
                      accept=".csv"
                      className="hidden"
                      id="csv-upload"
                      onChange={(e) => setCsvFile(e.target.files?.[0] || null)}
                    />
                    <Label htmlFor="csv-upload">
                      <Button variant="outline" className="cursor-pointer" asChild>
                        <span>Browse Files</span>
                      </Button>
                    </Label>
                    {csvFile && (
                      <div className="mt-4 p-3 bg-gray-50 rounded-lg flex items-center justify-between">
                        <span className="text-sm">{csvFile.name}</span>
                        <Button 
                          variant="ghost" 
                          size="sm" 
                          onClick={() => setCsvFile(null)}
                        >
                          Remove
                        </Button>
                      </div>
                    )}
                  </div>

                  {/* Progress */}
                  {uploadProgress > 0 && (
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span>Uploading...</span>
                        <span>{uploadProgress}%</span>
                      </div>
                      <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                        <div 
                          className="h-full bg-indigo-600 transition-all duration-300"
                          style={{ width: `${uploadProgress}%` }}
                        />
                      </div>
                    </div>
                  )}

                  <Button 
                    className="w-full bg-indigo-600 hover:bg-indigo-700"
                    onClick={handleBulkUpload}
                    disabled={!csvFile || isSubmitting}
                  >
                    {isSubmitting ? 'Uploading...' : 'Upload Students'}
                  </Button>
                </CardContent>
              </Card>

              {/* Instructions */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">CSV Format</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="text-sm space-y-2">
                    <p className="font-medium">Required Columns:</p>
                    <ul className="space-y-1 text-gray-600">
                      <li>• full_name</li>
                      <li>• email</li>
                      <li>• class</li>
                    </ul>
                  </div>
                  <div className="text-sm space-y-2">
                    <p className="font-medium">Optional Columns:</p>
                    <ul className="space-y-1 text-gray-600">
                      <li>• stream/branch</li>
                      <li>• roll_number</li>
                      <li>• parent_email</li>
                      <li>• parent_phone</li>
                    </ul>
                  </div>
                  <div className="p-3 bg-yellow-50 rounded-lg border border-yellow-200">
                    <div className="flex items-start gap-2">
                      <AlertCircle className="w-4 h-4 text-yellow-600 mt-0.5" />
                      <p className="text-xs text-yellow-700">
                        Make sure all email addresses are unique and valid.
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </TeacherLayout>
  );
};

export default TeacherAddStudent;
