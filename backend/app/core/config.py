"""
Application configuration settings.
"""

from typing import List
from pydantic_settings import BaseSettings
from pydantic import validator


class Settings(BaseSettings):
    """Application settings loaded from environment variables."""
    
    # Application
    APP_NAME: str = "EduVerse AI"
    DEBUG: bool = False
    HOST: str = "0.0.0.0"
    PORT: int = 8000
    SECRET_KEY: str = "your-secret-key-change-in-production"
    
    # CORS
    ALLOWED_ORIGINS: List[str] = [
        "http://localhost:3000",
        "http://localhost:5173",
        "http://localhost:4173",
    ]
    
    # Database
    DATABASE_URL: str = "sqlite:///./eduverse.db"
    
    # Redis (for caching and WebSocket pub/sub)
    REDIS_URL: str = "redis://localhost:6379/0"
    
    # AI Model Settings
    SMOLLM2_MODEL: str = "HuggingFaceTB/SmolLM2-360M-Instruct"
    WHISPER_MODEL: str = "openai/whisper-tiny"
    SPEECHT5_MODEL: str = "microsoft/speecht5_tts"
    
    # Model Loading Strategy
    ENABLE_AI_MODELS: bool = True
    LAZY_LOAD_MODELS: bool = True
    MODEL_CACHE_DIR: str = "./model_cache"
    
    # Email Settings (for notifications)
    SMTP_HOST: str = ""
    SMTP_PORT: int = 587
    SMTP_USER: str = ""
    SMTP_PASSWORD: str = ""
    FROM_EMAIL: str = "noreply@eduverse.ai"
    
    # File Upload Settings
    MAX_UPLOAD_SIZE: int = 10 * 1024 * 1024  # 10MB
    UPLOAD_DIR: str = "./uploads"
    STATIC_DIR: str = "./static"
    
    # JWT Settings
    JWT_ALGORITHM: str = "HS256"
    ACCESS_TOKEN_EXPIRE_MINUTES: int = 60 * 24  # 24 hours
    REFRESH_TOKEN_EXPIRE_DAYS: int = 7
    
    @validator("ALLOWED_ORIGINS", pre=True)
    def parse_allowed_origins(cls, v):
        """Parse CORS origins from string."""
        if isinstance(v, str):
            return [origin.strip() for origin in v.split(",")]
        return v
    
    class Config:
        env_file = ".env"
        case_sensitive = True


# Global settings instance
settings = Settings()
