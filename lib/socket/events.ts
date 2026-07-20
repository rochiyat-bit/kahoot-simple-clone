// Socket.io Event Handlers

import { Server as SocketIOServer, Socket } from 'socket.io';
import {
  ClientToServerEvents,
  ServerToClientEvents,
  InterServerEvents,
  SocketData,
} from '@/types/socket';

type SocketServer = SocketIOServer<
  ClientToServerEvents,
  ServerToClientEvents,
  InterServerEvents,
  SocketData
>;

type SocketType = Socket<
  ClientToServerEvents,
  ServerToClientEvents,
  InterServerEvents,
  SocketData
>;

/**
 * Setup Socket.io event handlers
 */
export function setupSocketHandlers(io: SocketServer) {
  io.on('connection', (socket: SocketType) => {
    console.log(`✅ Client connected: ${socket.id}`);

    // Handle participant joining game
    socket.on('join-game', async ({ gamePin, participantId }) => {
      try {
        // Join game room
        await socket.join(`game:${gamePin}`);

        // Store game data in socket
        socket.data.gamePin = gamePin;
        socket.data.participantId = participantId;
        socket.data.isHost = false;

        console.log(`👤 Participant ${participantId} joined game ${gamePin}`);
      } catch (error) {
        console.error('Error joining game:', error);
        socket.emit('error', { message: 'Failed to join game' });
      }
    });

    // Handle host starting game
    socket.on('host-start-game', async ({ gamePin }) => {
      try {
        // Mark socket as host
        socket.data.gamePin = gamePin;
        socket.data.isHost = true;

        // Join host room
        await socket.join(`host:${gamePin}`);

        console.log(`🎮 Host started game ${gamePin}`);
      } catch (error) {
        console.error('Error starting game:', error);
        socket.emit('error', { message: 'Failed to start game' });
      }
    });

    // Handle host moving to next question
    socket.on('host-next-question', async ({ gamePin }) => {
      try {
        if (!socket.data.isHost) {
          socket.emit('error', { message: 'Only host can move to next question' });
          return;
        }

        console.log(`➡️ Host moving to next question in game ${gamePin}`);
      } catch (error) {
        console.error('Error moving to next question:', error);
        socket.emit('error', { message: 'Failed to move to next question' });
      }
    });

    // Handle host ending game
    socket.on('host-end-game', async ({ gamePin }) => {
      try {
        if (!socket.data.isHost) {
          socket.emit('error', { message: 'Only host can end game' });
          return;
        }

        console.log(`🏁 Host ended game ${gamePin}`);
      } catch (error) {
        console.error('Error ending game:', error);
        socket.emit('error', { message: 'Failed to end game' });
      }
    });

    // Handle disconnect
    socket.on('disconnect', () => {
      console.log(`❌ Client disconnected: ${socket.id}`);

      if (socket.data.gamePin && socket.data.participantId) {
        // Notify others that participant left
        io.to(`game:${socket.data.gamePin}`).emit('participant-left', {
          participantId: socket.data.participantId,
        });
      }
    });
  });

  return io;
}
