// Quiz Validation Schemas

import { z } from 'zod';

/**
 * Answer validation schema
 */
export const answerSchema = z.object({
  answerText: z.string().min(1, 'Answer text is required').max(200, 'Answer text is too long'),
  isCorrect: z.boolean(),
  color: z.enum(['red', 'blue', 'yellow', 'green'], {
    required_error: 'Answer color is required',
  }),
  order: z.number().int().min(0),
});

/**
 * Question validation schema
 */
export const questionSchema = z.object({
  questionText: z.string().min(3, 'Question must be at least 3 characters').max(500, 'Question is too long'),
  questionType: z.enum(['multiple_choice', 'true_false'], {
    required_error: 'Question type is required',
  }),
  timeLimit: z
    .number()
    .int('Time limit must be an integer')
    .refine((val) => [10, 20, 30, 60, 90, 120].includes(val), {
      message: 'Time limit must be 10, 20, 30, 60, 90, or 120 seconds',
    }),
  points: z.number().int().min(100).max(2000).default(1000),
  imageUrl: z.string().url('Invalid image URL').optional().or(z.literal('')),
  order: z.number().int().min(0),
  answers: z
    .array(answerSchema)
    .min(2, 'Question must have at least 2 answers')
    .max(4, 'Question can have at most 4 answers')
    .refine(
      (answers) => answers.filter((a) => a.isCorrect).length === 1,
      'Question must have exactly one correct answer'
    )
    .refine(
      (answers) => {
        const colors = answers.map((a) => a.color);
        return new Set(colors).size === colors.length;
      },
      'Each answer must have a unique color'
    ),
});

/**
 * Create quiz validation schema
 */
export const createQuizSchema = z.object({
  title: z.string().min(3, 'Title must be at least 3 characters').max(100, 'Title is too long'),
  description: z.string().max(500, 'Description is too long').optional().or(z.literal('')),
  coverImage: z.string().url('Invalid image URL').optional().or(z.literal('')),
  isPublic: z.boolean().default(false),
  questions: z
    .array(questionSchema)
    .min(1, 'Quiz must have at least 1 question')
    .max(50, 'Quiz can have at most 50 questions'),
});

export type CreateQuizInput = z.infer<typeof createQuizSchema>;
export type QuestionInput = z.infer<typeof questionSchema>;
export type AnswerInput = z.infer<typeof answerSchema>;

/**
 * Update quiz validation schema (partial)
 */
export const updateQuizSchema = createQuizSchema.partial();

export type UpdateQuizInput = z.infer<typeof updateQuizSchema>;
