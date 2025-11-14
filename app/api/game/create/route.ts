// Create Game Session API Route

import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { GameSession, Quiz } from '@/lib/db/models';
import { generateUniqueGamePin } from '@/lib/utils/gamePin';
import { createGameSchema } from '@/lib/validations/game';

export async function POST(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions);

    if (!session?.user?.id) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const body = await request.json();
    const validatedData = createGameSchema.parse(body);

    // Verify quiz exists and belongs to user
    const quiz = await Quiz.findOne({
      where: {
        id: validatedData.quizId,
        userId: session.user.id,
      },
    });

    if (!quiz) {
      return NextResponse.json(
        { error: 'Quiz not found or unauthorized' },
        { status: 404 }
      );
    }

    // Generate unique game PIN
    const gamePin = await generateUniqueGamePin();

    // Create game session
    const gameSession = await GameSession.create({
      quizId: validatedData.quizId,
      userId: session.user.id,
      gamePin,
      status: 'lobby',
      currentQuestionIndex: 0,
    });

    return NextResponse.json(
      {
        gameSession: {
          id: gameSession.id,
          gamePin: gameSession.gamePin,
          status: gameSession.status,
          quizId: gameSession.quizId,
        },
      },
      { status: 201 }
    );
  } catch (error) {
    console.error('Error creating game session:', error);
    return NextResponse.json(
      { error: 'Failed to create game session' },
      { status: 500 }
    );
  }
}
