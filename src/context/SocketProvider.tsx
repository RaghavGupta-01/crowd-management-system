import {
  useCallback,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import { io } from 'socket.io-client';
import type { LiveOccupancyPayload } from '../types/socket';
import { useAuth } from './authContext';
import { SocketContext, type SocketContextValue } from './socketContext';

export function SocketProvider({ children }: { children: ReactNode }) {
  const { token, isAuthenticated } = useAuth();
  const [socketConnected, setSocketConnected] = useState(false);
  const [occupancyBySite, setOccupancyBySite] = useState<
    Record<string, number>
  >({});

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

    socket.on('live_occupancy', (data: LiveOccupancyPayload) => {
      if (typeof data.siteOccupancy !== 'number') return;
      setOccupancyBySite((prev) => ({
        ...prev,
        [data.siteId]: data.siteOccupancy,
      }));
    });

    return () => {
      socket.disconnect();
      setSocketConnected(false);
    };
  }, [isAuthenticated, token]);

  const getLiveOccupancy = useCallback(
    (siteId?: string) => {
      if (!siteId) return undefined;
      return occupancyBySite[siteId];
    },
    [occupancyBySite],
  );

  const isConnected = Boolean(isAuthenticated && token && socketConnected);

  const value = useMemo<SocketContextValue>(
    () => ({ isConnected, getLiveOccupancy }),
    [isConnected, getLiveOccupancy],
  );

  return (
    <SocketContext.Provider value={value}>{children}</SocketContext.Provider>
  );
}
