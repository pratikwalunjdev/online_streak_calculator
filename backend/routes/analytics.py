from fastapi import APIRouter, HTTPException, Depends, status
from typing import List
from datetime import date
from models.analytics import (
    StreakDay, WeeklyProgress, TopicProgress, LanguageProgress,
    DashboardStats, AnalyticsResponse
)
from services.analytics_service import AnalyticsService
from routes.auth import get_current_user_id

router = APIRouter(prefix="/analytics", tags=["analytics"])

@router.get("/dashboard", response_model=DashboardStats)
async def get_dashboard_stats(
    current_user_id: str = Depends(get_current_user_id)
):
    """Get comprehensive dashboard statistics."""
    try:
        stats = await AnalyticsService.get_dashboard_stats(current_user_id)
        return stats
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Failed to retrieve dashboard stats: {str(e)}"
        )

@router.get("/streak", response_model=List[StreakDay])
async def get_streak_data(
    month: str = None,  # Format: YYYY-MM
    current_user_id: str = Depends(get_current_user_id)
):
    """Get streak data for a specific month."""
    try:
        month_date = None
        if month:
            try:
                year, month_num = month.split("-")
                month_date = date(int(year), int(month_num), 1)
            except (ValueError, IndexError):
                raise HTTPException(
                    status_code=status.HTTP_400_BAD_REQUEST,
                    detail="Invalid month format. Use YYYY-MM"
                )
        
        streak_data = await AnalyticsService.get_monthly_streak(current_user_id, month_date)
        return streak_data
    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Failed to retrieve streak data: {str(e)}"
        )

@router.get("/weekly", response_model=List[WeeklyProgress])
async def get_weekly_progress(
    current_user_id: str = Depends(get_current_user_id)
):
    """Get weekly progress breakdown."""
    try:
        weekly_data = await AnalyticsService.get_weekly_progress(current_user_id)
        return weekly_data
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Failed to retrieve weekly progress: {str(e)}"
        )

@router.get("/topics", response_model=List[TopicProgress])
async def get_topic_progress(
    current_user_id: str = Depends(get_current_user_id)
):
    """Get topic mastery progress."""
    try:
        topic_data = await AnalyticsService.get_topic_progress(current_user_id)
        return topic_data
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Failed to retrieve topic progress: {str(e)}"
        )

@router.get("/languages", response_model=List[LanguageProgress])
async def get_language_progress(
    current_user_id: str = Depends(get_current_user_id)
):
    """Get programming language progress."""
    try:
        language_data = await AnalyticsService.get_language_progress(current_user_id)
        return language_data
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Failed to retrieve language progress: {str(e)}"
        )

@router.get("/complete", response_model=AnalyticsResponse)
async def get_complete_analytics(
    current_user_id: str = Depends(get_current_user_id)
):
    """Get complete analytics response with all data."""
    try:
        analytics = await AnalyticsService.get_analytics_response(current_user_id)
        return analytics
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Failed to retrieve complete analytics: {str(e)}"
        )