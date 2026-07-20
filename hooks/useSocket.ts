// Socket.io Client Hook

'use client';

import { useEffect, useState } from 'react';
import { io, Socket } from 'socket.io-client';
import {
  ClientToServerEvents,
  ServerToClientEvents,
} from '@/types/socket';

type SocketType = Socket<ServerToClientEvents, ClientToServerEvents>;

let socket: SocketType | null = null;

export function useSocket() {
  const [isConnected, setIsConnected] = useState(false);
  const [transport, setTransport] = useState('N/A');

  useEffect(() => {
    if (!socket) {
      const socketUrl = process.env.NEXT_PUBLIC_SOCKET_URL || '';
      socket = io(socketUrl, {
        path: '/api/socket',
        transports: ['websocket', 'polling'],
      });

      socket.on('connect', () => {
        setIsConnected(true);
        setTransport(socket?.io.engine.transport.name || 'N/A');
      });

      socket.on('disconnect', () => {
        setIsConnected(false);
      });

      socket.io.engine.on('upgrade', () => {
        setTransport(socket?.io.engine.transport.name || 'N/A');
      });
    }

    return () => {
      if (socket) {
        socket.off('connect');
        socket.off('disconnect');
        socket.io.engine.off('upgrade');
      }
    };
  }, []);

  return {
    socket,
    isConnected,
    transport,
  };
}

export function getSocket(): SocketType | null {
  return socket;
}
