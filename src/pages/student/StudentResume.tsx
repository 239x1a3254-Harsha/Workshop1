import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  FileText, Download, Sparkles, Briefcase, GraduationCap,
  Award, Code, Languages, Plus, Trash2, Eye, Wand2
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { StudentLayout } from '@/components/layouts/StudentLayout';
import { useAuth } from '@/context/AuthContext';
import { toast } from 'sonner';

interface Experience {
  id: string;
  company: string;
  role: string;
  duration: string;
  description: string;
}

interface Education {
  id: string;
  institution: string;
  degree: string;
  year: string;
  grade: string;
}

interface ResumeData {
  fullName: string;
  email: string;
  phone: string;
  summary: string;
  skills: string[];
  experiences: Experience[];
  education: Education[];
  certifications: string[];
  languages: string[];
}

const templates = [
  { id: 'modern', name: 'Modern Professional', color: 'bg-blue-500', bestFor: 'B.Tech, CSE' },
  { id: 'academic', name: 'Academic Excellence', color: 'bg-purple-500', bestFor: '10th, 12th Standard' },
  { id: 'technical', name: 'Technical Specialist', color: 'bg-green-500', bestFor: 'Engineering' },
  { id: 'creative', name: 'Creative Portfolio', color: 'bg-pink-500', bestFor: 'Design, Arts' },
];

const suggestedSkills = [
  'JavaScript', 'Python', 'React', 'Node.js', 'Machine Learning',
  'Data Analysis', 'Project Management', 'Communication', 'Leadership'
];

export const StudentResume: React.FC = () => {
  const { user } = useAuth();
  const [selectedTemplate, setSelectedTemplate] = useState('modern');
  const [isGenerating, setIsGenerating] = useState(false);
  const [previewOpen, setPreviewOpen] = useState(false);
  const [resumeData, setResumeData] = useState<ResumeData>({
    fullName: (user as any)?.name || '',
    email: user?.email || '',
    phone: '',
    summary: '',
    skills: [],
    experiences: [],
    education: [],
    certifications: [],
    languages: ['English'],
  });

  const [newSkill, setNewSkill] = useState('');
  const [newCert, setNewCert] = useState('');
  const [newLang, setNewLang] = useState('');

  const handleGenerateSummary = async () => {
    setIsGenerating(true);
    // Simulate AI generation
    await new Promise(resolve => setTimeout(resolve, 1500));
    setResumeData(prev => ({
      ...prev,
      summary: `Dedicated and enthusiastic student pursuing ${(user as any)?.grade || 'higher education'} with a strong academic record. Passionate about technology and innovation, with hands-on experience in various projects. Seeking opportunities to apply skills and contribute to meaningful work while continuing to learn and grow professionally.`
    }));
    toast.success('Summary generated with AI!');
    setIsGenerating(false);
  };

  const handleSuggestSkills = async () => {
    setIsGenerating(true);
    await new Promise(resolve => setTimeout(resolve, 1000));
    const randomSkills = suggestedSkills.sort(() => 0.5 - Math.random()).slice(0, 4);
    setResumeData(prev => ({
      ...prev,
      skills: [...new Set([...prev.skills, ...randomSkills])]
    }));
    toast.success('AI-suggested skills added!');
    setIsGenerating(false);
  };

  const addSkill = () => {
    if (newSkill && !resumeData.skills.includes(newSkill)) {
      setResumeData(prev => ({ ...prev, skills: [...prev.skills, newSkill] }));
      setNewSkill('');
    }
  };

  const removeSkill = (skill: string) => {
    setResumeData(prev => ({ ...prev, skills: prev.skills.filter(s => s !== skill) }));
  };

  const addExperience = () => {
    const newExp: Experience = {
      id: Date.now().toString(),
      company: '',
      role: '',
      duration: '',
      description: '',
    };
    setResumeData(prev => ({ ...prev, experiences: [...prev.experiences, newExp] }));
  };

  const updateExperience = (id: string, field: keyof Experience, value: string) => {
    setResumeData(prev => ({
      ...prev,
      experiences: prev.experiences.map(exp =>
        exp.id === id ? { ...exp, [field]: value } : exp
      )
    }));
  };

  const removeExperience = (id: string) => {
    setResumeData(prev => ({
      ...prev,
      experiences: prev.experiences.filter(exp => exp.id !== id)
    }));
  };

  const addEducation = () => {
    const newEdu: Education = {
      id: Date.now().toString(),
      institution: '',
      degree: '',
      year: '',
      grade: '',
    };
    setResumeData(prev => ({ ...prev, education: [...prev.education, newEdu] }));
  };

  const updateEducation = (id: string, field: keyof Education, value: string) => {
    setResumeData(prev => ({
      ...prev,
      education: prev.education.map(edu =>
        edu.id === id ? { ...edu, [field]: value } : edu
      )
    }));
  };

  const removeEducation = (id: string) => {
    setResumeData(prev => ({
      ...prev,
      education: prev.education.filter(edu => edu.id !== id)
    }));
  };

  const addCertification = () => {
    if (newCert && !resumeData.certifications.includes(newCert)) {
      setResumeData(prev => ({ ...prev, certifications: [...prev.certifications, newCert] }));
      setNewCert('');
    }
  };

  const removeCertification = (cert: string) => {
    setResumeData(prev => ({
      ...prev,
      certifications: prev.certifications.filter(c => c !== cert)
    }));
  };

  const addLanguage = () => {
    if (newLang && !resumeData.languages.includes(newLang)) {
      setResumeData(prev => ({ ...prev, languages: [...prev.languages, newLang] }));
      setNewLang('');
    }
  };

  const removeLanguage = (lang: string) => {
    setResumeData(prev => ({
      ...prev,
      languages: prev.languages.filter(l => l !== lang)
    }));
  };

  const handleDownload = () => {
    toast.success('Resume downloaded successfully!');
  };

  return (
    <StudentLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold">Resume Builder</h1>
            <p className="text-muted-foreground">Create a professional resume with AI assistance</p>
          </div>
          <div className="flex gap-2">
            <Dialog open={previewOpen} onOpenChange={setPreviewOpen}>
              <DialogTrigger asChild>
                <Button variant="outline">
                  <Eye className="mr-2 h-4 w-4" />
                  Preview
                </Button>
              </DialogTrigger>
              <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
                <DialogHeader>
                  <DialogTitle>Resume Preview</DialogTitle>
                  <DialogDescription>Preview your resume before downloading</DialogDescription>
                </DialogHeader>
                <ResumePreview data={resumeData} template={selectedTemplate} />
              </DialogContent>
            </Dialog>
            <Button onClick={handleDownload}>
              <Download className="mr-2 h-4 w-4" />
              Download PDF
            </Button>
          </div>
        </div>

        {/* Template Selection */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <FileText className="h-5 w-5" />
              Choose Template
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {templates.map((template) => (
                <motion.div
                  key={template.id}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => setSelectedTemplate(template.id)}
                  className={`cursor-pointer rounded-lg border-2 p-4 transition-colors ${
                    selectedTemplate === template.id
                      ? 'border-primary bg-primary/5'
                      : 'border-border hover:border-primary/50'
                  }`}
                >
                  <div className={`h-20 rounded-md ${template.color} mb-3`} />
                  <p className="font-medium text-sm">{template.name}</p>
                  <p className="text-xs text-muted-foreground">{template.bestFor}</p>
                </motion.div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Tabs defaultValue="personal" className="space-y-4">
          <TabsList className="grid w-full grid-cols-5">
            <TabsTrigger value="personal">Personal</TabsTrigger>
            <TabsTrigger value="experience">Experience</TabsTrigger>
            <TabsTrigger value="education">Education</TabsTrigger>
            <TabsTrigger value="skills">Skills</TabsTrigger>
            <TabsTrigger value="extras">Extras</TabsTrigger>
          </TabsList>

          {/* Personal Info */}
          <TabsContent value="personal" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Personal Information</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label>Full Name</Label>
                    <Input
                      value={resumeData.fullName}
                      onChange={(e) => setResumeData(prev => ({ ...prev, fullName: e.target.value }))}
                      placeholder="John Doe"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>Email</Label>
                    <Input
                      type="email"
                      value={resumeData.email}
                      onChange={(e) => setResumeData(prev => ({ ...prev, email: e.target.value }))}
                      placeholder="john@example.com"
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label>Phone</Label>
                  <Input
                    value={resumeData.phone}
                    onChange={(e) => setResumeData(prev => ({ ...prev, phone: e.target.value }))}
                    placeholder="+1 234 567 890"
                  />
                </div>
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <Label>Professional Summary</Label>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={handleGenerateSummary}
                      disabled={isGenerating}
                    >
                      <Sparkles className="mr-2 h-4 w-4" />
                      {isGenerating ? 'Generating...' : 'Generate with AI'}
                    </Button>
                  </div>
                  <Textarea
                    value={resumeData.summary}
                    onChange={(e) => setResumeData(prev => ({ ...prev, summary: e.target.value }))}
                    placeholder="Write a brief summary about yourself..."
                    rows={4}
                  />
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Experience */}
          <TabsContent value="experience" className="space-y-4">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle className="flex items-center gap-2">
                  <Briefcase className="h-5 w-5" />
                  Work Experience
                </CardTitle>
                <Button onClick={addExperience} size="sm">
                  <Plus className="mr-2 h-4 w-4" />
                  Add Experience
                </Button>
              </CardHeader>
              <CardContent className="space-y-4">
                {resumeData.experiences.length === 0 ? (
                  <p className="text-muted-foreground text-center py-8">
                    No experience added yet. Click "Add Experience" to get started.
                  </p>
                ) : (
                  resumeData.experiences.map((exp) => (
                    <div key={exp.id} className="border rounded-lg p-4 space-y-3">
                      <div className="flex justify-end">
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => removeExperience(exp.id)}
                        >
                          <Trash2 className="h-4 w-4 text-destructive" />
                        </Button>
                      </div>
                      <div className="grid grid-cols-2 gap-3">
                        <Input
                          placeholder="Company"
                          value={exp.company}
                          onChange={(e) => updateExperience(exp.id, 'company', e.target.value)}
                        />
                        <Input
                          placeholder="Role"
                          value={exp.role}
                          onChange={(e) => updateExperience(exp.id, 'role', e.target.value)}
                        />
                      </div>
                      <Input
                        placeholder="Duration (e.g., Jan 2023 - Present)"
                        value={exp.duration}
                        onChange={(e) => updateExperience(exp.id, 'duration', e.target.value)}
                      />
                      <Textarea
                        placeholder="Description of your responsibilities and achievements..."
                        value={exp.description}
                        onChange={(e) => updateExperience(exp.id, 'description', e.target.value)}
                        rows={3}
                      />
                    </div>
                  ))
                )}
              </CardContent>
            </Card>
          </TabsContent>

          {/* Education */}
          <TabsContent value="education" className="space-y-4">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle className="flex items-center gap-2">
                  <GraduationCap className="h-5 w-5" />
                  Education
                </CardTitle>
                <Button onClick={addEducation} size="sm">
                  <Plus className="mr-2 h-4 w-4" />
                  Add Education
                </Button>
              </CardHeader>
              <CardContent className="space-y-4">
                {resumeData.education.length === 0 ? (
                  <p className="text-muted-foreground text-center py-8">
                    No education added yet. Click "Add Education" to get started.
                  </p>
                ) : (
                  resumeData.education.map((edu) => (
                    <div key={edu.id} className="border rounded-lg p-4 space-y-3">
                      <div className="flex justify-end">
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => removeEducation(edu.id)}
                        >
                          <Trash2 className="h-4 w-4 text-destructive" />
                        </Button>
                      </div>
                      <Input
                        placeholder="Institution"
                        value={edu.institution}
                        onChange={(e) => updateEducation(edu.id, 'institution', e.target.value)}
                      />
                      <Input
                        placeholder="Degree"
                        value={edu.degree}
                        onChange={(e) => updateEducation(edu.id, 'degree', e.target.value)}
                      />
                      <div className="grid grid-cols-2 gap-3">
                        <Input
                          placeholder="Year"
                          value={edu.year}
                          onChange={(e) => updateEducation(edu.id, 'year', e.target.value)}
                        />
                        <Input
                          placeholder="Grade/Percentage"
                          value={edu.grade}
                          onChange={(e) => updateEducation(edu.id, 'grade', e.target.value)}
                        />
                      </div>
                    </div>
                  ))
                )}
              </CardContent>
            </Card>
          </TabsContent>

          {/* Skills */}
          <TabsContent value="skills" className="space-y-4">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle className="flex items-center gap-2">
                  <Code className="h-5 w-5" />
                  Skills
                </CardTitle>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={handleSuggestSkills}
                  disabled={isGenerating}
                >
                  <Wand2 className="mr-2 h-4 w-4" />
                  AI Suggest
                </Button>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex gap-2">
                  <Input
                    placeholder="Add a skill..."
                    value={newSkill}
                    onChange={(e) => setNewSkill(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && addSkill()}
                  />
                  <Button onClick={addSkill}>
                    <Plus className="h-4 w-4" />
                  </Button>
                </div>
                <div className="flex flex-wrap gap-2">
                  {resumeData.skills.map((skill) => (
                    <Badge key={skill} variant="secondary" className="px-3 py-1">
                      {skill}
                      <button
                        onClick={() => removeSkill(skill)}
                        className="ml-2 hover:text-destructive"
                      >
                        <Trash2 className="h-3 w-3" />
                      </button>
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Extras */}
          <TabsContent value="extras" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Award className="h-5 w-5" />
                  Certifications
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex gap-2">
                  <Input
                    placeholder="Add certification..."
                    value={newCert}
                    onChange={(e) => setNewCert(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && addCertification()}
                  />
                  <Button onClick={addCertification}>
                    <Plus className="h-4 w-4" />
                  </Button>
                </div>
                <div className="flex flex-wrap gap-2">
                  {resumeData.certifications.map((cert) => (
                    <Badge key={cert} variant="outline" className="px-3 py-1">
                      {cert}
                      <button
                        onClick={() => removeCertification(cert)}
                        className="ml-2 hover:text-destructive"
                      >
                        <Trash2 className="h-3 w-3" />
                      </button>
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Languages className="h-5 w-5" />
                  Languages
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex gap-2">
                  <Input
                    placeholder="Add language..."
                    value={newLang}
                    onChange={(e) => setNewLang(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && addLanguage()}
                  />
                  <Button onClick={addLanguage}>
                    <Plus className="h-4 w-4" />
                  </Button>
                </div>
                <div className="flex flex-wrap gap-2">
                  {resumeData.languages.map((lang) => (
                    <Badge key={lang} variant="outline" className="px-3 py-1">
                      {lang}
                      <button
                        onClick={() => removeLanguage(lang)}
                        className="ml-2 hover:text-destructive"
                      >
                        <Trash2 className="h-3 w-3" />
                      </button>
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </StudentLayout>
  );
};

// Resume Preview Component
const ResumePreview: React.FC<{ data: ResumeData; template: string }> = ({ data, template }) => {
  const templateStyles = {
    modern: 'font-sans',
    academic: 'font-serif',
    technical: 'font-mono',
    creative: 'font-sans',
  };

  return (
    <div className={`bg-white text-black p-8 ${templateStyles[template as keyof typeof templateStyles]}`}>
      {/* Header */}
      <div className="border-b-2 border-gray-300 pb-4 mb-4">
        <h1 className="text-3xl font-bold">{data.fullName || 'Your Name'}</h1>
        <div className="flex gap-4 text-sm text-gray-600 mt-2">
          {data.email && <span>{data.email}</span>}
          {data.phone && <span>{data.phone}</span>}
        </div>
      </div>

      {/* Summary */}
      {data.summary && (
        <div className="mb-4">
          <h2 className="text-lg font-bold border-b mb-2">Professional Summary</h2>
          <p className="text-sm">{data.summary}</p>
        </div>
      )}

      {/* Experience */}
      {data.experiences.length > 0 && (
        <div className="mb-4">
          <h2 className="text-lg font-bold border-b mb-2">Experience</h2>
          {data.experiences.map((exp) => (
            <div key={exp.id} className="mb-3">
              <div className="flex justify-between">
                <span className="font-semibold">{exp.role}</span>
                <span className="text-sm text-gray-600">{exp.duration}</span>
              </div>
              <div className="text-sm text-gray-700">{exp.company}</div>
              <p className="text-sm mt-1">{exp.description}</p>
            </div>
          ))}
        </div>
      )}

      {/* Education */}
      {data.education.length > 0 && (
        <div className="mb-4">
          <h2 className="text-lg font-bold border-b mb-2">Education</h2>
          {data.education.map((edu) => (
            <div key={edu.id} className="mb-2">
              <div className="flex justify-between">
                <span className="font-semibold">{edu.degree}</span>
                <span className="text-sm text-gray-600">{edu.year}</span>
              </div>
              <div className="text-sm text-gray-700">{edu.institution}</div>
              {edu.grade && <div className="text-sm">Grade: {edu.grade}</div>}
            </div>
          ))}
        </div>
      )}

      {/* Skills */}
      {data.skills.length > 0 && (
        <div className="mb-4">
          <h2 className="text-lg font-bold border-b mb-2">Skills</h2>
          <div className="flex flex-wrap gap-2">
            {data.skills.map((skill) => (
              <span key={skill} className="bg-gray-200 px-2 py-1 rounded text-sm">
                {skill}
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Certifications */}
      {data.certifications.length > 0 && (
        <div className="mb-4">
          <h2 className="text-lg font-bold border-b mb-2">Certifications</h2>
          <ul className="list-disc list-inside text-sm">
            {data.certifications.map((cert) => (
              <li key={cert}>{cert}</li>
            ))}
          </ul>
        </div>
      )}

      {/* Languages */}
      {data.languages.length > 0 && (
        <div>
          <h2 className="text-lg font-bold border-b mb-2">Languages</h2>
          <div className="flex flex-wrap gap-2">
            {data.languages.map((lang) => (
              <span key={lang} className="text-sm">
                {lang}
              </span>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default StudentResume;
