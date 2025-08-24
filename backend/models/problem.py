from pydantic import BaseModel, Field
from typing import Optional
from datetime import datetime
import uuid

class ProblemBase(BaseModel):
    title: str
    difficulty: str  # Easy, Medium, Hard
    topic: str
    platform: str
    language: str
    time_spent: int  # minutes
    solved: bool = True
    notes: Optional[str] = None
    problem_url: Optional[str] = None
    date: datetime = Field(default_factory=datetime.utcnow)

class ProblemCreate(ProblemBase):
    pass

class ProblemUpdate(BaseModel):
    title: Optional[str] = None
    difficulty: Optional[str] = None
    topic: Optional[str] = None
    platform: Optional[str] = None
    language: Optional[str] = None
    time_spent: Optional[int] = None
    solved: Optional[bool] = None
    notes: Optional[str] = None
    problem_url: Optional[str] = None
    date: Optional[datetime] = None

class Problem(ProblemBase):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    user_id: str
    created_at: datetime = Field(default_factory=datetime.utcnow)
    updated_at: datetime = Field(default_factory=datetime.utcnow)

    class Config:
        from_attributes = True

class ProblemResponse(Problem):
    pass

class ProblemStats(BaseModel):
    total_problems: int
    solved_problems: int
    total_time_spent: int
    by_difficulty: dict
    by_platform: dict
    by_language: dict
    by_topic: dict