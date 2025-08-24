import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import { Progress } from "./ui/progress";
import { Button } from "./ui/button";
import { 
  Flame, 
  Trophy, 
  Target, 
  Calendar,
  TrendingUp,
  Clock,
  CheckCircle,
  Circle
} from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { mockWeeklyProgress, mockMonthlyStreak, mockGoals, getStreakColor } from "../mock";

const Dashboard = () => {
  const { user } = useAuth();
  const todayProblems = mockWeeklyProgress[new Date().getDay() - 1]?.problems || 0;
  const weekTotal = mockWeeklyProgress.reduce((sum, day) => sum + day.problems, 0);
  
  // Calculate streak calendar for current month with colorful streaks
  const renderStreakCalendar = () => {
    const daysInMonth = 31;
    const firstDayOfMonth = 2; // July 1st was a Monday (1)
    const today = 20; // Current day
    
    const calendarDays = [];
    
    // Empty cells for days before month starts
    for (let i = 0; i < firstDayOfMonth; i++) {
      calendarDays.push(<div key={`empty-${i}`} className="w-8 h-8"></div>);
    }
    
    // Days of the month
    for (let day = 1; day <= daysInMonth; day++) {
      const dayData = mockMonthlyStreak.find(d => 
        new Date(d.date).getDate() === day
      );
      
      const isToday = day === today;
      const isPast = day < today;
      const defaultData = { solved: false, problemCount: 0, difficulty: null };
      const streakData = dayData || defaultData;
      
      // Get color based on streak data
      let colorClass = getStreakColor(streakData);
      
      if (isToday && streakData.solved) {
        colorClass += " ring-2 ring-white";
      } else if (isToday && !streakData.solved) {
        colorClass = "bg-slate-700/50 ring-2 ring-slate-400";
      } else if (!isPast && !streakData.solved) {
        colorClass = "bg-slate-700/30";
      }
      
      calendarDays.push(
        <div
          key={day}
          className={`w-8 h-8 flex items-center justify-center text-xs rounded-md transition-all duration-200 cursor-pointer hover:scale-110 ${colorClass} ${
            isToday ? "font-bold" : ""
          }`}
          title={streakData.solved ? 
            `${dayData.problemCount} problem(s) - ${dayData.difficulty || 'mixed'} difficulty` : 
            isPast ? "No problems solved" : "Future day"
          }
        >
          <span className="text-white text-xs">{day}</span>
        </div>
      );
    }
    
    return calendarDays;
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="text-center space-y-2">
        <h1 className="text-4xl font-bold text-white">
          Welcome back, {user?.name}! 👋
        </h1>
        <p className="text-slate-400 text-lg">
          Keep the momentum going! 🚀
        </p>
      </div>

      {/* Main Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="bg-gradient-to-br from-slate-800 to-slate-900 border-slate-700">
          <CardHeader className="pb-2">
            <CardTitle className="text-slate-200 flex items-center space-x-2">
              <Flame className="h-5 w-5 text-orange-500" />
              <span>Current Streak</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-orange-500 mb-2">
              {user?.currentStreak} days
            </div>
            <p className="text-slate-400 text-sm">
              Longest: {user?.longestStreak} days
            </p>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-slate-800 to-slate-900 border-slate-700">
          <CardHeader className="pb-2">
            <CardTitle className="text-slate-200 flex items-center space-x-2">
              <Trophy className="h-5 w-5 text-yellow-500" />
              <span>Total Problems</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-yellow-500 mb-2">
              {user?.totalProblems}
            </div>
            <p className="text-slate-400 text-sm">
              Since {new Date(user?.joinDate).toLocaleDateString()}
            </p>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-slate-800 to-slate-900 border-slate-700">
          <CardHeader className="pb-2">
            <CardTitle className="text-slate-200 flex items-center space-x-2">
              <TrendingUp className="h-5 w-5 text-emerald-500" />
              <span>This Week</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-emerald-500 mb-2">
              {weekTotal} problems
            </div>
            <p className="text-slate-400 text-sm">
              Today: {todayProblems} problems
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Weekly Progress Chart */}
      <Card className="bg-gradient-to-br from-slate-800 to-slate-900 border-slate-700">
        <CardHeader>
          <CardTitle className="text-slate-200 flex items-center space-x-2">
            <Calendar className="h-5 w-5 text-blue-500" />
            <span>Weekly Progress</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-7 gap-2">
            {mockWeeklyProgress.map((day, index) => (
              <div key={day.day} className="text-center space-y-2">
                <div className="text-slate-400 text-sm font-medium">
                  {day.day}
                </div>
                <div className="bg-slate-700 rounded-lg p-3 hover:bg-slate-600 transition-all cursor-pointer group">
                  <div className="text-white font-bold text-lg mb-1">
                    {day.problems}
                  </div>
                  <div className="text-slate-300 text-xs mb-2">
                    {day.timeSpent}m
                  </div>
                  {/* Difficulty breakdown */}
                  <div className="flex justify-center space-x-1">
                    {day.difficulty.easy > 0 && (
                      <div className="w-2 h-2 bg-green-500 rounded-full" title={`${day.difficulty.easy} Easy`}></div>
                    )}
                    {day.difficulty.medium > 0 && (
                      <div className="w-2 h-2 bg-yellow-500 rounded-full" title={`${day.difficulty.medium} Medium`}></div>
                    )}
                    {day.difficulty.hard > 0 && (
                      <div className="w-2 h-2 bg-red-500 rounded-full" title={`${day.difficulty.hard} Hard`}></div>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Current Goals */}
        <Card className="bg-gradient-to-br from-slate-800 to-slate-900 border-slate-700">
          <CardHeader>
            <CardTitle className="text-slate-200 flex items-center space-x-2">
              <Target className="h-5 w-5 text-purple-500" />
              <span>Active Goals</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {mockGoals.filter(goal => goal.active).map((goal) => (
              <div key={goal.id} className="space-y-2">
                <div className="flex justify-between items-center">
                  <span className="text-slate-200 font-medium">{goal.title}</span>
                  <Badge variant="outline" className="text-xs text-blue-400 border-blue-400">
                    {goal.current}/{goal.target}
                  </Badge>
                </div>
                <Progress 
                  value={(goal.current / goal.target) * 100} 
                  className="h-2"
                />
                <p className="text-slate-400 text-sm">{goal.description}</p>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Colorful Streak Calendar */}
        <Card className="bg-gradient-to-br from-slate-800 to-slate-900 border-slate-700">
          <CardHeader>
            <CardTitle className="text-slate-200 flex items-center space-x-2">
              <Calendar className="h-5 w-5 text-green-500" />
              <span>July 2024 Streak</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-7 gap-1 mb-4">
              {['S', 'M', 'T', 'W', 'T', 'F', 'S'].map(day => (
                <div key={day} className="text-center text-slate-400 text-sm font-medium py-1">
                  {day}
                </div>
              ))}
              {renderStreakCalendar()}
            </div>
            <div className="space-y-2">
              <div className="flex items-center justify-between text-sm">
                <span className="text-slate-400">Legend:</span>
              </div>
              <div className="grid grid-cols-2 gap-2 text-xs">
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 bg-green-500 rounded"></div>
                  <span className="text-slate-400">1 Easy</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 bg-orange-500 rounded"></div>
                  <span className="text-slate-400">1 Medium</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 bg-red-500 rounded"></div>
                  <span className="text-slate-400">1 Hard</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 bg-emerald-500 rounded"></div>
                  <span className="text-slate-400">2 Problems</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 bg-yellow-500 rounded"></div>
                  <span className="text-slate-400">3 Problems</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 bg-purple-500 rounded"></div>
                  <span className="text-slate-400">4+ Problems</span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Dashboard;