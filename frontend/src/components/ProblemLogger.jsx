import React, { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Textarea } from "./ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Switch } from "./ui/switch";
import { Badge } from "./ui/badge";
import { Plus, Clock, Code, BookOpen, Link, Languages } from "lucide-react";
import { useToast } from "../hooks/use-toast";
import { predefinedTopics, difficultyLevels, codingPlatforms, programmingLanguages } from "../mock";

const ProblemLogger = () => {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    title: "",
    difficulty: "",
    topic: "",
    platform: "leetcode",
    language: "",
    timeSpent: "",
    solved: true,
    notes: "",
    problemUrl: ""
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Validate required fields
    if (!formData.title || !formData.difficulty || !formData.topic || !formData.language || !formData.timeSpent) {
      toast({
        title: "Missing Fields",
        description: "Please fill in all required fields.",
        variant: "destructive"
      });
      return;
    }

    // Validate URL if provided
    if (formData.problemUrl && !isValidUrl(formData.problemUrl)) {
      toast({
        title: "Invalid URL",
        description: "Please enter a valid problem URL.",
        variant: "destructive"
      });
      return;
    }

    // Mock submission - in real app this would call the API
    console.log("Submitting problem:", formData);
    
    toast({
      title: "Problem Logged!",
      description: `Successfully logged "${formData.title}" to your coding streak.`,
    });

    // Reset form
    setFormData({
      title: "",
      difficulty: "",
      topic: "",
      platform: "leetcode",
      language: "",
      timeSpent: "",
      solved: true,
      notes: "",
      problemUrl: ""
    });
  };

  const handleInputChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const isValidUrl = (string) => {
    try {
      new URL(string);
      return true;
    } catch (_) {
      return false;
    }
  };

  const getPlatformData = (value) => {
    return codingPlatforms.find(p => p.value === value) || codingPlatforms[0];
  };

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <div className="text-center space-y-2">
        <h1 className="text-3xl font-bold text-white flex items-center justify-center space-x-3">
          <Plus className="h-8 w-8 text-emerald-400" />
          <span>Log New Problem</span>
        </h1>
        <p className="text-slate-400">
          Keep track of your coding practice and maintain your streak!
        </p>
      </div>

      <Card className="bg-gradient-to-br from-slate-800 to-slate-900 border-slate-700">
        <CardHeader>
          <CardTitle className="text-slate-200 flex items-center space-x-2">
            <Code className="h-5 w-5 text-blue-500" />
            <span>Problem Details</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Problem Title */}
            <div className="space-y-2">
              <Label htmlFor="title" className="text-slate-200">
                Problem Title *
              </Label>
              <Input
                id="title"
                value={formData.title}
                onChange={(e) => handleInputChange("title", e.target.value)}
                placeholder="e.g., Two Sum, Binary Tree Traversal"
                className="bg-slate-700 border-slate-600 text-white placeholder:text-slate-400"
              />
            </div>

            {/* Problem URL (Optional) */}
            <div className="space-y-2">
              <Label htmlFor="problemUrl" className="text-slate-200 flex items-center space-x-1">
                <Link className="h-4 w-4" />
                <span>Problem URL (Optional)</span>
              </Label>
              <Input
                id="problemUrl"
                type="url"
                value={formData.problemUrl}
                onChange={(e) => handleInputChange("problemUrl", e.target.value)}
                placeholder="https://leetcode.com/problems/two-sum/"
                className="bg-slate-700 border-slate-600 text-white placeholder:text-slate-400"
              />
            </div>

            {/* Platform and Difficulty */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label className="text-slate-200">Platform *</Label>
                <Select 
                  value={formData.platform} 
                  onValueChange={(value) => handleInputChange("platform", value)}
                >
                  <SelectTrigger className="bg-slate-700 border-slate-600 text-white">
                    <SelectValue placeholder="Select platform" />
                  </SelectTrigger>
                  <SelectContent>
                    {codingPlatforms.map((platform) => (
                      <SelectItem key={platform.value} value={platform.value}>
                        <div className="flex items-center space-x-2">
                          <span className="text-sm">{platform.icon}</span>
                          <span>{platform.label}</span>
                        </div>
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label className="text-slate-200">Difficulty *</Label>
                <Select 
                  value={formData.difficulty} 
                  onValueChange={(value) => handleInputChange("difficulty", value)}
                >
                  <SelectTrigger className="bg-slate-700 border-slate-600 text-white">
                    <SelectValue placeholder="Select difficulty" />
                  </SelectTrigger>
                  <SelectContent>
                    {difficultyLevels.map((level) => (
                      <SelectItem key={level} value={level}>
                        <Badge 
                          variant="outline" 
                          className={`${
                            level === "Easy" ? "text-green-400 border-green-400" :
                            level === "Medium" ? "text-yellow-400 border-yellow-400" :
                            "text-red-400 border-red-400"
                          }`}
                        >
                          {level}
                        </Badge>
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            {/* Topic and Language */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label className="text-slate-200">Topic *</Label>
                <Select 
                  value={formData.topic} 
                  onValueChange={(value) => handleInputChange("topic", value)}
                >
                  <SelectTrigger className="bg-slate-700 border-slate-600 text-white">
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

              <div className="space-y-2">
                <Label className="text-slate-200 flex items-center space-x-1">
                  <Languages className="h-4 w-4" />
                  <span>Programming Language *</span>
                </Label>
                <Select 
                  value={formData.language} 
                  onValueChange={(value) => handleInputChange("language", value)}
                >
                  <SelectTrigger className="bg-slate-700 border-slate-600 text-white">
                    <SelectValue placeholder="Select language" />
                  </SelectTrigger>
                  <SelectContent>
                    {programmingLanguages.map((language) => (
                      <SelectItem key={language} value={language}>
                        {language}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            {/* Time Spent */}
            <div className="space-y-2">
              <Label htmlFor="timeSpent" className="text-slate-200 flex items-center space-x-1">
                <Clock className="h-4 w-4" />
                <span>Time Spent (minutes) *</span>
              </Label>
              <Input
                id="timeSpent"
                type="number"
                value={formData.timeSpent}
                onChange={(e) => handleInputChange("timeSpent", e.target.value)}
                placeholder="30"
                min="1"
                className="bg-slate-700 border-slate-600 text-white placeholder:text-slate-400"
              />
            </div>

            {/* Solved Status */}
            <div className="flex items-center justify-between p-4 bg-slate-700/50 rounded-lg">
              <div className="space-y-1">
                <Label className="text-slate-200 font-medium">
                  Did you solve this problem?
                </Label>
                <p className="text-slate-400 text-sm">
                  Mark as solved if you completed it successfully
                </p>
              </div>
              <Switch
                checked={formData.solved}
                onCheckedChange={(checked) => handleInputChange("solved", checked)}
              />
            </div>

            {/* Notes */}
            <div className="space-y-2">
              <Label htmlFor="notes" className="text-slate-200">
                Notes (Optional)
              </Label>
              <Textarea
                id="notes"
                value={formData.notes}
                onChange={(e) => handleInputChange("notes", e.target.value)}
                placeholder="Any thoughts, approaches, or learnings from this problem..."
                className="bg-slate-700 border-slate-600 text-white placeholder:text-slate-400"
                rows={3}
              />
            </div>

            {/* Submit Button */}
            <Button 
              type="submit" 
              className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-medium py-3"
            >
              <Plus className="h-4 w-4 mr-2" />
              Log Problem
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
};

export default ProblemLogger;