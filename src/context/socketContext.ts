import { createContext } from 'react';

export interface SocketContextValue {
  isConnected: boolean;
  getLiveOccupancy: (siteId?: string) => number | undefined;
}

export const SocketContext = createContext<SocketContextValue | null>(null);
