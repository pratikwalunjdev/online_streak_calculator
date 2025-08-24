from pydantic import BaseModel
from typing import List, Dict, Optional
from datetime import datetime, date

class StreakDay(BaseModel):
    date: date
    solved: bool
    problem_count: int
    difficulty: Optional[str] = None

class WeeklyProgress(BaseModel):
    day: str
    problems: int
    time_spent: int
    difficulty: Dict[str, int]  # {"easy": 1, "medium": 2, "hard": 0}

class TopicProgress(BaseModel):
    id: int
    name: str
    total_problems: int
    solved_problems: int
    mastery_percentage: int
    color: str
    recent_activity: List[str]

class LanguageProgress(BaseModel):
    id: int
    name: str
    problems_solved: int
    mastery_percentage: int
    color: str
    recent_activity: List[str]
    strength_areas: List[str]

class DashboardStats(BaseModel):
    current_streak: int
    longest_streak: int
    total_problems: int
    this_week_problems: int
    today_problems: int
    weekly_progress: List[WeeklyProgress]
    monthly_streak: List[StreakDay]
    active_goals: List[Dict]
    topic_progress: List[TopicProgress]
    language_progress: List[LanguageProgress]

class AnalyticsResponse(BaseModel):
    user_id: str
    generated_at: datetime
    stats: DashboardStats