"""
Resume Builder API Routes
"""

from fastapi import APIRouter, HTTPException, Depends, BackgroundTasks
from fastapi.responses import FileResponse, HTMLResponse
from pydantic import BaseModel
from typing import Optional, List, Dict, Any
import os
import json
import logging

logger = logging.getLogger(__name__)

router = APIRouter()


class ResumeDataRequest(BaseModel):
    student_id: str
    template: str
    personal_info: Dict[str, str]
    education: List[Dict[str, Any]]
    skills: List[str]
    achievements: List[str]
    projects: Optional[List[Dict[str, Any]]] = []
    certifications: Optional[List[Dict[str, Any]]] = []
    summary: Optional[str] = ""


class TemplateRecommendationRequest(BaseModel):
    class_level: str
    branch: Optional[str] = None
    target_career: Optional[str] = None


@router.post("/templates/recommend")
async def get_template_recommendations(request: TemplateRecommendationRequest):
    """Get AI-recommended resume templates."""
    try:
        from app.services.resume_builder import get_resume_service
        from app.main import model_manager
        
        service = get_resume_service(model_manager)
        recommendations = service.get_recommended_templates(
            request.class_level,
            request.branch,
            request.target_career
        )
        
        return {"templates": recommendations}
        
    except Exception as e:
        logger.error(f"Template recommendation error: {e}")
        raise HTTPException(status_code=500, detail=str(e))


@router.post("/generate-summary")
async def generate_resume_summary(student_id: str, target_role: Optional[str] = None):
    """Generate AI-powered professional summary for resume."""
    try:
        from app.services.resume_builder import get_resume_service
        from app.main import model_manager
        
        # In production, fetch student data from database
        # For now, use mock data
        student_data = {
            "fullName": "Rahul Sharma",
            "classLevel": "10th Standard",
            "progress": {
                "overallScore": 85,
                "subjects": [
                    {"subjectName": "Mathematics", "score": 92},
                    {"subjectName": "Science", "score": 78},
                    {"subjectName": "English", "score": 82}
                ]
            },
            "achievements": [
                {"title": "Quick Learner"},
                {"title": "Math Wizard"}
            ]
        }
        
        service = get_resume_service(model_manager)
        summary = await service.generate_summary(student_data, target_role)
        
        return {"summary": summary}
        
    except Exception as e:
        logger.error(f"Summary generation error: {e}")
        raise HTTPException(status_code=500, detail=str(e))


@router.post("/suggest-skills")
async def suggest_skills(student_id: str, target_career: Optional[str] = None):
    """Get AI-suggested skills based on student profile."""
    try:
        from app.services.resume_builder import get_resume_service
        from app.main import model_manager
        
        student_data = {
            "progress": {
                "subjects": [
                    {"subjectName": "Mathematics", "score": 92},
                    {"subjectName": "Science", "score": 78},
                    {"subjectName": "English", "score": 82}
                ]
            }
        }
        
        service = get_resume_service(model_manager)
        skills = await service.suggest_skills(student_data, target_career)
        
        return {"skills": skills}
        
    except Exception as e:
        logger.error(f"Skill suggestion error: {e}")
        raise HTTPException(status_code=500, detail=str(e))


@router.post("/preview")
async def preview_resume(request: ResumeDataRequest):
    """Generate HTML preview of resume."""
    try:
        from app.services.resume_builder import ResumeData, get_resume_service
        from app.main import model_manager
        
        resume_data = ResumeData(
            personal_info=request.personal_info,
            education=request.education,
            skills=request.skills,
            achievements=request.achievements,
            projects=request.projects or [],
            certifications=request.certifications or [],
            summary=request.summary,
            template=request.template
        )
        
        service = get_resume_service(model_manager)
        html = service.generate_html_resume(resume_data)
        
        return HTMLResponse(content=html)
        
    except Exception as e:
        logger.error(f"Resume preview error: {e}")
        raise HTTPException(status_code=500, detail=str(e))


@router.post("/download/pdf")
async def download_resume_pdf(request: ResumeDataRequest):
    """Generate and download resume as PDF."""
    try:
        from app.services.resume_builder import ResumeData, get_resume_service
        from app.main import model_manager
        
        resume_data = ResumeData(
            personal_info=request.personal_info,
            education=request.education,
            skills=request.skills,
            achievements=request.achievements,
            projects=request.projects or [],
            certifications=request.certifications or [],
            summary=request.summary,
            template=request.template
        )
        
        service = get_resume_service(model_manager)
        html = service.generate_html_resume(resume_data)
        
        # Generate PDF from HTML
        # In production, use WeasyPrint or similar
        # For now, return HTML with PDF headers
        
        pdf_path = f"/tmp/resume_{request.student_id}.pdf"
        
        # Mock PDF generation
        with open(pdf_path, 'w') as f:
            f.write(html)
        
        return FileResponse(
            pdf_path,
            media_type="application/pdf",
            filename=f"resume_{request.personal_info.get('name', 'student').replace(' ', '_')}.pdf"
        )
        
    except Exception as e:
        logger.error(f"PDF generation error: {e}")
        raise HTTPException(status_code=500, detail=str(e))


@router.get("/templates")
async def get_all_templates():
    """Get all available resume templates."""
    from app.services.resume_builder import ResumeBuilderService
    
    templates = []
    for template_id, template in ResumeBuilderService.TEMPLATES.items():
        templates.append({
            "id": template_id,
            **template
        })
    
    return {"templates": templates}
