export const mockExperiences = [
  {
    id: 1,
    name: "Anonymous",
    company: "Google",
    role: "Software Engineer",
    year: 2024,
    type: "Interview",
    difficulty: "Hard",
    rounds: [
      {
        name: "Technical Round 1",
        description: "DSA questions focusing on arrays and strings",
        questions: ["Two Sum", "Valid Parentheses", "Longest Substring Without Repeating Characters"],
        tips: "Focus on time complexity and edge cases"
      },
      {
        name: "Technical Round 2",
        description: "System design and coding",
        questions: ["Design a URL shortener", "Implement LRU Cache"],
        tips: "Think out loud and consider scalability"
      },
      {
        name: "HR Round",
        description: "Behavioral questions and team fit",
        questions: ["Tell me about a challenging project", "Why Google?"],
        tips: "Use STAR method and be authentic"
      }
    ],
    overallTips: "Practice coding on a whiteboard, review system design concepts, and prepare behavioral stories.",
    tags: ["DSA", "System Design", "HR Questions"],
    likes: 45,
    date: "2024-01-15"
  },
  {
    id: 2,
    name: "Sarah K.",
    company: "Microsoft",
    role: "Software Engineer",
    year: 2024,
    type: "OA",
    difficulty: "Medium",
    rounds: [
      {
        name: "Online Assessment",
        description: "2 coding questions in 90 minutes",
        questions: ["Maximum Subarray", "Valid Anagram"],
        tips: "Read all questions first, start with the easier one"
      }
    ],
    overallTips: "The OA was straightforward but time management is crucial. Practice similar problems on LeetCode.",
    tags: ["DSA", "Arrays", "Strings"],
    likes: 32,
    date: "2024-01-10"
  },
  {
    id: 3,
    name: "Anonymous",
    company: "Amazon",
    role: "SDE Intern",
    year: 2024,
    type: "Interview",
    difficulty: "Medium",
    rounds: [
      {
        name: "Technical Round 1",
        description: "Coding and problem solving",
        questions: ["Reverse a linked list", "Find missing number in array"],
        tips: "Amazon focuses on clean code and test cases"
      },
      {
        name: "Technical Round 2",
        description: "System design and behavioral",
        questions: ["Design a parking lot system", "Tell me about a time you failed"],
        tips: "Follow Amazon leadership principles"
      }
    ],
    overallTips: "Amazon values customer obsession and operational excellence. Always think about the customer impact.",
    tags: ["DSA", "System Design", "Leadership Principles"],
    likes: 28,
    date: "2024-01-05"
  },
  {
    id: 4,
    name: "Mike R.",
    company: "Meta",
    role: "Software Engineer",
    year: 2024,
    type: "Interview",
    difficulty: "Hard",
    rounds: [
      {
        name: "Technical Round 1",
        description: "Graph algorithms and optimization",
        questions: ["Number of Islands", "Course Schedule"],
        tips: "Meta loves graph problems and optimization"
      },
      {
        name: "Technical Round 2",
        description: "System design and scalability",
        questions: ["Design Facebook News Feed", "Optimize database queries"],
        tips: "Focus on scale and user experience"
      }
    ],
    overallTips: "Meta interviews are intense but fair. Practice graph algorithms extensively.",
    tags: ["DSA", "Graphs", "System Design", "Optimization"],
    likes: 56,
    date: "2024-01-20"
  },
  {
    id: 5,
    name: "Anonymous",
    company: "Apple",
    role: "iOS Developer",
    year: 2024,
    type: "Interview",
    difficulty: "Hard",
    rounds: [
      {
        name: "Technical Round 1",
        description: "iOS development and algorithms",
        questions: ["Implement a custom table view", "Binary Tree Level Order Traversal"],
        tips: "Know iOS fundamentals and Swift well"
      },
      {
        name: "Technical Round 2",
        description: "System design and architecture",
        questions: ["Design a photo sharing app", "Memory management in iOS"],
        tips: "Focus on user experience and performance"
      }
    ],
    overallTips: "Apple values attention to detail and user experience. Know iOS development inside out.",
    tags: ["iOS", "Swift", "System Design", "DSA"],
    likes: 38,
    date: "2024-01-12"
  }
];

export const companies = [
  "Google", "Microsoft", "Amazon", "Meta", "Apple", "Netflix", "Uber", "Airbnb", "Twitter", "LinkedIn"
];

export const roles = [
  "Software Engineer", "SDE Intern", "iOS Developer", "Android Developer", "Frontend Developer", "Backend Developer", "Full Stack Developer", "Data Scientist", "ML Engineer"
];

export const years = [2024, 2023, 2022, 2021];

export const difficulties = ["Easy", "Medium", "Hard"];

export const tags = ["DSA", "System Design", "HR Questions", "Arrays", "Strings", "Graphs", "Trees", "Dynamic Programming", "iOS", "Android", "Web Development", "Database", "Networking", "Leadership Principles"];
