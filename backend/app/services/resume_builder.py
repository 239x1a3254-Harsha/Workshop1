"""
Resume Builder Service with AI-powered suggestions and PDF generation.
"""

import json
import logging
from typing import Dict, List, Optional, Any
from datetime import datetime
from dataclasses import dataclass, asdict

from app.services.model_manager import ModelManager

logger = logging.getLogger(__name__)


@dataclass
class ResumeData:
    """Resume data structure."""
    personal_info: Dict[str, str]
    education: List[Dict[str, Any]]
    skills: List[str]
    achievements: List[str]
    projects: List[Dict[str, Any]]
    certifications: List[Dict[str, Any]]
    summary: str
    template: str


class ResumeBuilderService:
    """Service for building AI-enhanced resumes."""
    
    # Available resume templates
    TEMPLATES = {
        "modern": {
            "name": "Modern Professional",
            "description": "Clean, contemporary design suitable for tech and business roles",
            "best_for": ["B.Tech", "Computer Science", "Engineering"],
            "color_scheme": "blue"
        },
        "academic": {
            "name": "Academic Excellence",
            "description": "Traditional format emphasizing education and research",
            "best_for": ["10th Standard", "Intermediate", "Science"],
            "color_scheme": "green"
        },
        "creative": {
            "name": "Creative Portfolio",
            "description": "Visually striking design for creative fields",
            "best_for": ["Arts", "Design", "Media"],
            "color_scheme": "purple"
        },
        "minimal": {
            "name": "Minimal Clean",
            "description": "Simple, elegant design that focuses on content",
            "best_for": ["All levels"],
            "color_scheme": "gray"
        },
        "technical": {
            "name": "Technical Specialist",
            "description": "Highlights technical skills and projects prominently",
            "best_for": ["CSE", "ECE", "IT", "Programming"],
            "color_scheme": "indigo"
        }
    }
    
    def __init__(self, model_manager: Optional[ModelManager] = None):
        self.model_manager = model_manager
    
    def get_recommended_templates(
        self, 
        class_level: str, 
        branch: Optional[str] = None,
        target_career: Optional[str] = None
    ) -> List[Dict[str, Any]]:
        """Get AI-recommended resume templates based on student profile."""
        recommendations = []
        
        for template_id, template in self.TEMPLATES.items():
            score = 0
            reasons = []
            
            # Score based on class level match
            if class_level in template["best_for"]:
                score += 3
                reasons.append(f"Optimized for {class_level}")
            elif "All levels" in template["best_for"]:
                score += 1
            
            # Score based on branch match
            if branch and branch in template["best_for"]:
                score += 2
                reasons.append(f"Great for {branch} students")
            
            # Score based on target career
            if target_career:
                career_lower = target_career.lower()
                if any(keyword in career_lower for keyword in ["tech", "software", "engineer"]):
                    if template_id in ["modern", "technical"]:
                        score += 2
                        reasons.append("Ideal for tech careers")
                elif any(keyword in career_lower for keyword in ["research", "academic", "science"]):
                    if template_id == "academic":
                        score += 2
                        reasons.append("Perfect for academic paths")
            
            recommendations.append({
                "id": template_id,
                "score": score,
                "reasons": reasons,
                **template
            })
        
        # Sort by score descending
        recommendations.sort(key=lambda x: x["score"], reverse=True)
        return recommendations[:3]  # Return top 3
    
    async def generate_summary(
        self, 
        student_data: Dict[str, Any],
        target_role: Optional[str] = None
    ) -> str:
        """Generate AI-powered professional summary."""
        if not self.model_manager:
            return self._generate_fallback_summary(student_data, target_role)
        
        try:
            # Build context for AI
            context = f"""You are a professional resume writer. Create a compelling 2-3 sentence professional summary for a student resume.

Student Profile:
- Name: {student_data.get('fullName', '')}
- Class Level: {student_data.get('classLevel', '')}
- Branch/Stream: {student_data.get('branch', student_data.get('stream', 'N/A'))}
- Overall Score: {student_data.get('progress', {}).get('overallScore', 0)}%
- Top Subjects: {', '.join([s['subjectName'] for s in student_data.get('progress', {}).get('subjects', [])[:3]])}
- Achievements: {len(student_data.get('achievements', []))}
"""
            
            if target_role:
                context += f"\nTarget Role: {target_role}\n"
            
            prompt = "Write a professional summary that highlights the student's strengths, academic achievements, and potential. Keep it concise and impactful."
            
            summary = await self.model_manager.generate_text(prompt, context, max_length=200)
            return summary.strip()
            
        except Exception as e:
            logger.error(f"Error generating summary: {e}")
            return self._generate_fallback_summary(student_data, target_role)
    
    def _generate_fallback_summary(
        self, 
        student_data: Dict[str, Any],
        target_role: Optional[str] = None
    ) -> str:
        """Generate fallback summary when AI is unavailable."""
        name = student_data.get('fullName', 'Student').split()[0]
        class_level = student_data.get('classLevel', '')
        overall_score = student_data.get('progress', {}).get('overallScore', 0)
        
        if target_role:
            return f"Dedicated {class_level} student with a strong academic record ({overall_score}% overall score) aspiring to build a career in {target_role}. Demonstrates consistent performance across multiple subjects with a passion for continuous learning."
        else:
            return f"Motivated {class_level} student with a {overall_score}% overall academic score. Demonstrates strong analytical skills and commitment to excellence across various subjects."
    
    async def suggest_skills(
        self, 
        student_data: Dict[str, Any],
        target_career: Optional[str] = None
    ) -> List[Dict[str, str]]:
        """Generate AI-suggested skills based on student performance."""
        skills = []
        
        # Extract skills from subject performance
        for subject in student_data.get('progress', {}).get('subjects', []):
            subject_name = subject['subjectName']
            score = subject['score']
            
            if score >= 85:
                proficiency = "Advanced"
            elif score >= 70:
                proficiency = "Intermediate"
            else:
                proficiency = "Beginner"
            
            skills.append({
                "name": subject_name,
                "proficiency": proficiency,
                "score": score,
                "source": "academic"
            })
        
        # Add career-specific skills if target career is specified
        if target_career and self.model_manager:
            try:
                context = f"Student with {len(skills)} academic skills targeting a career in {target_career}."
                prompt = f"List 5-7 key technical and soft skills needed for a {target_career} career. Format as a simple comma-separated list."
                
                response = await self.model_manager.generate_text(prompt, context, max_length=150)
                career_skills = [s.strip() for s in response.split(',') if s.strip()]
                
                for skill in career_skills[:5]:
                    skills.append({
                        "name": skill,
                        "proficiency": "Learning",
                        "score": 0,
                        "source": "recommended"
                    })
            except Exception as e:
                logger.error(f"Error suggesting career skills: {e}")
        
        # Sort by score
        skills.sort(key=lambda x: x.get('score', 0), reverse=True)
        return skills
    
    async def suggest_projects(
        self,
        student_data: Dict[str, Any],
        target_career: Optional[str] = None
    ) -> List[Dict[str, Any]]:
        """Generate AI-suggested project ideas for resume."""
        if not self.model_manager:
            return self._generate_fallback_projects(student_data, target_career)
        
        try:
            subjects = [s['subjectName'] for s in student_data.get('progress', {}).get('subjects', [])]
            
            context = f"""Student Profile:
- Class Level: {student_data.get('classLevel', '')}
- Strong Subjects: {', '.join(subjects[:3])}
- Quiz Performance: {student_data.get('progress', {}).get('quizzesTaken', 0)} quizzes taken
"""
            
            if target_career:
                context += f"- Target Career: {target_career}\n"
            
            prompt = "Suggest 3 project ideas that would strengthen this student's resume. For each, provide: project name, brief description, and technologies/skills used. Format as JSON array."
            
            response = await self.model_manager.generate_text(prompt, context, max_length=400)
            
            # Try to parse JSON response
            try:
                projects = json.loads(response)
                return projects if isinstance(projects, list) else []
            except json.JSONDecodeError:
                return self._generate_fallback_projects(student_data, target_career)
                
        except Exception as e:
            logger.error(f"Error suggesting projects: {e}")
            return self._generate_fallback_projects(student_data, target_career)
    
    def _generate_fallback_projects(
        self,
        student_data: Dict[str, Any],
        target_career: Optional[str] = None
    ) -> List[Dict[str, Any]]:
        """Generate fallback project ideas."""
        class_level = student_data.get('classLevel', '')
        
        if 'B.Tech' in class_level or 'CSE' in str(student_data.get('branch', '')):
            return [
                {
                    "name": "Personal Portfolio Website",
                    "description": "Developed a responsive portfolio website using HTML, CSS, and JavaScript",
                    "technologies": ["HTML", "CSS", "JavaScript"]
                },
                {
                    "name": "Student Management System",
                    "description": "Built a database-driven application for managing student records",
                    "technologies": ["Python", "SQL", "Flask"]
                }
            ]
        else:
            return [
                {
                    "name": "Science Fair Project",
                    "description": "Conducted independent research project with documented methodology and results",
                    "technologies": ["Research", "Data Analysis", "Presentation"]
                },
                {
                    "name": "Academic Excellence Initiative",
                    "description": "Led study group sessions helping peers improve their understanding of key concepts",
                    "technologies": ["Leadership", "Communication", "Teaching"]
                }
            ]
    
    def build_resume_data(
        self,
        student_data: Dict[str, Any],
        template: str,
        custom_sections: Optional[Dict] = None
    ) -> ResumeData:
        """Build complete resume data from student profile."""
        # Personal info
        personal_info = {
            "name": student_data.get('fullName', ''),
            "email": student_data.get('email', ''),
            "phone": student_data.get('parentPhone', ''),
            "location": "",  # Can be filled by student
            "linkedin": "",
            "portfolio": ""
        }
        
        # Education
        education = [{
            "institution": "EduVerse Academy",
            "degree": student_data.get('classLevel', ''),
            "field": student_data.get('branch', student_data.get('stream', '')),
            "score": f"{student_data.get('progress', {}).get('overallScore', 0)}%",
            "year": "Present"
        }]
        
        # Skills from performance
        skills = []
        for subject in student_data.get('progress', {}).get('subjects', []):
            if subject['score'] >= 60:
                skills.append(subject['subjectName'])
        
        # Achievements
        achievements = [
            a['title'] for a in student_data.get('achievements', [])
        ]
        
        # Projects (placeholder - can be enhanced with AI)
        projects = []
        
        # Certifications (from courses)
        certifications = []
        for course_id in student_data.get('enrolledCourses', []):
            certifications.append({
                "name": f"Course: {course_id}",
                "issuer": "EduVerse AI",
                "date": "Present"
            })
        
        return ResumeData(
            personal_info=personal_info,
            education=education,
            skills=skills,
            achievements=achievements,
            projects=projects,
            certifications=certifications,
            summary="",  # Will be generated by AI
            template=template
        )
    
    def generate_html_resume(self, resume_data: ResumeData) -> str:
        """Generate HTML resume for preview."""
        template = self.TEMPLATES.get(resume_data.template, self.TEMPLATES["modern"])
        color = template.get("color_scheme", "blue")
        
        colors = {
            "blue": {"primary": "#3b82f6", "secondary": "#dbeafe"},
            "green": {"primary": "#22c55e", "secondary": "#dcfce7"},
            "purple": {"primary": "#a855f7", "secondary": "#f3e8ff"},
            "gray": {"primary": "#6b7280", "secondary": "#f3f4f6"},
            "indigo": {"primary": "#6366f1", "secondary": "#e0e7ff"},
        }.get(color, {"primary": "#3b82f6", "secondary": "#dbeafe"})
        
        html = f"""<!DOCTYPE html>
<html>
<head>
    <meta charset="UTF-8">
    <style>
        body {{ font-family: 'Segoe UI', Arial, sans-serif; margin: 0; padding: 40px; background: white; }}
        .header {{ border-bottom: 3px solid {colors['primary']}; padding-bottom: 20px; margin-bottom: 30px; }}
        .name {{ font-size: 32px; font-weight: bold; color: {colors['primary']}; margin: 0; }}
        .contact {{ color: #666; margin-top: 10px; }}
        .section {{ margin-bottom: 25px; }}
        .section-title {{ font-size: 18px; font-weight: bold; color: {colors['primary']}; 
                         border-bottom: 2px solid {colors['secondary']}; padding-bottom: 5px; margin-bottom: 15px; }}
        .summary {{ font-style: italic; color: #444; line-height: 1.6; }}
        .item {{ margin-bottom: 15px; }}
        .item-title {{ font-weight: bold; color: #333; }}
        .item-subtitle {{ color: #666; font-size: 14px; }}
        .skills {{ display: flex; flex-wrap: wrap; gap: 10px; }}
        .skill {{ background: {colors['secondary']}; padding: 5px 12px; border-radius: 15px; font-size: 14px; }}
        .achievement {{ padding: 8px 0; border-bottom: 1px solid #eee; }}
    </style>
</head>
<body>
    <div class="header">
        <h1 class="name">{resume_data.personal_info.get('name', '')}</h1>
        <div class="contact">
            {resume_data.personal_info.get('email', '')} | 
            {resume_data.personal_info.get('phone', '')}
        </div>
    </div>
    
    <div class="section">
        <div class="section-title">Professional Summary</div>
        <p class="summary">{resume_data.summary}</p>
    </div>
    
    <div class="section">
        <div class="section-title">Education</div>
        {''.join([f"""
        <div class="item">
            <div class="item-title">{edu.get('institution', '')}</div>
            <div class="item-subtitle">{edu.get('degree', '')} - {edu.get('field', '')}</div>
            <div class="item-subtitle">Score: {edu.get('score', '')} | {edu.get('year', '')}</div>
        </div>
        """ for edu in resume_data.education])}
    </div>
    
    <div class="section">
        <div class="section-title">Skills</div>
        <div class="skills">
            {''.join([f'<span class="skill">{skill}</span>' for skill in resume_data.skills[:10]])}
        </div>
    </div>
    
    <div class="section">
        <div class="section-title">Achievements</div>
        {''.join([f'<div class="achievement">{achievement}</div>' for achievement in resume_data.achievements[:5]])}
    </div>
</body>
</html>"""
        
        return html


# Global service instance
_resume_service: Optional[ResumeBuilderService] = None


def get_resume_service(model_manager: Optional[ModelManager] = None) -> ResumeBuilderService:
    """Get or create resume builder service singleton."""
    global _resume_service
    if _resume_service is None:
        _resume_service = ResumeBuilderService(model_manager)
    return _resume_service
