
export interface Lesson {
  id: number;
  title: string;
  duration: string;
  completed: boolean;
  type: 'video' | 'exercise';
}

export interface Course {
  id: number;
  title: string;
  icon: string;
  color: string;
  lessons: Lesson[];
}


export const coursesData: Course[] = [
  {
    id: 1,
    title: "Mathematics",
    icon: "📐",
    color: "bg-blue-500",
    lessons: [
      { id: 1, title: "Introduction to Algebra", duration: "15 min", completed: false, type: "video" },
      { id: 2, title: "Linear Equations", duration: "20 min", completed: false, type: "video" },
      { id: 3, title: "Practice: Solving Equations", duration: "10 min", completed: false, type: "exercise" },
      { id: 4, title: "Quadratic Functions", duration: "25 min", completed: false, type: "video" },
    ]
  },
  {
    id: 2,
    title: "Science",
    icon: "🔬",
    color: "bg-green-500",
    lessons: [
      { id: 5, title: "The Scientific Method", duration: "12 min", completed: false, type: "video" },
      { id: 6, title: "States of Matter", duration: "18 min", completed: false, type: "video" },
      { id: 7, title: "Practice: Chemistry Basics", duration: "15 min", completed: false, type: "exercise" },
    ]
  },
  {
    id: 3,
    title: "Computer Science",
    icon: "💻",
    color: "bg-purple-500",
    lessons: [
      { id: 8, title: "Introduction to Programming", duration: "20 min", completed: false, type: "video" },
      { id: 9, title: "Variables and Data Types", duration: "15 min", completed: false, type: "video" },
      { id: 10, title: "Practice: First Program", duration: "10 min", completed: false, type: "exercise" },
    ]
  },
  {
    id: 4,
    title: "History",
    icon: "📜",
    color: "bg-yellow-500",
    lessons: [
      { id: 11, title: "Ancient Civilizations", duration: "22 min", completed: false, type: "video" },
      { id: 12, title: "The Renaissance", duration: "18 min", completed: false, type: "video" },
    ]
  }
];