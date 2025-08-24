// Mock data for Coding Streak Calculator App

export const mockUser = {
  id: 1,
  name: "Alex Chen",
  email: "alex.chen@example.com",
  currentStreak: 47,
  longestStreak: 89,
  totalProblems: 342,
  joinDate: "2024-01-15",
  avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Alex"
};

export const mockProblems = [
  {
    id: 1,
    title: "Two Sum",
    difficulty: "Easy",
    topic: "Arrays",
    platform: "leetcode",
    date: "2024-07-20",
    timeSpent: 25,
    solved: true,
    problemUrl: "https://leetcode.com/problems/two-sum/",
    language: "JavaScript"
  },
  {
    id: 2,
    title: "Binary Tree Traversal",
    difficulty: "Medium",
    topic: "Trees",
    platform: "gfg",
    date: "2024-07-19",
    timeSpent: 45,
    solved: true,
    problemUrl: "https://practice.geeksforgeeks.org/problems/binary-tree-traversal/",
    language: "Python"
  },
  {
    id: 3,
    title: "Merge Intervals",
    difficulty: "Medium",
    topic: "Arrays",
    platform: "leetcode",
    date: "2024-07-18",
    timeSpent: 35,
    solved: true,
    problemUrl: "https://leetcode.com/problems/merge-intervals/",
    language: "Java"
  },
  {
    id: 4,
    title: "Maximum Subarray",
    difficulty: "Hard",
    topic: "Dynamic Programming",
    platform: "codeforces",
    date: "2024-07-17",
    timeSpent: 60,
    solved: false,
    problemUrl: "https://codeforces.com/problem/53/A",
    language: "C++"
  }
];

export const mockTopics = [
  {
    id: 1,
    name: "Arrays",
    totalProblems: 45,
    solvedProblems: 38,
    masteryPercentage: 84,
    color: "#10B981"
  },
  {
    id: 2,
    name: "Dynamic Programming",
    totalProblems: 32,
    solvedProblems: 21,
    masteryPercentage: 66,
    color: "#3B82F6"
  },
  {
    id: 3,
    name: "Trees",
    totalProblems: 28,
    solvedProblems: 25,
    masteryPercentage: 89,
    color: "#8B5CF6"
  },
  {
    id: 4,
    name: "Graphs",
    totalProblems: 22,
    solvedProblems: 15,
    masteryPercentage: 68,
    color: "#F59E0B"
  },
  {
    id: 5,
    name: "Strings",
    totalProblems: 35,
    solvedProblems: 29,
    masteryPercentage: 83,
    color: "#EF4444"
  },
  {
    id: 6,
    name: "Binary Search",
    totalProblems: 18,
    solvedProblems: 16,
    masteryPercentage: 89,
    color: "#06B6D4"
  }
];

export const mockLanguages = [
  {
    id: 1,
    name: "JavaScript",
    problemsSolved: 89,
    masteryPercentage: 85,
    color: "#F7DF1E",
    recentActivity: ["Two Sum", "Valid Parentheses", "Fibonacci"],
    strengthAreas: ["DOM Manipulation", "Async Programming", "ES6+"]
  },
  {
    id: 2,
    name: "Python",
    problemsSolved: 76,
    masteryPercentage: 78,
    color: "#3776AB",
    recentActivity: ["Binary Tree Traversal", "Graph BFS", "DP Problem"],
    strengthAreas: ["Data Structures", "Machine Learning", "Scripting"]
  },
  {
    id: 3,
    name: "Java",
    problemsSolved: 65,
    masteryPercentage: 72,
    color: "#ED8B00",
    recentActivity: ["Merge Intervals", "OOP Design", "Collections"],
    strengthAreas: ["OOP Design", "Concurrency", "Spring Framework"]
  },
  {
    id: 4,
    name: "C++",
    problemsSolved: 54,
    masteryPercentage: 69,
    color: "#00599C",
    recentActivity: ["System Design", "Memory Management", "STL"],
    strengthAreas: ["System Programming", "Performance", "STL"]
  },
  {
    id: 5,
    name: "TypeScript",
    problemsSolved: 43,
    masteryPercentage: 65,
    color: "#3178C6",
    recentActivity: ["Type Guards", "Generics", "Interface Design"],
    strengthAreas: ["Type Safety", "React Development", "API Design"]
  },
  {
    id: 6,
    name: "Go",
    problemsSolved: 28,
    masteryPercentage: 58,
    color: "#00ADD8",
    recentActivity: ["Concurrency", "Web Server", "CLI Tools"],
    strengthAreas: ["Concurrency", "Microservices", "CLI Development"]
  }
];

export const mockGoals = [
  {
    id: 1,
    type: "daily_streak",
    title: "Daily Coding Streak",
    target: 100,
    current: 47,
    description: "Solve at least 1 problem daily",
    active: true
  },
  {
    id: 2,
    type: "weekly_count",
    title: "Weekly Problem Count",
    target: 15,
    current: 12,
    description: "Solve 15 problems this week",
    active: true
  },
  {
    id: 3,
    type: "topic_mastery",
    title: "Arrays Mastery",
    target: 90,
    current: 84,
    description: "Achieve 90% mastery in Arrays",
    active: true
  },
  {
    id: 4,
    type: "language_mastery",
    title: "JavaScript Mastery",
    target: 90,
    current: 85,
    description: "Master JavaScript programming",
    active: true
  }
];

export const mockWeeklyProgress = [
  { day: "Mon", problems: 2, timeSpent: 60, difficulty: { easy: 1, medium: 1, hard: 0 } },
  { day: "Tue", problems: 3, timeSpent: 90, difficulty: { easy: 1, medium: 2, hard: 0 } },
  { day: "Wed", problems: 1, timeSpent: 45, difficulty: { easy: 0, medium: 1, hard: 0 } },
  { day: "Thu", problems: 2, timeSpent: 75, difficulty: { easy: 0, medium: 1, hard: 1 } },
  { day: "Fri", problems: 2, timeSpent: 80, difficulty: { easy: 1, medium: 1, hard: 0 } },
  { day: "Sat", problems: 1, timeSpent: 30, difficulty: { easy: 1, medium: 0, hard: 0 } },
  { day: "Sun", problems: 1, timeSpent: 40, difficulty: { easy: 0, medium: 1, hard: 0 } }
];

// Enhanced colorful streak data
export const mockMonthlyStreak = [
  { date: "2024-07-01", solved: true, problemCount: 2, difficulty: "medium" },
  { date: "2024-07-02", solved: true, problemCount: 1, difficulty: "easy" },
  { date: "2024-07-03", solved: false, problemCount: 0, difficulty: null },
  { date: "2024-07-04", solved: true, problemCount: 3, difficulty: "hard" },
  { date: "2024-07-05", solved: true, problemCount: 1, difficulty: "medium" },
  { date: "2024-07-06", solved: true, problemCount: 2, difficulty: "medium" },
  { date: "2024-07-07", solved: true, problemCount: 1, difficulty: "easy" },
  { date: "2024-07-08", solved: true, problemCount: 4, difficulty: "hard" },
  { date: "2024-07-09", solved: true, problemCount: 2, difficulty: "medium" },
  { date: "2024-07-10", solved: true, problemCount: 1, difficulty: "easy" },
  { date: "2024-07-11", solved: false, problemCount: 0, difficulty: null },
  { date: "2024-07-12", solved: true, problemCount: 2, difficulty: "medium" },
  { date: "2024-07-13", solved: true, problemCount: 1, difficulty: "medium" },
  { date: "2024-07-14", solved: true, problemCount: 3, difficulty: "hard" },
  { date: "2024-07-15", solved: true, problemCount: 2, difficulty: "medium" },
  { date: "2024-07-16", solved: true, problemCount: 1, difficulty: "easy" },
  { date: "2024-07-17", solved: true, problemCount: 2, difficulty: "medium" },
  { date: "2024-07-18", solved: true, problemCount: 1, difficulty: "medium" },
  { date: "2024-07-19", solved: true, problemCount: 2, difficulty: "medium" },
  { date: "2024-07-20", solved: true, problemCount: 1, difficulty: "easy" }
];

export const predefinedTopics = [
  "Arrays", "Strings", "Linked Lists", "Trees", "Graphs", 
  "Dynamic Programming", "Greedy", "Binary Search", "Sorting", 
  "Hash Tables", "Stacks & Queues", "Heap", "Recursion", 
  "Backtracking", "Bit Manipulation", "Math", "Two Pointers",
  "Sliding Window", "Divide and Conquer", "Union Find"
];

export const programmingLanguages = [
  "JavaScript", "Python", "Java", "C++", "TypeScript", "Go", 
  "Rust", "C#", "Swift", "Kotlin", "Ruby", "PHP", "Scala", 
  "Dart", "C", "R", "MATLAB", "Haskell", "Elixir", "Clojure"
];

export const codingPlatforms = [
  { value: "leetcode", label: "LeetCode", icon: "💻", color: "#FFA116" },
  { value: "gfg", label: "GeeksforGeeks", icon: "🌟", color: "#0F9D58" },
  { value: "codechef", label: "CodeChef", icon: "👨‍🍳", color: "#5B4638" },
  { value: "codeforces", label: "Codeforces", icon: "🏆", color: "#1F8ACB" },
  { value: "hackerrank", label: "HackerRank", icon: "🎯", color: "#2EC866" },
  { value: "atcoder", label: "AtCoder", icon: "⚡", color: "#3FAF3C" },
  { value: "topcoder", label: "TopCoder", icon: "🔝", color: "#29A8DF" },
  { value: "spoj", label: "SPOJ", icon: "📊", color: "#315B96" },
  { value: "hackerearth", label: "HackerEarth", icon: "🌍", color: "#323754" },
  { value: "general", label: "General Practice", icon: "📚", color: "#6366F1" }
];

export const difficultyLevels = ["Easy", "Medium", "Hard"];

// Streak color helpers
export const getStreakColor = (dayData) => {
  if (!dayData.solved) return "bg-slate-700/50";
  
  const count = dayData.problemCount || 1;
  const difficulty = dayData.difficulty;
  
  // Base colors for problem count
  if (count >= 4) return "bg-purple-500"; // Exceptional day - Purple
  if (count === 3) return "bg-yellow-500"; // Great day - Gold
  if (count === 2) return "bg-emerald-500"; // Good day - Emerald
  if (count === 1) {
    // Single problem - color by difficulty
    if (difficulty === "hard") return "bg-red-500";
    if (difficulty === "medium") return "bg-orange-500";
    return "bg-green-500"; // Easy
  }
  
  return "bg-emerald-500"; // Default
};

export const getStreakIntensity = (dayData) => {
  if (!dayData.solved) return 0;
  
  const count = dayData.problemCount || 1;
  if (count >= 4) return 100;
  if (count === 3) return 80;
  if (count === 2) return 60;
  return 40;
};