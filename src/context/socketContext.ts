import { createContext } from 'react';
import type { AlertItem } from '../types/socket';

export interface LiveOccupancyPoint {
  time: number;
  count: number;
  male?: number;
  female?: number;
}

export interface SocketContextValue {
  alerts: AlertItem[];
  unreadCount: number;
  isConnected: boolean;
  getLiveOccupancy: (siteId?: string) => number | undefined;
  getLiveOccupancyPoint: (siteId?: string) => LiveOccupancyPoint | undefined;
  markAllRead: () => void;
  clearAlerts: () => void;
}

export const SocketContext = createContext<SocketContextValue | null>(null);
