// Quiz Management API Routes

import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { Quiz, Question, Answer } from '@/lib/db/models';
import { createQuizSchema } from '@/lib/validations/quiz';

// GET all quizzes for authenticated user
export async function GET(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions);

    if (!session?.user?.id) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const quizzes = await Quiz.findAll({
      where: { userId: session.user.id },
      include: [
        {
          model: Question,
          as: 'questions',
          include: [{ model: Answer, as: 'answers' }],
        },
      ],
      order: [['createdAt', 'DESC']],
    });

    return NextResponse.json({ quizzes });
  } catch (error) {
    console.error('Error fetching quizzes:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}

// POST create new quiz
export async function POST(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions);

    if (!session?.user?.id) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const body = await request.json();
    const validatedData = createQuizSchema.parse(body);

    // Create quiz
    const quiz = await Quiz.create({
      userId: session.user.id,
      title: validatedData.title,
      description: validatedData.description || '',
      coverImage: validatedData.coverImage || '',
      isPublic: validatedData.isPublic,
    });

    // Create questions and answers
    for (const questionData of validatedData.questions) {
      const question = await Question.create({
        quizId: quiz.id,
        questionText: questionData.questionText,
        questionType: questionData.questionType,
        timeLimit: questionData.timeLimit,
        points: questionData.points,
        imageUrl: questionData.imageUrl || '',
        order: questionData.order,
      });

      // Create answers
      const answerPromises = questionData.answers.map((answerData) =>
        Answer.create({
          questionId: question.id,
          answerText: answerData.answerText,
          isCorrect: answerData.isCorrect,
          color: answerData.color,
          order: answerData.order,
        })
      );

      await Promise.all(answerPromises);
    }

    // Fetch complete quiz with questions and answers
    const createdQuiz = await Quiz.findByPk(quiz.id, {
      include: [
        {
          model: Question,
          as: 'questions',
          include: [{ model: Answer, as: 'answers' }],
        },
      ],
    });

    return NextResponse.json({ quiz: createdQuiz }, { status: 201 });
  } catch (error) {
    console.error('Error creating quiz:', error);
    return NextResponse.json({ error: 'Failed to create quiz' }, { status: 500 });
  }
}
