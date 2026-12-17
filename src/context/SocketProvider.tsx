import { useQueryClient } from '@tanstack/react-query';
import {
  useCallback,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import { io } from 'socket.io-client';
import type {
  AlertItem,
  AlertPayload,
  LiveOccupancyPayload,
} from '../types/socket';
import { useAuth } from './authContext';
import {
  SocketContext,
  type LiveOccupancyPoint,
  type SocketContextValue,
} from './socketContext';

const MAX_ALERTS = 50;
const ALERT_INVALIDATE_DELAY_MS = 5_000;

function normalizeAlert(payload: AlertPayload): AlertItem {
  return {
    id: payload.eventId,
    siteId: payload.siteId,
    siteName: payload.siteName,
    zoneName: payload.zoneName,
    personName: payload.personName,
    action: payload.direction,
    severity: payload.severity.toLowerCase(),
    timestamp: payload.ts,
  };
}

export function SocketProvider({ children }: { children: ReactNode }) {
  const queryClient = useQueryClient();
  const { token, isAuthenticated } = useAuth();
  const [alerts, setAlerts] = useState<AlertItem[]>([]);
  const [unreadCount, setUnreadCount] = useState(0);
  const [socketConnected, setSocketConnected] = useState(false);
  const [occupancyBySite, setOccupancyBySite] = useState<
    Record<string, LiveOccupancyPoint>
  >({});

  useEffect(() => {
    if (!isAuthenticated || !token) return;

    const socket = io(import.meta.env.VITE_API_URL, {
      transports: ['websocket'],
      auth: { token },
    });

    const invalidateTimers = new Map<string, number>();

    socket.on('connect', () => {
      setSocketConnected(true);
    });

    socket.on('disconnect', () => {
      setSocketConnected(false);
    });

    socket.on('alert', (data: AlertPayload) => {
      const nextAlert = normalizeAlert(data);
      setAlerts((prev) => [nextAlert, ...prev].slice(0, MAX_ALERTS));
      setUnreadCount((prev) => prev + 1);

      if (data.siteId && !invalidateTimers.has(data.siteId)) {
        const timerId = window.setTimeout(() => {
          invalidateTimers.delete(data.siteId);
          void queryClient.invalidateQueries({
            predicate: (query) =>
              query.queryKey[0] === 'footfall' &&
              query.queryKey[1] === data.siteId &&
              query.queryKey[3] === 'today',
          });
          void queryClient.invalidateQueries({
            queryKey: ['entries', data.siteId],
          });
        }, ALERT_INVALIDATE_DELAY_MS);
        invalidateTimers.set(data.siteId, timerId);
      }
    });

    socket.on('live_occupancy', (data: LiveOccupancyPayload) => {
      if (typeof data.siteOccupancy !== 'number') return;
      setOccupancyBySite((prev) => ({
        ...prev,
        [data.siteId]: {
          time: data.ts ?? Date.now(),
          count: data.siteOccupancy,
          male: data.genderCount?.male,
          female: data.genderCount?.female,
        },
      }));
    });

    return () => {
      invalidateTimers.forEach((id) => window.clearTimeout(id));
      invalidateTimers.clear();
      socket.disconnect();
      setSocketConnected(false);
    };
  }, [isAuthenticated, queryClient, token]);

  const getLiveOccupancy = useCallback(
    (siteId?: string) => {
      if (!siteId) return undefined;
      return occupancyBySite[siteId]?.count;
    },
    [occupancyBySite],
  );

  const getLiveOccupancyPoint = useCallback(
    (siteId?: string) => {
      if (!siteId) return undefined;
      return occupancyBySite[siteId];
    },
    [occupancyBySite],
  );

  const markAllRead = useCallback(() => {
    setUnreadCount(0);
  }, []);

  const clearAlerts = useCallback(() => {
    setAlerts([]);
    setUnreadCount(0);
  }, []);

  const isConnected = Boolean(isAuthenticated && token && socketConnected);

  const value = useMemo<SocketContextValue>(
    () => ({
      alerts,
      unreadCount,
      isConnected,
      getLiveOccupancy,
      getLiveOccupancyPoint,
      markAllRead,
      clearAlerts,
    }),
    [
      alerts,
      unreadCount,
      isConnected,
      getLiveOccupancy,
      getLiveOccupancyPoint,
      markAllRead,
      clearAlerts,
    ],
  );

  return (
    <SocketContext.Provider value={value}>{children}</SocketContext.Provider>
  );
}
