import type { LucideIcon } from 'lucide-react';

export type LessonTrack = 'fundamentals' | 'oop';

export type CodeExample = {
  language: 'JavaScript' | 'C++';
  code: string;
  output: string;
};

export type QuizOption = {
  text: string;
  isCorrect: boolean;
};

export type LessonDetails = {
  whyItMatters: string;
  howItWorks: string[];
  keyIdeas: string[];
  commonMistakes: string[];
  guidedPractice: {
    title: string;
    steps: string[];
  };
  checkpoint: string;
};

export type Lesson = {
  id: string;
  title: string;
  track: LessonTrack;
  level: number;
  time: string;
  color: string;
  icon: LucideIcon;
  summary: string;
  eli10: string;
  analogy: string;
  details: LessonDetails;
  codeExamples: CodeExample[];
  quiz: {
    question: string;
    options: QuizOption[];
    hint: string;
  };
  challenge: {
    title: string;
    prompt: string;
    starter: string;
    simulatedOutput: string;
  };
  visual?: 'program' | 'variables' | 'types' | 'conditions' | 'loops' | 'functions' | 'arrays' | 'objects' | 'classes' | 'encapsulation' | 'inheritance' | 'polymorphism' | 'abstraction';
};

export type PageId =
  | 'dashboard'
  | 'fundamentals'
  | 'oop'
  | 'examples'
  | 'playground'
  | 'quiz'
  | 'progress';
