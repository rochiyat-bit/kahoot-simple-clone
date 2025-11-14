// Join Game API Route

import { NextRequest, NextResponse } from 'next/server';
import { GameSession, Participant } from '@/lib/db/models';
import { joinGameSchema } from '@/lib/validations/participant';
import { emitToGame } from '@/lib/socket/server';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const validatedData = joinGameSchema.parse(body);

    // Find game session
    const gameSession = await GameSession.findOne({
      where: {
        gamePin: validatedData.gamePin,
        status: 'lobby',
      },
    });

    if (!gameSession) {
      return NextResponse.json(
        { error: 'Game not found or already started' },
        { status: 404 }
      );
    }

    // Check if nickname is already taken in this game
    const existingParticipant = await Participant.findOne({
      where: {
        gameSessionId: gameSession.id,
        nickname: validatedData.nickname,
      },
    });

    if (existingParticipant) {
      return NextResponse.json(
        { error: 'Nickname already taken' },
        { status: 400 }
      );
    }

    // Create participant
    const participant = await Participant.create({
      gameSessionId: gameSession.id,
      nickname: validatedData.nickname,
      avatar: validatedData.avatar,
      totalScore: 0,
      isActive: true,
    });

    // Emit participant joined event via socket
    emitToGame(validatedData.gamePin, 'participant-joined', { participant });

    return NextResponse.json(
      {
        participant: {
          id: participant.id,
          nickname: participant.nickname,
          avatar: participant.avatar,
          gamePin: validatedData.gamePin,
        },
      },
      { status: 201 }
    );
  } catch (error) {
    console.error('Error joining game:', error);
    return NextResponse.json(
      { error: 'Failed to join game' },
      { status: 500 }
    );
  }
}
