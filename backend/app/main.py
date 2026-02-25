"""
EduVerse AI - Backend API
FastAPI application with AI model integration, WebSocket support, and comprehensive educational features.
"""

import asyncio
import logging
from contextlib import asynccontextmanager
from typing import Optional

from fastapi import FastAPI, WebSocket, WebSocketDisconnect, HTTPException, Depends, BackgroundTasks
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles
from fastapi.responses import FileResponse

from app.core.config import settings
from app.core.database import engine, Base
from app.api import auth, students, teachers, admin, ai, resume, virtual_lab, analytics, websocket_manager
from app.services.model_manager import ModelManager

# Configure logging
logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)

# Global model manager instance
model_manager: Optional[ModelManager] = None


@asynccontextmanager
async def lifespan(app: FastAPI):
    """Application lifespan manager for startup and shutdown events."""
    global model_manager
    
    # Startup
    logger.info("Starting up EduVerse AI Backend...")
    
    # Initialize database tables
    async with engine.begin() as conn:
        await conn.run_sync(Base.metadata.create_all)
    logger.info("Database tables created/verified")
    
    # Initialize AI model manager with lazy loading
    model_manager = ModelManager()
    logger.info("AI Model Manager initialized (models will load on first use)")
    
    yield
    
    # Shutdown
    logger.info("Shutting down EduVerse AI Backend...")
    if model_manager:
        await model_manager.cleanup()
        logger.info("AI models cleaned up")


# Create FastAPI application
app = FastAPI(
    title="EduVerse AI API",
    description="AI-powered educational platform backend with comprehensive features",
    version="2.0.0",
    lifespan=lifespan
)

# Configure CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.ALLOWED_ORIGINS,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Include API routers
app.include_router(auth.router, prefix="/api/auth", tags=["Authentication"])
app.include_router(students.router, prefix="/api/students", tags=["Students"])
app.include_router(teachers.router, prefix="/api/teachers", tags=["Teachers"])
app.include_router(admin.router, prefix="/api/admin", tags=["Admin"])
app.include_router(ai.router, prefix="/api/ai", tags=["AI Services"])
app.include_router(resume.router, prefix="/api/resume", tags=["Resume Builder"])
app.include_router(virtual_lab.router, prefix="/api/lab", tags=["Virtual Labs"])
app.include_router(analytics.router, prefix="/api/analytics", tags=["Analytics"])

# WebSocket endpoint for real-time features
@app.websocket("/ws/{room_id}")
async def websocket_endpoint(websocket: WebSocket, room_id: str):
    """WebSocket endpoint for real-time chat and notifications."""
    await websocket_manager.connect(websocket, room_id)
    try:
        while True:
            data = await websocket.receive_json()
            await websocket_manager.broadcast(room_id, data)
    except WebSocketDisconnect:
        await websocket_manager.disconnect(websocket, room_id)


@app.get("/")
async def root():
    """Root endpoint - API health check."""
    return {
        "message": "EduVerse AI API",
        "version": "2.0.0",
        "status": "operational",
        "docs": "/docs"
    }


@app.get("/health")
async def health_check():
    """Health check endpoint for monitoring."""
    return {
        "status": "healthy",
        "services": {
            "api": "operational",
            "database": "connected",
            "ai_models": model_manager.get_status() if model_manager else "unknown"
        }
    }


@app.get("/api/models/status")
async def get_model_status():
    """Get status of all AI models."""
    if model_manager:
        return model_manager.get_status()
    return {"error": "Model manager not initialized"}


# Static files for generated content (resumes, exports, etc.)
app.mount("/static", StaticFiles(directory="static"), name="static")


if __name__ == "__main__":
    import uvicorn
    uvicorn.run(
        "app.main:app",
        host=settings.HOST,
        port=settings.PORT,
        reload=settings.DEBUG,
        workers=1 if settings.DEBUG else 4
    )
