from motor.motor_asyncio import AsyncIOMotorClient, AsyncIOMotorDatabase
from typing import Optional
import os

class DatabaseService:
    client: Optional[AsyncIOMotorClient] = None
    database: Optional[AsyncIOMotorDatabase] = None

database_service = DatabaseService()

async def get_database() -> AsyncIOMotorDatabase:
    """Get database instance."""
    if database_service.database is None:
        raise Exception("Database not initialized")
    return database_service.database

async def connect_to_mongo():
    """Create database connection."""
    mongo_url = os.environ.get('MONGO_URL')
    if not mongo_url:
        raise ValueError("MONGO_URL environment variable is not set")
    
    database_service.client = AsyncIOMotorClient(mongo_url)
    database_service.database = database_service.client[os.environ.get('DB_NAME', 'codestreak')]
    
    # Test connection
    try:
        await database_service.client.admin.command('ping')
        print("✅ Successfully connected to MongoDB")
    except Exception as e:
        print(f"❌ Failed to connect to MongoDB: {e}")
        raise

async def close_mongo_connection():
    """Close database connection."""
    if database_service.client:
        database_service.client.close()
        print("✅ MongoDB connection closed")

# Collection helpers
async def get_users_collection():
    db = await get_database()
    return db.users

async def get_problems_collection():
    db = await get_database()
    return db.problems

async def get_goals_collection():
    db = await get_database()
    return db.goals