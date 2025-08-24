from typing import List, Optional
from motor.motor_asyncio import AsyncIOMotorCollection
from models.goal import Goal, GoalCreate, GoalUpdate, GoalProgress
from services.database import get_goals_collection, get_problems_collection
from datetime import datetime, date, timedelta
import uuid

class GoalService:
    
    @staticmethod
    async def create_goal(user_id: str, goal_data: GoalCreate) -> Goal:
        """Create a new goal."""
        collection: AsyncIOMotorCollection = await get_goals_collection()
        
        new_goal = Goal(
            **goal_data.dict(),
            id=str(uuid.uuid4()),
            user_id=user_id
        )
        
        # Calculate initial progress
        new_goal.current = await GoalService._calculate_goal_progress(user_id, new_goal)
        
        # Insert into database
        result = await collection.insert_one(new_goal.dict())
        
        if result.inserted_id:
            return new_goal
        else:
            raise Exception("Failed to create goal")
    
    @staticmethod
    async def get_user_goals(user_id: str, active_only: bool = False) -> List[Goal]:
        """Get user's goals."""
        collection: AsyncIOMotorCollection = await get_goals_collection()
        
        query = {"user_id": user_id}
        if active_only:
            query["active"] = True
        
        cursor = collection.find(query).sort("created_at", -1)
        goals = await cursor.to_list(length=None)
        
        # Update progress for each goal
        goal_objects = []
        for goal_doc in goals:
            goal = Goal(**goal_doc)
            goal.current = await GoalService._calculate_goal_progress(user_id, goal)
            goal_objects.append(goal)
        
        return goal_objects
    
    @staticmethod
    async def get_goal_by_id(user_id: str, goal_id: str) -> Optional[Goal]:
        """Get a specific goal by ID."""
        collection: AsyncIOMotorCollection = await get_goals_collection()
        
        goal_doc = await collection.find_one({"id": goal_id, "user_id": user_id})
        if goal_doc:
            goal = Goal(**goal_doc)
            goal.current = await GoalService._calculate_goal_progress(user_id, goal)
            return goal
        return None
    
    @staticmethod
    async def update_goal(user_id: str, goal_id: str, goal_data: GoalUpdate) -> Optional[Goal]:
        """Update a goal."""
        collection: AsyncIOMotorCollection = await get_goals_collection()
        
        update_data = {k: v for k, v in goal_data.dict().items() if v is not None}
        update_data["updated_at"] = datetime.utcnow()
        
        result = await collection.update_one(
            {"id": goal_id, "user_id": user_id},
            {"$set": update_data}
        )
        
        if result.modified_count > 0:
            return await GoalService.get_goal_by_id(user_id, goal_id)
        return None
    
    @staticmethod
    async def delete_goal(user_id: str, goal_id: str) -> bool:
        """Delete a goal."""
        collection: AsyncIOMotorCollection = await get_goals_collection()
        
        result = await collection.delete_one({"id": goal_id, "user_id": user_id})
        return result.deleted_count > 0
    
    @staticmethod
    async def update_all_goals_progress(user_id: str):
        """Update progress for all user goals."""
        goals = await GoalService.get_user_goals(user_id)
        collection: AsyncIOMotorCollection = await get_goals_collection()
        
        for goal in goals:
            current_progress = await GoalService._calculate_goal_progress(user_id, goal)
            
            await collection.update_one(
                {"id": goal.id, "user_id": user_id},
                {
                    "$set": {
                        "current": current_progress,
                        "updated_at": datetime.utcnow()
                    }
                }
            )
    
    @staticmethod
    async def get_goals_progress(user_id: str) -> List[GoalProgress]:
        """Get goals progress summary."""
        goals = await GoalService.get_user_goals(user_id, active_only=True)
        
        progress_list = []
        for goal in goals:
            percentage = (goal.current / goal.target) * 100 if goal.target > 0 else 0
            progress_list.append(GoalProgress(
                goal_id=goal.id,
                title=goal.title,
                current=goal.current,
                target=goal.target,
                percentage=min(percentage, 100),
                active=goal.active
            ))
        
        return progress_list
    
    @staticmethod
    async def _calculate_goal_progress(user_id: str, goal: Goal) -> int:
        """Calculate current progress for a goal."""
        problems_collection: AsyncIOMotorCollection = await get_problems_collection()
        
        if goal.type == "daily_streak":
            # Calculate current streak
            from services.problem_service import ProblemService
            current_streak, _ = await ProblemService.calculate_streak(user_id)
            return current_streak
        
        elif goal.type == "weekly_count":
            # Count problems this week
            today = date.today()
            start_of_week = today - timedelta(days=today.weekday())
            start_datetime = datetime.combine(start_of_week, datetime.min.time())
            end_datetime = datetime.combine(today, datetime.max.time())
            
            count = await problems_collection.count_documents({
                "user_id": user_id,
                "date": {"$gte": start_datetime, "$lte": end_datetime}
            })
            return count
        
        elif goal.type == "topic_mastery":
            if goal.related_topic:
                # Count solved problems for specific topic
                count = await problems_collection.count_documents({
                    "user_id": user_id,
                    "topic": goal.related_topic,
                    "solved": True
                })
                return count
        
        elif goal.type == "language_mastery":
            if goal.related_language:
                # Count solved problems for specific language
                count = await problems_collection.count_documents({
                    "user_id": user_id,
                    "language": goal.related_language,
                    "solved": True
                })
                return count
        
        return 0