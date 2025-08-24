from typing import List, Dict, Any
from motor.motor_asyncio import AsyncIOMotorCollection
from models.analytics import (
    StreakDay, WeeklyProgress, TopicProgress, LanguageProgress, 
    DashboardStats, AnalyticsResponse
)
from services.database import get_problems_collection, get_goals_collection
from services.problem_service import ProblemService
from services.goal_service import GoalService
from datetime import datetime, date, timedelta
from collections import defaultdict

class AnalyticsService:
    
    @staticmethod
    async def get_dashboard_stats(user_id: str) -> DashboardStats:
        """Get comprehensive dashboard statistics."""
        problems_collection: AsyncIOMotorCollection = await get_problems_collection()
        
        # Get basic stats
        current_streak, longest_streak = await ProblemService.calculate_streak(user_id)
        total_problems = await problems_collection.count_documents({"user_id": user_id})
        
        # This week problems
        today = date.today()
        start_of_week = today - timedelta(days=today.weekday())
        start_datetime = datetime.combine(start_of_week, datetime.min.time())
        end_datetime = datetime.combine(today, datetime.max.time())
        
        this_week_problems = await problems_collection.count_documents({
            "user_id": user_id,
            "date": {"$gte": start_datetime, "$lte": end_datetime}
        })
        
        # Today problems
        start_of_day = datetime.combine(today, datetime.min.time())
        end_of_day = datetime.combine(today, datetime.max.time())
        
        today_problems = await problems_collection.count_documents({
            "user_id": user_id,
            "date": {"$gte": start_of_day, "$lte": end_of_day}
        })
        
        # Get detailed analytics
        weekly_progress = await AnalyticsService.get_weekly_progress(user_id)
        monthly_streak = await AnalyticsService.get_monthly_streak(user_id)
        topic_progress = await AnalyticsService.get_topic_progress(user_id)
        language_progress = await AnalyticsService.get_language_progress(user_id)
        
        # Get active goals
        goals = await GoalService.get_user_goals(user_id, active_only=True)
        active_goals = [
            {
                "id": goal.id,
                "type": goal.type,
                "title": goal.title,
                "target": goal.target,
                "current": goal.current,
                "description": goal.description,
                "active": goal.active
            }
            for goal in goals
        ]
        
        return DashboardStats(
            current_streak=current_streak,
            longest_streak=longest_streak,
            total_problems=total_problems,
            this_week_problems=this_week_problems,
            today_problems=today_problems,
            weekly_progress=weekly_progress,
            monthly_streak=monthly_streak,
            active_goals=active_goals,
            topic_progress=topic_progress,
            language_progress=language_progress
        )
    
    @staticmethod
    async def get_weekly_progress(user_id: str) -> List[WeeklyProgress]:
        """Get weekly progress breakdown."""
        problems_collection: AsyncIOMotorCollection = await get_problems_collection()
        
        today = date.today()
        start_of_week = today - timedelta(days=today.weekday())
        
        weekly_data = {}
        days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']
        
        # Initialize all days
        for i, day in enumerate(days):
            weekly_data[day] = {
                'problems': 0,
                'time_spent': 0,
                'difficulty': {'easy': 0, 'medium': 0, 'hard': 0}
            }
        
        # Get problems for the week
        for i in range(7):
            day_date = start_of_week + timedelta(days=i)
            start_datetime = datetime.combine(day_date, datetime.min.time())
            end_datetime = datetime.combine(day_date, datetime.max.time())
            
            cursor = problems_collection.find({
                "user_id": user_id,
                "date": {"$gte": start_datetime, "$lte": end_datetime}
            })
            
            day_name = days[i]
            async for problem in cursor:
                weekly_data[day_name]['problems'] += 1
                weekly_data[day_name]['time_spent'] += problem.get('time_spent', 0)
                
                difficulty = problem.get('difficulty', '').lower()
                if difficulty in weekly_data[day_name]['difficulty']:
                    weekly_data[day_name]['difficulty'][difficulty] += 1
        
        return [
            WeeklyProgress(
                day=day,
                problems=data['problems'],
                time_spent=data['time_spent'],
                difficulty=data['difficulty']
            )
            for day, data in weekly_data.items()
        ]
    
    @staticmethod
    async def get_monthly_streak(user_id: str, month: date = None) -> List[StreakDay]:
        """Get monthly streak data."""
        if month is None:
            month = date.today().replace(day=1)
        
        problems_collection: AsyncIOMotorCollection = await get_problems_collection()
        
        # Get all days in the month
        next_month = month.replace(month=month.month + 1) if month.month < 12 else month.replace(year=month.year + 1, month=1)
        start_datetime = datetime.combine(month, datetime.min.time())
        end_datetime = datetime.combine(next_month - timedelta(days=1), datetime.max.time())
        
        # Get problems for the month
        cursor = problems_collection.find({
            "user_id": user_id,
            "date": {"$gte": start_datetime, "$lte": end_datetime},
            "solved": True
        })
        
        # Group by date
        daily_problems = defaultdict(list)
        async for problem in cursor:
            problem_date = problem['date'].date()
            daily_problems[problem_date].append(problem)
        
        # Generate streak data for each day
        streak_data = []
        current_date = month
        
        while current_date < next_month.date():
            problems_today = daily_problems.get(current_date, [])
            
            problem_count = len(problems_today)
            solved = problem_count > 0
            
            # Determine difficulty based on problems solved
            difficulty = None
            if solved:
                if problem_count >= 4:
                    difficulty = "exceptional"
                elif problem_count == 3:
                    difficulty = "hard"
                elif problem_count == 2:
                    difficulty = "medium"
                else:
                    # For single problem, use actual difficulty
                    if problems_today:
                        actual_diff = problems_today[0].get('difficulty', '').lower()
                        if actual_diff in ['easy', 'medium', 'hard']:
                            difficulty = actual_diff
                        else:
                            difficulty = "easy"
            
            streak_data.append(StreakDay(
                date=current_date,
                solved=solved,
                problem_count=problem_count,
                difficulty=difficulty
            ))
            
            current_date += timedelta(days=1)
        
        return streak_data
    
    @staticmethod
    async def get_topic_progress(user_id: str) -> List[TopicProgress]:
        """Get topic progress with mastery percentages."""
        problems_collection: AsyncIOMotorCollection = await get_problems_collection()
        
        # Aggregate by topic
        pipeline = [
            {"$match": {"user_id": user_id}},
            {
                "$group": {
                    "_id": "$topic",
                    "total_problems": {"$sum": 1},
                    "solved_problems": {"$sum": {"$cond": ["$solved", 1, 0]}},
                    "recent_problems": {"$push": "$title"}
                }
            }
        ]
        
        cursor = problems_collection.aggregate(pipeline)
        topics_data = await cursor.to_list(length=None)
        
        # Define colors for topics
        topic_colors = {
            "Arrays": "#10B981",
            "Dynamic Programming": "#3B82F6", 
            "Trees": "#8B5CF6",
            "Graphs": "#F59E0B",
            "Strings": "#EF4444",
            "Binary Search": "#06B6D4",
            "Linked Lists": "#84CC16",
            "Stacks & Queues": "#F97316",
            "Hash Tables": "#EC4899",
            "Recursion": "#8B5CF6"
        }
        
        topic_progress = []
        for i, topic_data in enumerate(topics_data):
            topic_name = topic_data["_id"]
            total = topic_data["total_problems"]
            solved = topic_data["solved_problems"]
            mastery_percentage = int((solved / total) * 100) if total > 0 else 0
            
            recent_activity = topic_data["recent_problems"][-3:] if topic_data["recent_problems"] else []
            
            topic_progress.append(TopicProgress(
                id=i + 1,
                name=topic_name,
                total_problems=total,
                solved_problems=solved,
                mastery_percentage=mastery_percentage,
                color=topic_colors.get(topic_name, "#6B7280"),
                recent_activity=recent_activity
            ))
        
        return sorted(topic_progress, key=lambda x: x.mastery_percentage, reverse=True)
    
    @staticmethod
    async def get_language_progress(user_id: str) -> List[LanguageProgress]:
        """Get programming language progress."""
        problems_collection: AsyncIOMotorCollection = await get_problems_collection()
        
        # Aggregate by language
        pipeline = [
            {"$match": {"user_id": user_id, "solved": True}},
            {
                "$group": {
                    "_id": "$language",
                    "problems_solved": {"$sum": 1},
                    "recent_problems": {"$push": "$title"}
                }
            }
        ]
        
        cursor = problems_collection.aggregate(pipeline)
        languages_data = await cursor.to_list(length=None)
        
        # Define colors and strength areas for languages
        language_info = {
            "JavaScript": {"color": "#F7DF1E", "strengths": ["DOM Manipulation", "Async Programming", "ES6+"]},
            "Python": {"color": "#3776AB", "strengths": ["Data Structures", "Machine Learning", "Scripting"]},
            "Java": {"color": "#ED8B00", "strengths": ["OOP Design", "Concurrency", "Spring Framework"]},
            "C++": {"color": "#00599C", "strengths": ["System Programming", "Performance", "STL"]},
            "TypeScript": {"color": "#3178C6", "strengths": ["Type Safety", "React Development", "API Design"]},
            "Go": {"color": "#00ADD8", "strengths": ["Concurrency", "Microservices", "CLI Development"]}
        }
        
        language_progress = []
        for i, lang_data in enumerate(languages_data):
            language_name = lang_data["_id"]
            problems_solved = lang_data["problems_solved"]
            
            # Calculate mastery based on problems solved (simplified)
            if problems_solved >= 80:
                mastery = 85 + min(15, (problems_solved - 80) // 5)
            elif problems_solved >= 50:
                mastery = 70 + (problems_solved - 50) // 2
            elif problems_solved >= 20:
                mastery = 50 + (problems_solved - 20)
            else:
                mastery = problems_solved * 2.5
            
            mastery_percentage = min(int(mastery), 95)
            
            info = language_info.get(language_name, {"color": "#6B7280", "strengths": ["General Programming"]})
            recent_activity = lang_data["recent_problems"][-3:] if lang_data["recent_problems"] else []
            
            language_progress.append(LanguageProgress(
                id=i + 1,
                name=language_name,
                problems_solved=problems_solved,
                mastery_percentage=mastery_percentage,
                color=info["color"],
                recent_activity=recent_activity,
                strength_areas=info["strengths"]
            ))
        
        return sorted(language_progress, key=lambda x: x.mastery_percentage, reverse=True)
    
    @staticmethod
    async def get_analytics_response(user_id: str) -> AnalyticsResponse:
        """Get complete analytics response."""
        dashboard_stats = await AnalyticsService.get_dashboard_stats(user_id)
        
        return AnalyticsResponse(
            user_id=user_id,
            generated_at=datetime.utcnow(),
            stats=dashboard_stats
        )