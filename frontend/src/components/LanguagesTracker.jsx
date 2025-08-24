import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Progress } from "./ui/progress";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { Languages, TrendingUp, Target, Award, Code, Zap } from "lucide-react";
import { mockLanguages } from "../mock";

const LanguagesTracker = () => {
  const getMasteryColor = (percentage) => {
    if (percentage >= 80) return "text-emerald-400";
    if (percentage >= 60) return "text-yellow-400";
    return "text-orange-400";
  };

  const getMasteryLabel = (percentage) => {
    if (percentage >= 80) return "Expert";
    if (percentage >= 60) return "Intermediate";
    return "Beginner";
  };

  const totalProblems = mockLanguages.reduce((sum, lang) => sum + lang.problemsSolved, 0);
  const averageMastery = Math.round(
    mockLanguages.reduce((sum, lang) => sum + lang.masteryPercentage, 0) / mockLanguages.length
  );
  const expertLanguages = mockLanguages.filter(lang => lang.masteryPercentage >= 80).length;

  return (
    <div className="space-y-6">
      <div className="text-center space-y-2">
        <h1 className="text-3xl font-bold text-white flex items-center justify-center space-x-3">
          <Languages className="h-8 w-8 text-cyan-400" />
          <span>Programming Languages</span>
        </h1>
        <p className="text-slate-400">
          Master different programming languages and track your expertise
        </p>
      </div>

      {/* Overall Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="bg-gradient-to-br from-slate-800 to-slate-900 border-slate-700">
          <CardContent className="p-6">
            <div className="flex items-center space-x-3">
              <Languages className="h-8 w-8 text-cyan-500" />
              <div>
                <div className="text-2xl font-bold text-white">
                  {mockLanguages.length}
                </div>
                <div className="text-slate-400 text-sm">Languages</div>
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
                  {expertLanguages}
                </div>
                <div className="text-slate-400 text-sm">Expert Level</div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-slate-800 to-slate-900 border-slate-700">
          <CardContent className="p-6">
            <div className="flex items-center space-x-3">
              <Code className="h-8 w-8 text-purple-500" />
              <div>
                <div className="text-2xl font-bold text-white">
                  {totalProblems}
                </div>
                <div className="text-slate-400 text-sm">Total Problems</div>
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
                  {averageMastery}%
                </div>
                <div className="text-slate-400 text-sm">Avg Mastery</div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Languages Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {mockLanguages.map((language) => (
          <Card key={language.id} className="bg-gradient-to-br from-slate-800 to-slate-900 border-slate-700 hover:border-slate-600 transition-colors">
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <CardTitle className="text-slate-200 flex items-center space-x-3">
                  <div 
                    className="w-4 h-4 rounded-full flex-shrink-0"
                    style={{ backgroundColor: language.color }}
                  ></div>
                  <span>{language.name}</span>
                </CardTitle>
                <Badge 
                  variant="outline" 
                  className={`${getMasteryColor(language.masteryPercentage)} border-current`}
                >
                  {getMasteryLabel(language.masteryPercentage)}
                </Badge>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              {/* Progress Section */}
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-slate-300 text-sm">Mastery Progress</span>
                  <span className="text-slate-200 font-medium">
                    {language.problemsSolved} problems solved
                  </span>
                </div>
                <Progress 
                  value={language.masteryPercentage} 
                  className="h-3"
                />
                <div className="text-right">
                  <span className={`text-xl font-bold ${getMasteryColor(language.masteryPercentage)}`}>
                    {language.masteryPercentage}%
                  </span>
                </div>
              </div>

              {/* Strength Areas */}
              <div className="space-y-2">
                <h4 className="text-slate-300 text-sm font-medium flex items-center space-x-1">
                  <Zap className="h-3 w-3" />
                  <span>Strength Areas</span>
                </h4>
                <div className="flex flex-wrap gap-1">
                  {language.strengthAreas.map((area, index) => (
                    <Badge 
                      key={index}
                      variant="secondary" 
                      className="text-xs bg-slate-700 text-slate-300"
                    >
                      {area}
                    </Badge>
                  ))}
                </div>
              </div>

              {/* Recent Activity */}
              <div className="space-y-2">
                <h4 className="text-slate-300 text-sm font-medium">Recent Activity</h4>
                <div className="space-y-1">
                  {language.recentActivity.slice(0, 3).map((activity, index) => (
                    <div 
                      key={index}
                      className="flex items-center justify-between p-2 bg-slate-700/50 rounded-md text-sm"
                    >
                      <span className="text-slate-200 truncate">{activity}</span>
                      <div 
                        className="w-2 h-2 rounded-full ml-2"
                        style={{ backgroundColor: language.color }}
                      ></div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Action Button */}
              <Button 
                variant="outline" 
                size="sm" 
                className="w-full border-slate-600 text-slate-300 hover:text-white hover:border-slate-500"
              >
                Practice {language.name}
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Language Comparison Chart */}
      <Card className="bg-gradient-to-br from-slate-800 to-slate-900 border-slate-700">
        <CardHeader>
          <CardTitle className="text-slate-200 flex items-center space-x-2">
            <Target className="h-5 w-5 text-blue-500" />
            <span>Language Mastery Comparison</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {mockLanguages
              .sort((a, b) => b.masteryPercentage - a.masteryPercentage)
              .map((language, index) => (
                <div key={language.id} className="space-y-2">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <span className="text-slate-400 text-sm font-mono">
                        #{index + 1}
                      </span>
                      <div 
                        className="w-3 h-3 rounded-full"
                        style={{ backgroundColor: language.color }}
                      ></div>
                      <span className="text-slate-200 font-medium">
                        {language.name}
                      </span>
                    </div>
                    <div className="flex items-center space-x-3">
                      <span className="text-slate-300 text-sm">
                        {language.problemsSolved} problems
                      </span>
                      <span className={`font-bold ${getMasteryColor(language.masteryPercentage)}`}>
                        {language.masteryPercentage}%
                      </span>
                    </div>
                  </div>
                  <Progress value={language.masteryPercentage} className="h-2" />
                </div>
              ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default LanguagesTracker;