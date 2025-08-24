from typing import Optional, List
from motor.motor_asyncio import AsyncIOMotorCollection
from models.user import User, UserCreate, UserUpdate, UserResponse
from auth.auth import get_password_hash, verify_password
from services.database import get_users_collection
from datetime import datetime
import uuid

class UserService:
    
    @staticmethod
    async def create_user(user_data: UserCreate) -> User:
        """Create a new user."""
        collection: AsyncIOMotorCollection = await get_users_collection()
        
        # Check if user already exists
        existing_user = await collection.find_one({
            "$or": [
                {"email": user_data.email},
                {"username": user_data.username}
            ]
        })
        
        if existing_user:
            if existing_user.get("email") == user_data.email:
                raise ValueError("Email already registered")
            else:
                raise ValueError("Username already taken")
        
        # Create new user
        user_dict = user_data.dict()
        password_hash = get_password_hash(user_dict.pop("password"))
        
        new_user = User(
            **user_dict,
            password_hash=password_hash,
            id=str(uuid.uuid4()),
            avatar=f"https://api.dicebear.com/7.x/avataaars/svg?seed={user_data.username}"
        )
        
        # Insert into database
        result = await collection.insert_one(new_user.dict())
        
        if result.inserted_id:
            return new_user
        else:
            raise Exception("Failed to create user")
    
    @staticmethod
    async def authenticate_user(email: str, password: str) -> Optional[User]:
        """Authenticate user by email and password."""
        collection: AsyncIOMotorCollection = await get_users_collection()
        
        user_doc = await collection.find_one({"email": email})
        if not user_doc:
            return None
        
        if not verify_password(password, user_doc["password_hash"]):
            return None
        
        # Update last active
        await collection.update_one(
            {"_id": user_doc["_id"]},
            {"$set": {"last_active": datetime.utcnow()}}
        )
        
        return User(**user_doc)
    
    @staticmethod
    async def get_user_by_email(email: str) -> Optional[User]:
        """Get user by email."""
        collection: AsyncIOMotorCollection = await get_users_collection()
        
        user_doc = await collection.find_one({"email": email})
        if user_doc:
            return User(**user_doc)
        return None
    
    @staticmethod
    async def get_user_by_id(user_id: str) -> Optional[User]:
        """Get user by ID."""
        collection: AsyncIOMotorCollection = await get_users_collection()
        
        user_doc = await collection.find_one({"id": user_id})
        if user_doc:
            return User(**user_doc)
        return None
    
    @staticmethod
    async def update_user(user_id: str, user_data: UserUpdate) -> Optional[User]:
        """Update user profile."""
        collection: AsyncIOMotorCollection = await get_users_collection()
        
        update_data = {k: v for k, v in user_data.dict().items() if v is not None}
        update_data["updated_at"] = datetime.utcnow()
        
        result = await collection.update_one(
            {"id": user_id},
            {"$set": update_data}
        )
        
        if result.modified_count > 0:
            return await UserService.get_user_by_id(user_id)
        return None
    
    @staticmethod
    async def update_user_stats(user_id: str, current_streak: int, longest_streak: int, total_problems: int):
        """Update user statistics."""
        collection: AsyncIOMotorCollection = await get_users_collection()
        
        await collection.update_one(
            {"id": user_id},
            {
                "$set": {
                    "current_streak": current_streak,
                    "longest_streak": longest_streak,
                    "total_problems": total_problems,
                    "updated_at": datetime.utcnow()
                }
            }
        )