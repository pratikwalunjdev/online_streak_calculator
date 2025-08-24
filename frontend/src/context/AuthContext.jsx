import React, { createContext, useContext, useState, useEffect } from "react";

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  // Mock user data with comprehensive profile
  const mockUser = {
    id: 1,
    name: "Alex Chen",
    username: "alexchen_dev",
    email: "alex.chen@example.com",
    currentStreak: 47,
    longestStreak: 89,
    totalProblems: 342,
    joinDate: "2024-01-15",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Alex",
    dateOfBirth: "1995-03-15",
    nationality: "United States",
    city: "San Francisco, CA",
    bio: "Passionate full-stack developer with a love for clean code and innovative solutions. Always learning and growing in the tech world! 🚀",
    occupation: "Senior Software Engineer",
    company: "TechCorp Inc.",
    yearsOfExperience: "5",
    favoriteLanguages: ["JavaScript", "Python", "TypeScript"],
    githubUrl: "https://github.com/alexchen",
    linkedinUrl: "https://linkedin.com/in/alexchen",
    timezone: "PST (UTC-8)",
    codingStyle: "Clean Code & Test-Driven Development with focus on maintainable architecture",
    currentGoal: "Master System Design & Microservices Architecture for scalable applications"
  };

  useEffect(() => {
    // Simulate checking for existing session
    const savedUser = localStorage.getItem("codestreak_user");
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
    setIsLoading(false);
  }, []);

  const login = async (email, password) => {
    // Mock login - in real app this would call API
    setIsLoading(true);
    
    // Simulate API call delay
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    if (email && password) {
      const userData = { ...mockUser, email };
      setUser(userData);
      localStorage.setItem("codestreak_user", JSON.stringify(userData));
      setIsLoading(false);
      return { success: true };
    } else {
      setIsLoading(false);
      return { success: false, error: "Invalid credentials" };
    }
  };

  const signup = async (name, email, password) => {
    // Mock signup - in real app this would call API
    setIsLoading(true);
    
    // Simulate API call delay
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    if (name && email && password) {
      const userData = {
        ...mockUser,
        name,
        email,
        currentStreak: 0,
        longestStreak: 0,
        totalProblems: 0,
        joinDate: new Date().toISOString().split('T')[0]
      };
      setUser(userData);
      localStorage.setItem("codestreak_user", JSON.stringify(userData));
      setIsLoading(false);
      return { success: true };
    } else {
      setIsLoading(false);
      return { success: false, error: "Please fill all fields" };
    }
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem("codestreak_user");
  };

  const value = {
    user,
    isLoading,
    login,
    signup,
    logout
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};