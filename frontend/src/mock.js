// Mock data for Coding Streak Calculator App

export const mockUser = {
  id: 1,
  name: "Alex Chen",
  currentStreak: 47,
  longestStreak: 89,
  totalProblems: 342,
  joinDate: "2024-01-15"
};

export const mockProblems = [
  {
    id: 1,
    title: "Two Sum",
    difficulty: "Easy",
    topic: "Arrays",
    type: "leetcode",
    date: "2024-07-20",
    timeSpent: 25,
    solved: true
  },
  {
    id: 2,
    title: "Binary Tree Traversal",
    difficulty: "Medium",
    topic: "Trees",
    type: "general",
    date: "2024-07-19",
    timeSpent: 45,
    solved: true
  },
  {
    id: 3,
    title: "Merge Intervals",
    difficulty: "Medium",
    topic: "Arrays",
    type: "leetcode",
    date: "2024-07-18",
    timeSpent: 35,
    solved: true
  },
  {
    id: 4,
    title: "Dynamic Programming Practice",
    difficulty: "Hard",
    topic: "Dynamic Programming",
    type: "general",
    date: "2024-07-17",
    timeSpent: 60,
    solved: false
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
    name: "Linked Lists",
    totalProblems: 18,
    solvedProblems: 16,
    masteryPercentage: 89,
    color: "#06B6D4"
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
  }
];

export const mockWeeklyProgress = [
  { day: "Mon", problems: 2, timeSpent: 60 },
  { day: "Tue", problems: 3, timeSpent: 90 },
  { day: "Wed", problems: 1, timeSpent: 45 },
  { day: "Thu", problems: 2, timeSpent: 75 },
  { day: "Fri", problems: 2, timeSpent: 80 },
  { day: "Sat", problems: 1, timeSpent: 30 },
  { day: "Sun", problems: 1, timeSpent: 40 }
];

export const mockMonthlyStreak = [
  { date: "2024-07-01", solved: true },
  { date: "2024-07-02", solved: true },
  { date: "2024-07-03", solved: false },
  { date: "2024-07-04", solved: true },
  { date: "2024-07-05", solved: true },
  { date: "2024-07-06", solved: true },
  { date: "2024-07-07", solved: true },
  { date: "2024-07-08", solved: true },
  { date: "2024-07-09", solved: true },
  { date: "2024-07-10", solved: true },
  { date: "2024-07-11", solved: false },
  { date: "2024-07-12", solved: true },
  { date: "2024-07-13", solved: true },
  { date: "2024-07-14", solved: true },
  { date: "2024-07-15", solved: true },
  { date: "2024-07-16", solved: true },
  { date: "2024-07-17", solved: true },
  { date: "2024-07-18", solved: true },
  { date: "2024-07-19", solved: true },
  { date: "2024-07-20", solved: true }
];

export const predefinedTopics = [
  "Arrays", "Strings", "Linked Lists", "Trees", "Graphs", 
  "Dynamic Programming", "Greedy", "Binary Search", "Sorting", 
  "Hash Tables", "Stacks & Queues", "Heap", "Recursion", 
  "Backtracking", "Bit Manipulation", "Math"
];

export const difficultyLevels = ["Easy", "Medium", "Hard"];
export const problemTypes = ["leetcode", "general"];