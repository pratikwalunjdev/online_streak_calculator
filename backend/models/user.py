from pydantic import BaseModel, Field, EmailStr
from typing import List, Optional
from datetime import datetime
import uuid

class UserBase(BaseModel):
    name: str
    username: str
    email: EmailStr
    date_of_birth: Optional[datetime] = None
    nationality: Optional[str] = None
    city: Optional[str] = None
    bio: Optional[str] = None
    occupation: Optional[str] = None
    company: Optional[str] = None
    years_of_experience: Optional[int] = None
    favorite_languages: Optional[List[str]] = []
    github_url: Optional[str] = None
    linkedin_url: Optional[str] = None
    timezone: Optional[str] = None
    coding_style: Optional[str] = None
    current_goal: Optional[str] = None
    avatar: Optional[str] = None

class UserCreate(UserBase):
    password: str

class UserUpdate(BaseModel):
    name: Optional[str] = None
    username: Optional[str] = None
    date_of_birth: Optional[datetime] = None
    nationality: Optional[str] = None
    city: Optional[str] = None
    bio: Optional[str] = None
    occupation: Optional[str] = None
    company: Optional[str] = None
    years_of_experience: Optional[int] = None
    favorite_languages: Optional[List[str]] = None
    github_url: Optional[str] = None
    linkedin_url: Optional[str] = None
    timezone: Optional[str] = None
    coding_style: Optional[str] = None
    current_goal: Optional[str] = None
    avatar: Optional[str] = None

class UserLogin(BaseModel):
    email: EmailStr
    password: str

class User(UserBase):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    password_hash: str
    join_date: datetime = Field(default_factory=datetime.utcnow)
    last_active: datetime = Field(default_factory=datetime.utcnow)
    current_streak: int = 0
    longest_streak: int = 0
    total_problems: int = 0
    created_at: datetime = Field(default_factory=datetime.utcnow)
    updated_at: datetime = Field(default_factory=datetime.utcnow)

    class Config:
        from_attributes = True

class UserResponse(UserBase):
    id: str
    join_date: datetime
    last_active: datetime
    current_streak: int
    longest_streak: int
    total_problems: int
    created_at: datetime
    updated_at: datetime

class Token(BaseModel):
    access_token: str
    token_type: str = "bearer"

class TokenData(BaseModel):
    email: Optional[str] = None