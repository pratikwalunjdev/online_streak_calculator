import React, { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Progress } from "./ui/progress";
import { Badge } from "./ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "./ui/dialog";
import { 
  Target, 
  Plus, 
  Calendar, 
  Trophy, 
  BookOpen,
  CheckCircle,
  Clock,
  Flame
} from "lucide-react";
import { useToast } from "../hooks/use-toast";
import { mockGoals, predefinedTopics } from "../mock";

const GoalsManager = () => {
  const { toast } = useToast();
  const [goals, setGoals] = useState(mockGoals);
  const [showCreateDialog, setShowCreateDialog] = useState(false);
  const [newGoal, setNewGoal] = useState({
    type: "",
    title: "",
    target: "",
    description: "",
    topic: ""
  });

  const goalTypes = [
    { value: "daily_streak", label: "Daily Streak", icon: Flame, color: "orange" },
    { value: "weekly_count", label: "Weekly Count", icon: Calendar, color: "blue" },
    { value: "topic_mastery", label: "Topic Mastery", icon: BookOpen, color: "purple" }
  ];

  const getGoalIcon = (type) => {
    const goalType = goalTypes.find(gt => gt.value === type);
    const Icon = goalType?.icon || Target;
    return <Icon className="h-5 w-5" />;
  };

  const getGoalColor = (type) => {
    const goalType = goalTypes.find(gt => gt.value === type);
    return goalType?.color || "gray";
  };

  const getProgressColor = (progress) => {
    if (progress >= 80) return "text-emerald-400";
    if (progress >= 50) return "text-yellow-400";
    return "text-blue-400";
  };

  const handleCreateGoal = () => {
    if (!newGoal.type || !newGoal.title || !newGoal.target) {
      toast({
        title: "Missing Fields",
        description: "Please fill in all required fields.",
        variant: "destructive"
      });
      return;
    }

    const goalData = {
      id: goals.length + 1,
      ...newGoal,
      target: parseInt(newGoal.target),
      current: 0,
      active: true
    };

    setGoals([...goals, goalData]);
    setShowCreateDialog(false);
    setNewGoal({
      type: "",
      title: "",
      target: "",
      description: "",
      topic: ""
    });

    toast({
      title: "Goal Created!",
      description: `Successfully created "${goalData.title}" goal.`,
    });
  };

  const toggleGoalStatus = (goalId) => {
    setGoals(goals.map(goal => 
      goal.id === goalId 
        ? { ...goal, active: !goal.active }
        : goal
    ));
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="space-y-2">
          <h1 className="text-3xl font-bold text-white flex items-center space-x-3">
            <Target className="h-8 w-8 text-green-400" />
            <span>Goals & Targets</span>
          </h1>
          <p className="text-slate-400">
            Set and track your coding goals to stay motivated
          </p>
        </div>
        
        <Dialog open={showCreateDialog} onOpenChange={setShowCreateDialog}>
          <DialogTrigger asChild>
            <Button className="bg-emerald-600 hover:bg-emerald-700 text-white">
              <Plus className="h-4 w-4 mr-2" />
              New Goal
            </Button>
          </DialogTrigger>
          <DialogContent className="bg-slate-800 border-slate-700 text-white">
            <DialogHeader>
              <DialogTitle className="flex items-center space-x-2">
                <Plus className="h-5 w-5 text-emerald-400" />
                <span>Create New Goal</span>
              </DialogTitle>
            </DialogHeader>
            <div className="space-y-4">
              <div className="space-y-2">
                <Label className="text-slate-200">Goal Type *</Label>
                <Select 
                  value={newGoal.type} 
                  onValueChange={(value) => setNewGoal({...newGoal, type: value})}
                >
                  <SelectTrigger className="bg-slate-700 border-slate-600">
                    <SelectValue placeholder="Select goal type" />
                  </SelectTrigger>
                  <SelectContent>
                    {goalTypes.map((type) => {
                      const Icon = type.icon;
                      return (
                        <SelectItem key={type.value} value={type.value}>
                          <div className="flex items-center space-x-2">
                            <Icon className="h-4 w-4" />
                            <span>{type.label}</span>
                          </div>
                        </SelectItem>
                      );
                    })}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label className="text-slate-200">Goal Title *</Label>
                <Input
                  value={newGoal.title}
                  onChange={(e) => setNewGoal({...newGoal, title: e.target.value})}
                  placeholder="e.g., 50 Day Coding Streak"
                  className="bg-slate-700 border-slate-600 text-white"
                />
              </div>

              <div className="space-y-2">
                <Label className="text-slate-200">Target Value *</Label>
                <Input
                  type="number"
                  value={newGoal.target}
                  onChange={(e) => setNewGoal({...newGoal, target: e.target.value})}
                  placeholder="e.g., 50"
                  className="bg-slate-700 border-slate-600 text-white"
                />
              </div>

              {newGoal.type === "topic_mastery" && (
                <div className="space-y-2">
                  <Label className="text-slate-200">Topic</Label>
                  <Select 
                    value={newGoal.topic} 
                    onValueChange={(value) => setNewGoal({...newGoal, topic: value})}
                  >
                    <SelectTrigger className="bg-slate-700 border-slate-600">
                      <SelectValue placeholder="Select topic" />
                    </SelectTrigger>
                    <SelectContent>
                      {predefinedTopics.map((topic) => (
                        <SelectItem key={topic} value={topic}>
                          {topic}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              )}

              <div className="space-y-2">
                <Label className="text-slate-200">Description</Label>
                <Input
                  value={newGoal.description}
                  onChange={(e) => setNewGoal({...newGoal, description: e.target.value})}
                  placeholder="Describe your goal"
                  className="bg-slate-700 border-slate-600 text-white"
                />
              </div>

              <Button 
                onClick={handleCreateGoal}
                className="w-full bg-emerald-600 hover:bg-emerald-700"
              >
                Create Goal
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {/* Active Goals */}
      <div className="space-y-4">
        <h2 className="text-xl font-semibold text-white flex items-center space-x-2">
          <CheckCircle className="h-5 w-5 text-emerald-400" />
          <span>Active Goals</span>
        </h2>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {goals.filter(goal => goal.active).map((goal) => {
            const progress = (goal.current / goal.target) * 100;
            const colorClass = getGoalColor(goal.type);
            
            return (
              <Card key={goal.id} className="bg-gradient-to-br from-slate-800 to-slate-900 border-slate-700">
                <CardHeader className="pb-3">
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-slate-200 flex items-center space-x-2">
                      {getGoalIcon(goal.type)}
                      <span>{goal.title}</span>
                    </CardTitle>
                    <Badge 
                      variant="outline" 
                      className={`${getProgressColor(progress)} border-current`}
                    >
                      {Math.round(progress)}%
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="text-slate-300 text-sm">Progress</span>
                      <span className="text-slate-200 font-medium">
                        {goal.current}/{goal.target}
                      </span>
                    </div>
                    <Progress value={progress} className="h-3" />
                  </div>
                  
                  {goal.description && (
                    <p className="text-slate-400 text-sm">{goal.description}</p>
                  )}
                  
                  <div className="flex items-center space-x-2">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => toggleGoalStatus(goal.id)}
                      className="border-slate-600 text-slate-300 hover:text-white"
                    >
                      Pause Goal
                    </Button>
                    
                    {progress >= 100 && (
                      <Badge className="bg-emerald-600 text-white">
                        <Trophy className="h-3 w-3 mr-1" />
                        Completed!
                      </Badge>
                    )}
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>

      {/* Paused/Inactive Goals */}
      {goals.some(goal => !goal.active) && (
        <div className="space-y-4">
          <h2 className="text-xl font-semibold text-white flex items-center space-x-2">
            <Clock className="h-5 w-5 text-slate-400" />
            <span>Paused Goals</span>
          </h2>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {goals.filter(goal => !goal.active).map((goal) => {
              const progress = (goal.current / goal.target) * 100;
              
              return (
                <Card key={goal.id} className="bg-gradient-to-br from-slate-800/50 to-slate-900/50 border-slate-700/50 opacity-75">
                  <CardHeader className="pb-3">
                    <CardTitle className="text-slate-300 flex items-center space-x-2">
                      {getGoalIcon(goal.type)}
                      <span>{goal.title}</span>
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-2">
                      <Progress value={progress} className="h-2" />
                      <div className="text-right">
                        <span className="text-slate-400 text-sm">
                          {goal.current}/{goal.target} ({Math.round(progress)}%)
                        </span>
                      </div>
                    </div>
                    
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => toggleGoalStatus(goal.id)}
                      className="border-slate-600 text-slate-300 hover:text-white"
                    >
                      Resume Goal
                    </Button>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};

export default GoalsManager;