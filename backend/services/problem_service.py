from typing import List, Optional, Dict, Any
from motor.motor_asyncio import AsyncIOMotorCollection
from models.problem import Problem, ProblemCreate, ProblemUpdate, ProblemStats
from services.database import get_problems_collection
from services.user_service import UserService
from datetime import datetime, date, timedelta
import uuid

class ProblemService:
    
    @staticmethod
    async def create_problem(user_id: str, problem_data: ProblemCreate) -> Problem:
        """Create a new problem entry."""
        collection: AsyncIOMotorCollection = await get_problems_collection()
        
        new_problem = Problem(
            **problem_data.dict(),
            id=str(uuid.uuid4()),
            user_id=user_id
        )
        
        # Insert into database
        result = await collection.insert_one(new_problem.dict())
        
        if result.inserted_id:
            # Update user statistics
            await ProblemService._update_user_statistics(user_id)
            return new_problem
        else:
            raise Exception("Failed to create problem")
    
    @staticmethod
    async def get_user_problems(
        user_id: str,
        skip: int = 0,
        limit: int = 100,
        topic: Optional[str] = None,
        platform: Optional[str] = None,
        language: Optional[str] = None,
        difficulty: Optional[str] = None
    ) -> List[Problem]:
        """Get user's problems with optional filters."""
        collection: AsyncIOMotorCollection = await get_problems_collection()
        
        query = {"user_id": user_id}
        
        # Add filters
        if topic:
            query["topic"] = topic
        if platform:
            query["platform"] = platform
        if language:
            query["language"] = language
        if difficulty:
            query["difficulty"] = difficulty
        
        cursor = collection.find(query).sort("date", -1).skip(skip).limit(limit)
        problems = await cursor.to_list(length=limit)
        
        return [Problem(**problem) for problem in problems]
    
    @staticmethod
    async def get_problem_by_id(user_id: str, problem_id: str) -> Optional[Problem]:
        """Get a specific problem by ID."""
        collection: AsyncIOMotorCollection = await get_problems_collection()
        
        problem_doc = await collection.find_one({"id": problem_id, "user_id": user_id})
        if problem_doc:
            return Problem(**problem_doc)
        return None
    
    @staticmethod
    async def update_problem(user_id: str, problem_id: str, problem_data: ProblemUpdate) -> Optional[Problem]:
        """Update a problem."""
        collection: AsyncIOMotorCollection = await get_problems_collection()
        
        update_data = {k: v for k, v in problem_data.dict().items() if v is not None}
        update_data["updated_at"] = datetime.utcnow()
        
        result = await collection.update_one(
            {"id": problem_id, "user_id": user_id},
            {"$set": update_data}
        )
        
        if result.modified_count > 0:
            await ProblemService._update_user_statistics(user_id)
            return await ProblemService.get_problem_by_id(user_id, problem_id)
        return None
    
    @staticmethod
    async def delete_problem(user_id: str, problem_id: str) -> bool:
        """Delete a problem."""
        collection: AsyncIOMotorCollection = await get_problems_collection()
        
        result = await collection.delete_one({"id": problem_id, "user_id": user_id})
        
        if result.deleted_count > 0:
            await ProblemService._update_user_statistics(user_id)
            return True
        return False
    
    @staticmethod
    async def get_problem_stats(user_id: str) -> ProblemStats:
        """Get comprehensive problem statistics."""
        collection: AsyncIOMotorCollection = await get_problems_collection()
        
        # Aggregation pipeline for statistics
        pipeline = [
            {"$match": {"user_id": user_id}},
            {
                "$group": {
                    "_id": None,
                    "total_problems": {"$sum": 1},
                    "solved_problems": {"$sum": {"$cond": ["$solved", 1, 0]}},
                    "total_time_spent": {"$sum": "$time_spent"},
                    "by_difficulty": {
                        "$push": {
                            "difficulty": "$difficulty",
                            "solved": "$solved"
                        }
                    },
                    "by_platform": {
                        "$push": {
                            "platform": "$platform",
                            "solved": "$solved"
                        }
                    },
                    "by_language": {
                        "$push": {
                            "language": "$language",
                            "solved": "$solved"
                        }
                    },
                    "by_topic": {
                        "$push": {
                            "topic": "$topic",
                            "solved": "$solved"
                        }
                    }
                }
            }
        ]
        
        result = await collection.aggregate(pipeline).to_list(1)
        
        if not result:
            return ProblemStats(
                total_problems=0,
                solved_problems=0,
                total_time_spent=0,
                by_difficulty={},
                by_platform={},
                by_language={},
                by_topic={}
            )
        
        stats = result[0]
        
        # Process breakdown statistics
        def process_breakdown(items: List[Dict], key: str) -> Dict[str, Dict[str, int]]:
            breakdown = {}
            for item in items:
                category = item[key]
                if category not in breakdown:
                    breakdown[category] = {"total": 0, "solved": 0}
                breakdown[category]["total"] += 1
                if item["solved"]:
                    breakdown[category]["solved"] += 1
            return breakdown
        
        return ProblemStats(
            total_problems=stats.get("total_problems", 0),
            solved_problems=stats.get("solved_problems", 0),
            total_time_spent=stats.get("total_time_spent", 0),
            by_difficulty=process_breakdown(stats.get("by_difficulty", []), "difficulty"),
            by_platform=process_breakdown(stats.get("by_platform", []), "platform"),
            by_language=process_breakdown(stats.get("by_language", []), "language"),
            by_topic=process_breakdown(stats.get("by_topic", []), "topic")
        )
    
    @staticmethod
    async def calculate_streak(user_id: str) -> tuple[int, int]:
        """Calculate current and longest streak."""
        collection: AsyncIOMotorCollection = await get_problems_collection()
        
        # Get all problem dates, sorted by date descending
        cursor = collection.find(
            {"user_id": user_id, "solved": True},
            {"date": 1}
        ).sort("date", -1)
        
        problem_dates = [doc["date"].date() for doc in await cursor.to_list(None)]
        
        if not problem_dates:
            return 0, 0
        
        # Remove duplicates and sort
        unique_dates = sorted(list(set(problem_dates)), reverse=True)
        
        current_streak = 0
        longest_streak = 0
        temp_streak = 0
        
        today = date.today()
        expected_date = today
        
        # Calculate current streak
        for problem_date in unique_dates:
            if problem_date == expected_date:
                current_streak += 1
                expected_date -= timedelta(days=1)
            else:
                break
        
        # Calculate longest streak
        if unique_dates:
            temp_streak = 1
            longest_streak = 1
            
            for i in range(1, len(unique_dates)):
                if unique_dates[i-1] - unique_dates[i] == timedelta(days=1):
                    temp_streak += 1
                    longest_streak = max(longest_streak, temp_streak)
                else:
                    temp_streak = 1
        
        return current_streak, max(longest_streak, current_streak)
    
    @staticmethod
    async def _update_user_statistics(user_id: str):
        """Update user's statistics after problem changes."""
        collection: AsyncIOMotorCollection = await get_problems_collection()
        
        # Get total problems count
        total_problems = await collection.count_documents({"user_id": user_id})
        
        # Calculate streaks
        current_streak, longest_streak = await ProblemService.calculate_streak(user_id)
        
        # Update user stats
        await UserService.update_user_stats(user_id, current_streak, longest_streak, total_problems)