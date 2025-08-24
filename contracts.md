# API Contracts & Backend Implementation Plan

## Overview
This document defines the complete API contracts and implementation strategy for the CodeStreak app backend, replacing all mock data with real MongoDB operations.

## Current Mock Data to Replace

### 1. User Authentication & Profile
**Mock Location**: `src/context/AuthContext.jsx`, `src/mock.js`
**Data**: User profile with personal/professional information
**Implementation**: JWT-based authentication with comprehensive user profiles

### 2. Problems Logging
**Mock Location**: `src/mock.js` - `mockProblems`
**Data**: Coding problems with platform, difficulty, topics, languages
**Implementation**: Full CRUD operations with user association

### 3. Topics & Languages Mastery
**Mock Location**: `src/mock.js` - `mockTopics`, `mockLanguages`
**Data**: Progress tracking for coding topics and programming languages
**Implementation**: Dynamic calculation based on logged problems

### 4. Goals Management  
**Mock Location**: `src/mock.js` - `mockGoals`
**Data**: User-defined goals with progress tracking
**Implementation**: CRUD operations with automatic progress calculation

### 5. Analytics & Statistics
**Mock Location**: `src/mock.js` - `mockWeeklyProgress`, `mockMonthlyStreak`
**Data**: Streak calculations, weekly stats, progress analytics
**Implementation**: Real-time aggregation from problems collection

## API Endpoints Structure

### Authentication Routes (`/api/auth`)
```
POST   /api/auth/register        # User registration
POST   /api/auth/login          # User login
POST   /api/auth/logout         # User logout
GET    /api/auth/me            # Get current user profile
PUT    /api/auth/profile       # Update user profile
```

### Problems Routes (`/api/problems`)
```
GET    /api/problems           # Get user's problems (with filters)
POST   /api/problems           # Create new problem entry
GET    /api/problems/:id       # Get specific problem
PUT    /api/problems/:id       # Update problem
DELETE /api/problems/:id       # Delete problem
GET    /api/problems/stats     # Get problem statistics
```

### Topics Routes (`/api/topics`)
```
GET    /api/topics             # Get all topics with progress
GET    /api/topics/:name/problems  # Get problems by topic
GET    /api/topics/progress    # Get detailed topic progress
```

### Languages Routes (`/api/languages`)
```
GET    /api/languages          # Get all languages with progress
GET    /api/languages/:name/problems # Get problems by language
GET    /api/languages/stats    # Get language statistics
```

### Goals Routes (`/api/goals`)
```
GET    /api/goals              # Get user's goals
POST   /api/goals              # Create new goal
PUT    /api/goals/:id          # Update goal
DELETE /api/goals/:id          # Delete goal
GET    /api/goals/progress     # Get goals progress summary
```

### Analytics Routes (`/api/analytics`)
```
GET    /api/analytics/streak   # Get streak data
GET    /api/analytics/weekly   # Get weekly progress
GET    /api/analytics/monthly  # Get monthly statistics
GET    /api/analytics/dashboard # Get dashboard summary data
```

## Database Schema

### Users Collection
```javascript
{
  _id: ObjectId,
  name: String,
  username: String (unique),
  email: String (unique),
  password: String (hashed),
  dateOfBirth: Date,
  nationality: String,
  city: String,
  bio: String,
  occupation: String,
  company: String,
  yearsOfExperience: Number,
  favoriteLanguages: [String],
  githubUrl: String,
  linkedinUrl: String,
  timezone: String,
  codingStyle: String,
  currentGoal: String,
  avatar: String,
  joinDate: Date,
  lastActive: Date,
  createdAt: Date,
  updatedAt: Date
}
```

### Problems Collection
```javascript
{
  _id: ObjectId,
  userId: ObjectId (ref: Users),
  title: String,
  difficulty: String (Easy|Medium|Hard),
  topic: String,
  platform: String,
  language: String,
  timeSpent: Number,
  solved: Boolean,
  notes: String,
  problemUrl: String,
  date: Date,
  createdAt: Date,
  updatedAt: Date
}
```

### Goals Collection
```javascript
{
  _id: ObjectId,
  userId: ObjectId (ref: Users),
  type: String (daily_streak|weekly_count|topic_mastery|language_mastery),
  title: String,
  target: Number,
  current: Number,
  description: String,
  active: Boolean,
  relatedTopic: String (optional),
  relatedLanguage: String (optional),
  createdAt: Date,
  updatedAt: Date
}
```

## Business Logic Implementation

### 1. Streak Calculation
- Calculate current streak from consecutive days with problems
- Generate colorful streak calendar with problem counts and difficulties
- Handle timezone considerations for date calculations

### 2. Progress Tracking
- Auto-calculate topic mastery from solved problems
- Update language proficiency based on problem count and complexity
- Real-time goal progress updates when problems are logged

### 3. Analytics Generation
- Weekly progress aggregation with difficulty breakdown
- Monthly streak visualization with color coding
- Dashboard statistics compilation

### 4. Authentication & Security
- JWT token-based authentication
- Password hashing with bcrypt
- Protected routes with middleware
- Input validation and sanitization

## Frontend Integration Points

### Replace Mock Calls
1. **AuthContext** - Replace mock login/signup with API calls
2. **Dashboard** - Fetch real analytics data instead of mock
3. **ProblemLogger** - Submit to API and update local state
4. **TopicsTracker** - Load real progress from database
5. **LanguagesTracker** - Calculate actual mastery percentages
6. **GoalsManager** - CRUD operations with real data
7. **Profile** - Load and update real user profile

### API Integration Strategy
- Use existing axios setup with REACT_APP_BACKEND_URL
- Implement loading states for all API calls
- Add proper error handling with user feedback
- Update toast notifications for success/error states
- Maintain optimistic updates where appropriate

## Implementation Priority

### Phase 1: Core Backend
1. User authentication endpoints
2. Problems CRUD operations
3. Basic analytics calculations

### Phase 2: Advanced Features
1. Goals management system
2. Progress tracking algorithms
3. Comprehensive analytics

### Phase 3: Integration
1. Replace frontend mock calls
2. Add loading/error states
3. Test all functionality end-to-end

## Data Migration Notes
- Current mock data provides realistic examples for testing
- Seed database with sample data for development
- Maintain data consistency during frontend integration
- Preserve user experience during transition from mock to real data