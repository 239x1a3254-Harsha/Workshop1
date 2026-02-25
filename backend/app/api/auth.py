"""
Authentication API Routes
"""

from fastapi import APIRouter, HTTPException, Depends
from fastapi.security import HTTPBearer, HTTPAuthorizationCredentials
from pydantic import BaseModel
from datetime import timedelta
from typing import Optional

from app.core.security import (
    verify_password, 
    get_password_hash, 
    create_access_token, 
    create_refresh_token,
    decode_token,
    generate_secure_password
)

router = APIRouter()
security = HTTPBearer()


class LoginRequest(BaseModel):
    email: str
    password: str
    role: str


class LoginResponse(BaseModel):
    access_token: str
    refresh_token: str
    token_type: str
    user: dict


class RegisterRequest(BaseModel):
    email: str
    password: str
    full_name: str
    role: str


@router.post("/login", response_model=LoginResponse)
async def login(request: LoginRequest):
    """Authenticate user and return tokens."""
    # In production, verify against database
    # For demo, accept any credentials with matching email patterns
    
    if "student" in request.email:
        user = {
            "id": "s1",
            "email": request.email,
            "full_name": "Demo Student",
            "role": "student",
            "class_level": "10th Standard"
        }
    elif "teacher" in request.email or "dr." in request.email:
        user = {
            "id": "t1",
            "email": request.email,
            "full_name": "Demo Teacher",
            "role": "teacher",
            "specialization": "Mathematics"
        }
    elif "admin" in request.email:
        user = {
            "id": "a1",
            "email": request.email,
            "full_name": "Admin User",
            "role": "admin"
        }
    else:
        raise HTTPException(status_code=401, detail="Invalid credentials")
    
    access_token = create_access_token({"sub": user["id"], "role": user["role"]})
    refresh_token = create_refresh_token({"sub": user["id"]})
    
    return LoginResponse(
        access_token=access_token,
        refresh_token=refresh_token,
        token_type="bearer",
        user=user
    )


@router.post("/register")
async def register(request: RegisterRequest):
    """Register a new user."""
    # In production, save to database
    return {"message": "User registered successfully", "user_id": "new_user_id"}


@router.post("/refresh")
async def refresh_token(credentials: HTTPAuthorizationCredentials = Depends(security)):
    """Refresh access token."""
    payload = decode_token(credentials.credentials)
    if not payload or payload.get("type") != "refresh":
        raise HTTPException(status_code=401, detail="Invalid refresh token")
    
    new_access_token = create_access_token({"sub": payload["sub"], "role": payload.get("role", "student")})
    return {"access_token": new_access_token, "token_type": "bearer"}


@router.get("/me")
async def get_current_user(credentials: HTTPAuthorizationCredentials = Depends(security)):
    """Get current authenticated user."""
    payload = decode_token(credentials.credentials)
    if not payload:
        raise HTTPException(status_code=401, detail="Invalid token")
    
    # In production, fetch user from database
    return {
        "id": payload["sub"],
        "role": payload.get("role", "student")
    }
