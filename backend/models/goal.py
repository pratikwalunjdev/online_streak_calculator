from pydantic import BaseModel, Field
from typing import Optional
from datetime import datetime
import uuid

class GoalBase(BaseModel):
    type: str  # daily_streak, weekly_count, topic_mastery, language_mastery
    title: str
    target: int
    description: Optional[str] = None
    active: bool = True
    related_topic: Optional[str] = None
    related_language: Optional[str] = None

class GoalCreate(GoalBase):
    pass

class GoalUpdate(BaseModel):
    type: Optional[str] = None
    title: Optional[str] = None
    target: Optional[int] = None
    description: Optional[str] = None
    active: Optional[bool] = None
    related_topic: Optional[str] = None
    related_language: Optional[str] = None

class Goal(GoalBase):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    user_id: str
    current: int = 0
    created_at: datetime = Field(default_factory=datetime.utcnow)
    updated_at: datetime = Field(default_factory=datetime.utcnow)

    class Config:
        from_attributes = True

class GoalResponse(Goal):
    pass

class GoalProgress(BaseModel):
    goal_id: str
    title: str
    current: int
    target: int
    percentage: float
    active: bool