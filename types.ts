export enum CEFRLevel {
  A1 = 'A1',
  A2 = 'A2',
  B1 = 'B1',
  B2 = 'B2',
  C1 = 'C1',
  C2 = 'C2'
}

export interface Topic {
  id: string;
  title: string;
  description: string;
  completed: boolean;
  locked: boolean;
}

export interface LevelData {
  level: CEFRLevel;
  title: string;
  description: string;
  topics: Topic[];
  color: string;
}

export interface QuizOption {
  id: string;
  text: string;
}

export interface QuizQuestion {
  question: string;
  options: QuizOption[];
  correctOptionId: string;
  explanation: string;
}

export interface LessonContent {
  title: string;
  introduction: string; // Markdown
  vocabulary: { french: string; english: string; example: string }[];
  grammarExplanation: string; // Markdown
  culturalNote?: string;
  quiz: QuizQuestion[];
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  audioUrl?: string;
  timestamp: number;
}
