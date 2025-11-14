// Quiz Type Definitions

export type QuestionType = 'multiple_choice' | 'true_false';

export interface Answer {
  id: string;
  questionId: string;
  answerText: string;
  isCorrect: boolean;
  color: 'red' | 'blue' | 'yellow' | 'green';
  order: number;
  createdAt?: Date;
  updatedAt?: Date;
}

export interface Question {
  id: string;
  quizId: string;
  questionText: string;
  questionType: QuestionType;
  timeLimit: number; // in seconds
  points: number;
  imageUrl?: string;
  order: number;
  answers?: Answer[];
  createdAt?: Date;
  updatedAt?: Date;
}

export interface Quiz {
  id: string;
  userId: string;
  title: string;
  description?: string;
  coverImage?: string;
  isPublic: boolean;
  questions?: Question[];
  createdAt?: Date;
  updatedAt?: Date;
}

export interface CreateQuizInput {
  title: string;
  description?: string;
  coverImage?: string;
  isPublic: boolean;
  questions: CreateQuestionInput[];
}

export interface CreateQuestionInput {
  questionText: string;
  questionType: QuestionType;
  timeLimit: number;
  points: number;
  imageUrl?: string;
  order: number;
  answers: CreateAnswerInput[];
}

export interface CreateAnswerInput {
  answerText: string;
  isCorrect: boolean;
  color: 'red' | 'blue' | 'yellow' | 'green';
  order: number;
}
