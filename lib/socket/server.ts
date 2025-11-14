// Socket.io Server Configuration

import { Server as HTTPServer } from 'http';
import { Server as SocketIOServer } from 'socket.io';
import {
  ClientToServerEvents,
  ServerToClientEvents,
  InterServerEvents,
  SocketData,
} from '@/types/socket';

let io: SocketIOServer<
  ClientToServerEvents,
  ServerToClientEvents,
  InterServerEvents,
  SocketData
> | null = null;

/**
 * Initialize Socket.io server
 */
export function initSocket(httpServer: HTTPServer): SocketIOServer {
  if (io) {
    return io;
  }

  io = new SocketIOServer<
    ClientToServerEvents,
    ServerToClientEvents,
    InterServerEvents,
    SocketData
  >(httpServer, {
    cors: {
      origin: process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000',
      methods: ['GET', 'POST'],
      credentials: true,
    },
    path: '/api/socket',
  });

  console.log('✅ Socket.io server initialized');

  return io;
}

/**
 * Get Socket.io server instance
 */
export function getIO(): SocketIOServer | null {
  return io;
}

/**
 * Emit event to all participants in a game room
 */
export function emitToGame<K extends keyof ServerToClientEvents>(
  gamePin: string,
  event: K,
  data: Parameters<ServerToClientEvents[K]>[0]
) {
  if (!io) {
    console.error('Socket.io not initialized');
    return;
  }

  io.to(`game:${gamePin}`).emit(event, data);
}

/**
 * Emit event to host of a game
 */
export function emitToHost<K extends keyof ServerToClientEvents>(
  gamePin: string,
  event: K,
  data: Parameters<ServerToClientEvents[K]>[0]
) {
  if (!io) {
    console.error('Socket.io not initialized');
    return;
  }

  io.to(`host:${gamePin}`).emit(event, data);
}

/**
 * Emit event to specific participant
 */
export function emitToParticipant<K extends keyof ServerToClientEvents>(
  socketId: string,
  event: K,
  data: Parameters<ServerToClientEvents[K]>[0]
) {
  if (!io) {
    console.error('Socket.io not initialized');
    return;
  }

  io.to(socketId).emit(event, data);
}
