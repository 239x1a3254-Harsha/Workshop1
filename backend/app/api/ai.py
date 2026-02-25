"""
AI Services API Routes
"""

from fastapi import APIRouter, HTTPException, Depends, BackgroundTasks
from pydantic import BaseModel
from typing import Optional, List, Dict, Any
import logging

logger = logging.getLogger(__name__)

router = APIRouter()


class TextGenerationRequest(BaseModel):
    prompt: str
    context: Optional[str] = ""
    max_length: Optional[int] = 500


class TextGenerationResponse(BaseModel):
    generated_text: str
    model_used: str
    processing_time: float


class CareerGuidanceRequest(BaseModel):
    student_profile: Dict[str, Any]
    interests: Optional[List[str]] = []
    academic_scores: Optional[Dict[str, float]] = {}


class CareerGuidanceResponse(BaseModel):
    recommended_careers: List[Dict[str, Any]]
    skill_gaps: List[Dict[str, Any]]
    roadmap: List[Dict[str, Any]]


@router.post("/generate", response_model=TextGenerationResponse)
async def generate_text(request: TextGenerationRequest):
    """Generate text using AI model with fallback."""
    import time
    start_time = time.time()
    
    try:
        # Import here to avoid circular dependencies
        from app.main import model_manager
        
        if not model_manager:
            raise HTTPException(status_code=503, detail="AI service not available")
        
        result = await model_manager.generate_text(
            request.prompt,
            request.context,
            request.max_length
        )
        
        processing_time = time.time() - start_time
        
        return TextGenerationResponse(
            generated_text=result,
            model_used="smollm2-360m",
            processing_time=processing_time
        )
        
    except Exception as e:
        logger.error(f"Text generation error: {e}")
        raise HTTPException(status_code=500, detail=str(e))


@router.post("/career-guidance", response_model=CareerGuidanceResponse)
async def get_career_guidance(request: CareerGuidanceRequest):
    """Get AI-powered career guidance recommendations."""
    try:
        from app.main import model_manager
        
        # Build prompt for career guidance
        profile_summary = f"""
        Student Profile:
        - Class Level: {request.student_profile.get('classLevel', 'Unknown')}
        - Stream/Branch: {request.student_profile.get('stream', request.student_profile.get('branch', 'N/A'))}
        - Overall Score: {request.student_profile.get('progress', {}).get('overallScore', 0)}%
        - Interests: {', '.join(request.interests) if request.interests else 'Not specified'}
        """
        
        prompt = """
        Based on this student profile, recommend 3 suitable career paths. 
        For each career, provide:
        1. Career name
        2. Why it's suitable (2-3 sentences)
        3. Required skills
        4. Average salary range
        5. Growth outlook
        
        Format as JSON array.
        """
        
        if model_manager:
            ai_response = await model_manager.generate_text(prompt, profile_summary, max_length=800)
            # Parse AI response for careers
            # In production, use proper JSON parsing with validation
        
        # Return structured response (using mock data for now)
        recommended_careers = [
            {
                "name": "Software Engineer",
                "match_percentage": 92,
                "description": "Design and develop software applications and systems",
                "average_salary": "$80,000 - $150,000",
                "growth": "22% (Much faster than average)"
            },
            {
                "name": "Data Scientist",
                "match_percentage": 85,
                "description": "Analyze complex data to help organizations make decisions",
                "average_salary": "$95,000 - $165,000",
                "growth": "35% (Much faster than average)"
            },
            {
                "name": "Product Manager",
                "match_percentage": 78,
                "description": "Lead product development from conception to launch",
                "average_salary": "$90,000 - $160,000",
                "growth": "10% (Faster than average)"
            }
        ]
        
        skill_gaps = [
            {"skill": "Python Programming", "current_level": "Intermediate", "required_level": "Advanced"},
            {"skill": "Data Structures", "current_level": "Beginner", "required_level": "Advanced"},
            {"skill": "Machine Learning", "current_level": "Not started", "required_level": "Intermediate"}
        ]
        
        roadmap = [
            {"step": 1, "title": "Learn Programming Fundamentals", "duration": "3 months", "resources": ["Online courses", "Practice problems"]},
            {"step": 2, "title": "Master Data Structures & Algorithms", "duration": "4 months", "resources": ["DSA courses", "LeetCode"]},
            {"step": 3, "title": "Build Projects", "duration": "3 months", "resources": ["GitHub portfolio"]},
            {"step": 4, "title": "Internship/Job Preparation", "duration": "2 months", "resources": ["Interview prep", "Resume building"]}
        ]
        
        return CareerGuidanceResponse(
            recommended_careers=recommended_careers,
            skill_gaps=skill_gaps,
            roadmap=roadmap
        )
        
    except Exception as e:
        logger.error(f"Career guidance error: {e}")
        raise HTTPException(status_code=500, detail=str(e))


@router.post("/study-group-recommendations")
async def get_study_group_recommendations(student_id: str):
    """Get AI-recommended study group members based on learning patterns."""
    try:
        # Mock implementation - in production, use ML to find compatible study partners
        recommendations = [
            {
                "student_id": "s2",
                "name": "Priya Patel",
                "compatibility_score": 94,
                "common_subjects": ["Mathematics", "Physics"],
                "complementary_skills": "Strong in areas where you need improvement",
                "study_schedule_match": "85%"
            },
            {
                "student_id": "s4",
                "name": "Anjali Gupta",
                "compatibility_score": 88,
                "common_subjects": ["Mathematics", "Chemistry"],
                "complementary_skills": "Similar learning pace",
                "study_schedule_match": "78%"
            },
            {
                "student_id": "s6",
                "name": "Neha Gupta",
                "compatibility_score": 82,
                "common_subjects": ["Science", "English"],
                "complementary_skills": "Can help with weak areas",
                "study_schedule_match": "70%"
            }
        ]
        
        return {"recommendations": recommendations}
        
    except Exception as e:
        logger.error(f"Study group recommendation error: {e}")
        raise HTTPException(status_code=500, detail=str(e))


@router.get("/models/status")
async def get_model_status():
    """Get status of all AI models."""
    from app.main import model_manager
    
    if not model_manager:
        return {"error": "Model manager not initialized"}
    
    return model_manager.get_status()
