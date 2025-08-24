import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Progress } from "./ui/progress";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { BookOpen, TrendingUp, Target, Award } from "lucide-react";
import { mockTopics, mockProblems } from "../mock";

const TopicsTracker = () => {
  // Calculate recent activity for each topic
  const getRecentActivity = (topicName) => {
    return mockProblems
      .filter(problem => problem.topic === topicName)
      .slice(0, 3);
  };

  const getMasteryColor = (percentage) => {
    if (percentage >= 80) return "text-emerald-400";
    if (percentage >= 60) return "text-yellow-400";
    return "text-red-400";
  };

  const getMasteryLabel = (percentage) => {
    if (percentage >= 80) return "Expert";
    if (percentage >= 60) return "Intermediate";
    return "Beginner";
  };

  return (
    <div className="space-y-6">
      <div className="text-center space-y-2">
        <h1 className="text-3xl font-bold text-white flex items-center justify-center space-x-3">
          <BookOpen className="h-8 w-8 text-purple-400" />
          <span>Topics Mastery</span>
        </h1>
        <p className="text-slate-400">
          Track your progress across different coding topics
        </p>
      </div>

      {/* Overall Progress Summary */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="bg-gradient-to-br from-slate-800 to-slate-900 border-slate-700">
          <CardContent className="p-6">
            <div className="flex items-center space-x-3">
              <Target className="h-8 w-8 text-blue-500" />
              <div>
                <div className="text-2xl font-bold text-white">
                  {mockTopics.length}
                </div>
                <div className="text-slate-400 text-sm">Topics Tracked</div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-slate-800 to-slate-900 border-slate-700">
          <CardContent className="p-6">
            <div className="flex items-center space-x-3">
              <Award className="h-8 w-8 text-emerald-500" />
              <div>
                <div className="text-2xl font-bold text-white">
                  {mockTopics.filter(t => t.masteryPercentage >= 80).length}
                </div>
                <div className="text-slate-400 text-sm">Expert Level</div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-slate-800 to-slate-900 border-slate-700">
          <CardContent className="p-6">
            <div className="flex items-center space-x-3">
              <TrendingUp className="h-8 w-8 text-yellow-500" />
              <div>
                <div className="text-2xl font-bold text-white">
                  {Math.round(mockTopics.reduce((sum, t) => sum + t.masteryPercentage, 0) / mockTopics.length)}%
                </div>
                <div className="text-slate-400 text-sm">Average Mastery</div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Topics Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {mockTopics.map((topic) => {
          const recentActivity = getRecentActivity(topic.name);
          
          return (
            <Card key={topic.id} className="bg-gradient-to-br from-slate-800 to-slate-900 border-slate-700 hover:border-slate-600 transition-colors">
              <CardHeader className="pb-3">
                <div className="flex items-center justify-between">
                  <CardTitle className="text-slate-200 flex items-center space-x-2">
                    <div 
                      className="w-3 h-3 rounded-full"
                      style={{ backgroundColor: topic.color }}
                    ></div>
                    <span>{topic.name}</span>
                  </CardTitle>
                  <Badge 
                    variant="outline" 
                    className={`${getMasteryColor(topic.masteryPercentage)} border-current`}
                  >
                    {getMasteryLabel(topic.masteryPercentage)}
                  </Badge>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                {/* Progress Bar */}
                <div className="space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="text-slate-300 text-sm">Progress</span>
                    <span className="text-slate-200 font-medium">
                      {topic.solvedProblems}/{topic.totalProblems} problems
                    </span>
                  </div>
                  <Progress 
                    value={topic.masteryPercentage} 
                    className="h-3"
                    style={{
                      '--progress-color': topic.color
                    }}
                  />
                  <div className="text-right">
                    <span className={`text-lg font-bold ${getMasteryColor(topic.masteryPercentage)}`}>
                      {topic.masteryPercentage}%
                    </span>
                  </div>
                </div>

                {/* Recent Activity */}
                {recentActivity.length > 0 && (
                  <div className="space-y-2">
                    <h4 className="text-slate-300 text-sm font-medium">Recent Activity</h4>
                    <div className="space-y-1">
                      {recentActivity.map((problem) => (
                        <div 
                          key={problem.id} 
                          className="flex items-center justify-between p-2 bg-slate-700/50 rounded-md"
                        >
                          <div className="flex items-center space-x-2">
                            <div 
                              className={`w-2 h-2 rounded-full ${
                                problem.solved ? 'bg-emerald-400' : 'bg-red-400'
                              }`}
                            ></div>
                            <span className="text-slate-200 text-sm truncate">
                              {problem.title}
                            </span>
                          </div>
                          <Badge 
                            variant="outline" 
                            size="sm"
                            className={`text-xs ${
                              problem.difficulty === "Easy" ? "text-green-400 border-green-400" :
                              problem.difficulty === "Medium" ? "text-yellow-400 border-yellow-400" :
                              "text-red-400 border-red-400"
                            }`}
                          >
                            {problem.difficulty}
                          </Badge>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Action Button */}
                <Button 
                  variant="outline" 
                  size="sm" 
                  className="w-full border-slate-600 text-slate-300 hover:text-white hover:border-slate-500"
                >
                  Practice {topic.name}
                </Button>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
};

export default TopicsTracker;