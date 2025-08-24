import React, { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Textarea } from "./ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import { Badge } from "./ui/badge";
import { 
  User, 
  Edit3, 
  Save, 
  X, 
  Calendar,
  MapPin,
  Globe,
  Github,
  Linkedin,
  Code,
  Clock,
  Briefcase,
  Star,
  Trophy,
  Target
} from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { useToast } from "../hooks/use-toast";
import { programmingLanguages } from "../mock";

const Profile = () => {
  const { user } = useAuth();
  const { toast } = useToast();
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    name: user?.name || "",
    username: user?.username || "alexchen_dev",
    email: user?.email || "",
    dateOfBirth: user?.dateOfBirth || "1995-03-15",
    nationality: user?.nationality || "United States",
    city: user?.city || "San Francisco, CA",
    bio: user?.bio || "Passionate full-stack developer with a love for clean code and innovative solutions. Always learning and growing in the tech world.",
    occupation: user?.occupation || "Senior Software Engineer",
    company: user?.company || "TechCorp Inc.",
    yearsOfExperience: user?.yearsOfExperience || "5",
    favoriteLanguages: user?.favoriteLanguages || ["JavaScript", "Python", "TypeScript"],
    githubUrl: user?.githubUrl || "https://github.com/alexchen",
    linkedinUrl: user?.linkedinUrl || "https://linkedin.com/in/alexchen",
    timezone: user?.timezone || "PST (UTC-8)",
    codingStyle: user?.codingStyle || "Clean Code & Test-Driven Development",
    currentGoal: user?.currentGoal || "Master System Design & Microservices Architecture"
  });

  const countries = [
    "United States", "Canada", "United Kingdom", "Germany", "France", "Japan", 
    "Australia", "India", "Brazil", "South Korea", "Netherlands", "Sweden", 
    "Singapore", "Switzerland", "Ireland", "New Zealand", "Denmark", "Norway"
  ];

  const timezones = [
    "PST (UTC-8)", "MST (UTC-7)", "CST (UTC-6)", "EST (UTC-5)",
    "GMT (UTC+0)", "CET (UTC+1)", "IST (UTC+5:30)", "JST (UTC+9)",
    "AEST (UTC+10)", "Other"
  ];

  const handleInputChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleLanguageToggle = (language) => {
    setFormData(prev => ({
      ...prev,
      favoriteLanguages: prev.favoriteLanguages.includes(language)
        ? prev.favoriteLanguages.filter(lang => lang !== language)
        : [...prev.favoriteLanguages, language]
    }));
  };

  const handleSave = () => {
    // Mock save - in real app this would call the API
    console.log("Saving profile:", formData);
    
    toast({
      title: "Profile Updated!",
      description: "Your profile has been successfully updated.",
    });
    
    setIsEditing(false);
  };

  const handleCancel = () => {
    // Reset form data to original user data
    setFormData({
      name: user?.name || "",
      username: user?.username || "alexchen_dev",
      email: user?.email || "",
      dateOfBirth: user?.dateOfBirth || "1995-03-15",
      nationality: user?.nationality || "United States",
      city: user?.city || "San Francisco, CA",
      bio: user?.bio || "Passionate full-stack developer with a love for clean code and innovative solutions.",
      occupation: user?.occupation || "Senior Software Engineer",
      company: user?.company || "TechCorp Inc.",
      yearsOfExperience: user?.yearsOfExperience || "5",
      favoriteLanguages: user?.favoriteLanguages || ["JavaScript", "Python", "TypeScript"],
      githubUrl: user?.githubUrl || "https://github.com/alexchen",
      linkedinUrl: user?.linkedinUrl || "https://linkedin.com/in/alexchen",
      timezone: user?.timezone || "PST (UTC-8)",
      codingStyle: user?.codingStyle || "Clean Code & Test-Driven Development",
      currentGoal: user?.currentGoal || "Master System Design & Microservices Architecture"
    });
    setIsEditing(false);
  };

  const calculateAge = (birthDate) => {
    const today = new Date();
    const birth = new Date(birthDate);
    let age = today.getFullYear() - birth.getFullYear();
    const monthDiff = today.getMonth() - birth.getMonth();
    
    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birth.getDate())) {
      age--;
    }
    
    return age;
  };

  const getJoinDuration = (joinDate) => {
    const today = new Date();
    const join = new Date(joinDate);
    const months = (today.getFullYear() - join.getFullYear()) * 12 + (today.getMonth() - join.getMonth());
    
    if (months < 12) {
      return `${months} month${months !== 1 ? 's' : ''}`;
    } else {
      const years = Math.floor(months / 12);
      return `${years} year${years !== 1 ? 's' : ''}`;
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="space-y-1">
          <h1 className="text-3xl font-bold text-white flex items-center space-x-3">
            <User className="h-8 w-8 text-purple-400" />
            <span>Profile Settings</span>
          </h1>
          <p className="text-slate-400">
            Manage your personal information and coding preferences
          </p>
        </div>
        
        <div className="flex items-center space-x-2">
          {isEditing ? (
            <>
              <Button
                variant="outline"
                onClick={handleCancel}
                className="border-slate-600 text-slate-300 hover:text-white"
              >
                <X className="h-4 w-4 mr-2" />
                Cancel
              </Button>
              <Button
                onClick={handleSave}
                className="bg-emerald-600 hover:bg-emerald-700 text-white"
              >
                <Save className="h-4 w-4 mr-2" />
                Save Changes
              </Button>
            </>
          ) : (
            <Button
              onClick={() => setIsEditing(true)}
              className="bg-blue-600 hover:bg-blue-700 text-white"
            >
              <Edit3 className="h-4 w-4 mr-2" />
              Edit Profile
            </Button>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Profile Summary Card */}
        <Card className="lg:col-span-1 bg-gradient-to-br from-slate-800 to-slate-900 border-slate-700">
          <CardHeader className="text-center">
            <div className="flex flex-col items-center space-y-4">
              <Avatar className="h-24 w-24">
                <AvatarImage src={user?.avatar} alt={formData.name} />
                <AvatarFallback className="bg-emerald-600 text-white text-2xl">
                  {formData.name?.charAt(0) || "U"}
                </AvatarFallback>
              </Avatar>
              
              <div className="space-y-2">
                <h2 className="text-xl font-bold text-white">{formData.name}</h2>
                <p className="text-slate-400">@{formData.username}</p>
                <Badge variant="outline" className="text-emerald-400 border-emerald-400">
                  {formData.occupation}
                </Badge>
              </div>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-3">
              <div className="flex items-center space-x-3 text-sm">
                <Calendar className="h-4 w-4 text-slate-400" />
                <span className="text-slate-300">
                  Joined {getJoinDuration(user?.joinDate)} ago
                </span>
              </div>
              
              <div className="flex items-center space-x-3 text-sm">
                <MapPin className="h-4 w-4 text-slate-400" />
                <span className="text-slate-300">{formData.city}</span>
              </div>
              
              <div className="flex items-center space-x-3 text-sm">
                <Globe className="h-4 w-4 text-slate-400" />
                <span className="text-slate-300">{formData.nationality}</span>
              </div>
              
              <div className="flex items-center space-x-3 text-sm">
                <Clock className="h-4 w-4 text-slate-400" />
                <span className="text-slate-300">{formData.timezone}</span>
              </div>
            </div>

            {/* Quick Stats */}
            <div className="pt-4 border-t border-slate-700">
              <div className="grid grid-cols-2 gap-4 text-center">
                <div>
                  <div className="text-2xl font-bold text-emerald-400">{user?.currentStreak}</div>
                  <div className="text-slate-400 text-xs">Current Streak</div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-yellow-400">{user?.totalProblems}</div>
                  <div className="text-slate-400 text-xs">Total Problems</div>
                </div>
              </div>
            </div>

            {/* Social Links */}
            <div className="pt-4 border-t border-slate-700">
              <div className="flex justify-center space-x-4">
                {formData.githubUrl && (
                  <a 
                    href={formData.githubUrl} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="text-slate-400 hover:text-white transition-colors"
                  >
                    <Github className="h-5 w-5" />
                  </a>
                )}
                {formData.linkedinUrl && (
                  <a 
                    href={formData.linkedinUrl} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="text-slate-400 hover:text-white transition-colors"
                  >
                    <Linkedin className="h-5 w-5" />
                  </a>
                )}
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Profile Details */}
        <div className="lg:col-span-2 space-y-6">
          {/* Personal Information */}
          <Card className="bg-gradient-to-br from-slate-800 to-slate-900 border-slate-700">
            <CardHeader>
              <CardTitle className="text-slate-200 flex items-center space-x-2">
                <User className="h-5 w-5 text-blue-500" />
                <span>Personal Information</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label className="text-slate-200">Full Name</Label>
                  {isEditing ? (
                    <Input
                      value={formData.name}
                      onChange={(e) => handleInputChange("name", e.target.value)}
                      className="bg-slate-700 border-slate-600 text-white"
                    />
                  ) : (
                    <div className="text-slate-300 bg-slate-700/50 p-3 rounded-md">
                      {formData.name}
                    </div>
                  )}
                </div>

                <div className="space-y-2">
                  <Label className="text-slate-200">Username</Label>
                  {isEditing ? (
                    <Input
                      value={formData.username}
                      onChange={(e) => handleInputChange("username", e.target.value)}
                      className="bg-slate-700 border-slate-600 text-white"
                    />
                  ) : (
                    <div className="text-slate-300 bg-slate-700/50 p-3 rounded-md">
                      @{formData.username}
                    </div>
                  )}
                </div>

                <div className="space-y-2">
                  <Label className="text-slate-200">Email</Label>
                  <div className="text-slate-300 bg-slate-700/50 p-3 rounded-md">
                    {formData.email}
                  </div>
                </div>

                <div className="space-y-2">
                  <Label className="text-slate-200">Date of Birth</Label>
                  {isEditing ? (
                    <Input
                      type="date"
                      value={formData.dateOfBirth}
                      onChange={(e) => handleInputChange("dateOfBirth", e.target.value)}
                      className="bg-slate-700 border-slate-600 text-white"
                    />
                  ) : (
                    <div className="text-slate-300 bg-slate-700/50 p-3 rounded-md">
                      {new Date(formData.dateOfBirth).toLocaleDateString()} ({calculateAge(formData.dateOfBirth)} years old)
                    </div>
                  )}
                </div>

                <div className="space-y-2">
                  <Label className="text-slate-200">Nationality</Label>
                  {isEditing ? (
                    <Select value={formData.nationality} onValueChange={(value) => handleInputChange("nationality", value)}>
                      <SelectTrigger className="bg-slate-700 border-slate-600 text-white">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {countries.map((country) => (
                          <SelectItem key={country} value={country}>{country}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  ) : (
                    <div className="text-slate-300 bg-slate-700/50 p-3 rounded-md">
                      {formData.nationality}
                    </div>
                  )}
                </div>

                <div className="space-y-2">
                  <Label className="text-slate-200">City</Label>
                  {isEditing ? (
                    <Input
                      value={formData.city}
                      onChange={(e) => handleInputChange("city", e.target.value)}
                      className="bg-slate-700 border-slate-600 text-white"
                    />
                  ) : (
                    <div className="text-slate-300 bg-slate-700/50 p-3 rounded-md">
                      {formData.city}
                    </div>
                  )}
                </div>

                <div className="space-y-2">
                  <Label className="text-slate-200">Date Joined</Label>
                  <div className="text-slate-300 bg-slate-700/50 p-3 rounded-md">
                    {new Date(user?.joinDate).toLocaleDateString()} ({getJoinDuration(user?.joinDate)} ago)
                  </div>
                </div>

                <div className="space-y-2">
                  <Label className="text-slate-200">Timezone</Label>
                  {isEditing ? (
                    <Select value={formData.timezone} onValueChange={(value) => handleInputChange("timezone", value)}>
                      <SelectTrigger className="bg-slate-700 border-slate-600 text-white">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {timezones.map((tz) => (
                          <SelectItem key={tz} value={tz}>{tz}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  ) : (
                    <div className="text-slate-300 bg-slate-700/50 p-3 rounded-md">
                      {formData.timezone}
                    </div>
                  )}
                </div>
              </div>

              <div className="space-y-2">
                <Label className="text-slate-200">Bio</Label>
                {isEditing ? (
                  <Textarea
                    value={formData.bio}
                    onChange={(e) => handleInputChange("bio", e.target.value)}
                    className="bg-slate-700 border-slate-600 text-white"
                    rows={3}
                  />
                ) : (
                  <div className="text-slate-300 bg-slate-700/50 p-3 rounded-md">
                    {formData.bio}
                  </div>
                )}
              </div>
            </CardContent>
          </Card>

          {/* Professional Information */}
          <Card className="bg-gradient-to-br from-slate-800 to-slate-900 border-slate-700">
            <CardHeader>
              <CardTitle className="text-slate-200 flex items-center space-x-2">
                <Briefcase className="h-5 w-5 text-green-500" />
                <span>Professional Information</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label className="text-slate-200">Current Role</Label>
                  {isEditing ? (
                    <Input
                      value={formData.occupation}
                      onChange={(e) => handleInputChange("occupation", e.target.value)}
                      className="bg-slate-700 border-slate-600 text-white"
                    />
                  ) : (
                    <div className="text-slate-300 bg-slate-700/50 p-3 rounded-md">
                      {formData.occupation}
                    </div>
                  )}
                </div>

                <div className="space-y-2">
                  <Label className="text-slate-200">Company</Label>
                  {isEditing ? (
                    <Input
                      value={formData.company}
                      onChange={(e) => handleInputChange("company", e.target.value)}
                      className="bg-slate-700 border-slate-600 text-white"
                    />
                  ) : (
                    <div className="text-slate-300 bg-slate-700/50 p-3 rounded-md">
                      {formData.company}
                    </div>
                  )}
                </div>

                <div className="space-y-2">
                  <Label className="text-slate-200">Years of Experience</Label>
                  {isEditing ? (
                    <Input
                      type="number"
                      value={formData.yearsOfExperience}
                      onChange={(e) => handleInputChange("yearsOfExperience", e.target.value)}
                      className="bg-slate-700 border-slate-600 text-white"
                    />
                  ) : (
                    <div className="text-slate-300 bg-slate-700/50 p-3 rounded-md">
                      {formData.yearsOfExperience} years
                    </div>
                  )}
                </div>

                <div className="space-y-2">
                  <Label className="text-slate-200">GitHub Profile</Label>
                  {isEditing ? (
                    <Input
                      value={formData.githubUrl}
                      onChange={(e) => handleInputChange("githubUrl", e.target.value)}
                      className="bg-slate-700 border-slate-600 text-white"
                    />
                  ) : (
                    <div className="text-slate-300 bg-slate-700/50 p-3 rounded-md">
                      <a href={formData.githubUrl} target="_blank" rel="noopener noreferrer" className="text-blue-400 hover:underline">
                        {formData.githubUrl}
                      </a>
                    </div>
                  )}
                </div>

                <div className="space-y-2 md:col-span-2">
                  <Label className="text-slate-200">LinkedIn Profile</Label>
                  {isEditing ? (
                    <Input
                      value={formData.linkedinUrl}
                      onChange={(e) => handleInputChange("linkedinUrl", e.target.value)}
                      className="bg-slate-700 border-slate-600 text-white"
                    />
                  ) : (
                    <div className="text-slate-300 bg-slate-700/50 p-3 rounded-md">
                      <a href={formData.linkedinUrl} target="_blank" rel="noopener noreferrer" className="text-blue-400 hover:underline">
                        {formData.linkedinUrl}
                      </a>
                    </div>
                  )}
                </div>
              </div>

              <div className="space-y-2">
                <Label className="text-slate-200">Coding Style & Philosophy</Label>
                {isEditing ? (
                  <Textarea
                    value={formData.codingStyle}
                    onChange={(e) => handleInputChange("codingStyle", e.target.value)}
                    className="bg-slate-700 border-slate-600 text-white"
                    rows={2}
                  />
                ) : (
                  <div className="text-slate-300 bg-slate-700/50 p-3 rounded-md">
                    {formData.codingStyle}
                  </div>
                )}
              </div>

              <div className="space-y-2">
                <Label className="text-slate-200">Current Learning Goal</Label>
                {isEditing ? (
                  <Input
                    value={formData.currentGoal}
                    onChange={(e) => handleInputChange("currentGoal", e.target.value)}
                    className="bg-slate-700 border-slate-600 text-white"
                  />
                ) : (
                  <div className="text-slate-300 bg-slate-700/50 p-3 rounded-md">
                    {formData.currentGoal}
                  </div>
                )}
              </div>
            </CardContent>
          </Card>

          {/* Favorite Programming Languages */}
          <Card className="bg-gradient-to-br from-slate-800 to-slate-900 border-slate-700">
            <CardHeader>
              <CardTitle className="text-slate-200 flex items-center space-x-2">
                <Code className="h-5 w-5 text-purple-500" />
                <span>Favorite Programming Languages</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              {isEditing ? (
                <div className="space-y-3">
                  <p className="text-slate-400 text-sm">Select your favorite programming languages:</p>
                  <div className="flex flex-wrap gap-2">
                    {programmingLanguages.map((language) => (
                      <Badge
                        key={language}
                        variant={formData.favoriteLanguages.includes(language) ? "default" : "outline"}
                        className={`cursor-pointer transition-colors ${
                          formData.favoriteLanguages.includes(language)
                            ? "bg-emerald-600 text-white"
                            : "border-slate-600 text-slate-300 hover:border-emerald-500"
                        }`}
                        onClick={() => handleLanguageToggle(language)}
                      >
                        {language}
                      </Badge>
                    ))}
                  </div>
                </div>
              ) : (
                <div className="flex flex-wrap gap-2">
                  {formData.favoriteLanguages.map((language) => (
                    <Badge key={language} className="bg-emerald-600 text-white">
                      <Star className="h-3 w-3 mr-1" />
                      {language}
                    </Badge>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Profile;