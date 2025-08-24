from fastapi import APIRouter, HTTPException, Depends, status
from typing import List
from models.goal import GoalCreate, GoalUpdate, GoalResponse, GoalProgress
from services.goal_service import GoalService
from routes.auth import get_current_user_id

router = APIRouter(prefix="/goals", tags=["goals"])

@router.post("/", response_model=GoalResponse)
async def create_goal(
    goal_data: GoalCreate,
    current_user_id: str = Depends(get_current_user_id)
):
    """Create a new goal."""
    try:
        goal = await GoalService.create_goal(current_user_id, goal_data)
        return GoalResponse(**goal.dict())
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Failed to create goal: {str(e)}"
        )

@router.get("/", response_model=List[GoalResponse])
async def get_goals(
    active_only: bool = False,
    current_user_id: str = Depends(get_current_user_id)
):
    """Get user's goals."""
    try:
        goals = await GoalService.get_user_goals(current_user_id, active_only=active_only)
        return [GoalResponse(**goal.dict()) for goal in goals]
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Failed to retrieve goals: {str(e)}"
        )

@router.get("/{goal_id}", response_model=GoalResponse)
async def get_goal(
    goal_id: str,
    current_user_id: str = Depends(get_current_user_id)
):
    """Get a specific goal by ID."""
    goal = await GoalService.get_goal_by_id(current_user_id, goal_id)
    
    if not goal:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Goal not found"
        )
    
    return GoalResponse(**goal.dict())

@router.put("/{goal_id}", response_model=GoalResponse)
async def update_goal(
    goal_id: str,
    goal_data: GoalUpdate,
    current_user_id: str = Depends(get_current_user_id)
):
    """Update a goal."""
    try:
        goal = await GoalService.update_goal(current_user_id, goal_id, goal_data)
        
        if not goal:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail="Goal not found"
            )
        
        return GoalResponse(**goal.dict())
    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Failed to update goal: {str(e)}"
        )

@router.delete("/{goal_id}")
async def delete_goal(
    goal_id: str,
    current_user_id: str = Depends(get_current_user_id)
):
    """Delete a goal."""
    try:
        deleted = await GoalService.delete_goal(current_user_id, goal_id)
        
        if not deleted:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail="Goal not found"
            )
        
        return {"message": "Goal deleted successfully"}
    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Failed to delete goal: {str(e)}"
        )

@router.get("/progress/summary", response_model=List[GoalProgress])
async def get_goals_progress(
    current_user_id: str = Depends(get_current_user_id)
):
    """Get goals progress summary."""
    try:
        progress = await GoalService.get_goals_progress(current_user_id)
        return progress
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Failed to retrieve goals progress: {str(e)}"
        )

@router.post("/update-progress")
async def update_goals_progress(
    current_user_id: str = Depends(get_current_user_id)
):
    """Manually update progress for all goals."""
    try:
        await GoalService.update_all_goals_progress(current_user_id)
        return {"message": "Goals progress updated successfully"}
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Failed to update goals progress: {str(e)}"
        )