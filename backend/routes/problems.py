from fastapi import APIRouter, HTTPException, Depends, Query, status
from typing import List, Optional
from models.problem import ProblemCreate, ProblemUpdate, ProblemResponse, ProblemStats
from services.problem_service import ProblemService
from services.goal_service import GoalService
from routes.auth import get_current_user_id

router = APIRouter(prefix="/problems", tags=["problems"])

@router.post("/", response_model=ProblemResponse)
async def create_problem(
    problem_data: ProblemCreate,
    current_user_id: str = Depends(get_current_user_id)
):
    """Create a new problem entry."""
    try:
        problem = await ProblemService.create_problem(current_user_id, problem_data)
        
        # Update all goals progress after adding a problem
        await GoalService.update_all_goals_progress(current_user_id)
        
        return ProblemResponse(**problem.dict())
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Failed to create problem: {str(e)}"
        )

@router.get("/", response_model=List[ProblemResponse])
async def get_problems(
    skip: int = Query(0, ge=0),
    limit: int = Query(100, ge=1, le=500),
    topic: Optional[str] = Query(None),
    platform: Optional[str] = Query(None),
    language: Optional[str] = Query(None),
    difficulty: Optional[str] = Query(None),
    current_user_id: str = Depends(get_current_user_id)
):
    """Get user's problems with optional filters."""
    try:
        problems = await ProblemService.get_user_problems(
            current_user_id,
            skip=skip,
            limit=limit,
            topic=topic,
            platform=platform,
            language=language,
            difficulty=difficulty
        )
        
        return [ProblemResponse(**problem.dict()) for problem in problems]
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Failed to retrieve problems: {str(e)}"
        )

@router.get("/{problem_id}", response_model=ProblemResponse)
async def get_problem(
    problem_id: str,
    current_user_id: str = Depends(get_current_user_id)
):
    """Get a specific problem by ID."""
    problem = await ProblemService.get_problem_by_id(current_user_id, problem_id)
    
    if not problem:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Problem not found"
        )
    
    return ProblemResponse(**problem.dict())

@router.put("/{problem_id}", response_model=ProblemResponse)
async def update_problem(
    problem_id: str,
    problem_data: ProblemUpdate,
    current_user_id: str = Depends(get_current_user_id)
):
    """Update a problem."""
    try:
        problem = await ProblemService.update_problem(current_user_id, problem_id, problem_data)
        
        if not problem:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail="Problem not found"
            )
        
        # Update all goals progress after updating a problem
        await GoalService.update_all_goals_progress(current_user_id)
        
        return ProblemResponse(**problem.dict())
    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Failed to update problem: {str(e)}"
        )

@router.delete("/{problem_id}")
async def delete_problem(
    problem_id: str,
    current_user_id: str = Depends(get_current_user_id)
):
    """Delete a problem."""
    try:
        deleted = await ProblemService.delete_problem(current_user_id, problem_id)
        
        if not deleted:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail="Problem not found"
            )
        
        # Update all goals progress after deleting a problem
        await GoalService.update_all_goals_progress(current_user_id)
        
        return {"message": "Problem deleted successfully"}
    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Failed to delete problem: {str(e)}"
        )

@router.get("/stats/summary", response_model=ProblemStats)
async def get_problem_statistics(
    current_user_id: str = Depends(get_current_user_id)
):
    """Get comprehensive problem statistics."""
    try:
        stats = await ProblemService.get_problem_stats(current_user_id)
        return stats
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Failed to retrieve statistics: {str(e)}"
        )