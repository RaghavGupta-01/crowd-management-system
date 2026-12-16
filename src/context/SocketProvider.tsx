import { useEffect, useMemo, useState, type ReactNode } from 'react';
import { io } from 'socket.io-client';
import type { AlertPayload, LiveOccupancyPayload } from '../types/socket';
import { useAuth } from './authContext';
import { SocketContext, type SocketContextValue } from './socketContext';

export function SocketProvider({ children }: { children: ReactNode }) {
  const { token, isAuthenticated } = useAuth();
  const [socketConnected, setSocketConnected] = useState(false);

  useEffect(() => {
    if (!isAuthenticated || !token) return;

    const socket = io(import.meta.env.VITE_API_URL, {
      transports: ['websocket'],
      auth: { token },
    });

    socket.on('connect', () => {
      setSocketConnected(true);
    });

    socket.on('disconnect', () => {
      setSocketConnected(false);
    });

    socket.on('alert', (data: AlertPayload) => {
      console.log('ALERT EVENT:', data);
    });

    socket.on('live_occupancy', (data: LiveOccupancyPayload) => {
      console.log('LIVE OCCUPANCY EVENT:', data);
    });

    return () => {
      socket.disconnect();
      setSocketConnected(false);
    };
  }, [isAuthenticated, token]);

  const isConnected = Boolean(isAuthenticated && token && socketConnected);

  const value = useMemo<SocketContextValue>(
    () => ({ isConnected }),
    [isConnected],
  );

  return (
    <SocketContext.Provider value={value}>{children}</SocketContext.Provider>
  );
}
