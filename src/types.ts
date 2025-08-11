export interface Question {
  id: number;
  question: string;
  options: string[];
  correctAnswer: number;
  category: string;
  difficulty: 'easy' | 'medium' | 'hard';
}

export interface QuizCategory {
  id: string;
  name: string;
  description: string;
  questionCount: number;
}

export interface QuizState {
  currentQuestionIndex: number;
  score: number;
  selectedAnswers: number[];
  timeRemaining: number;
  isQuizComplete: boolean;
  category: string | null;
}

export interface QuizResult {
  totalQuestions: number;
  correctAnswers: number;
  score: number;
  timeTaken: number;
  category: string;
} 