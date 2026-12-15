import { createContext } from 'react';
import type { Site } from '../types/sites';

export interface SiteContextValue {
  sites: Site[];
  site: Site | undefined;
  isLoading: boolean;
  selectSite: (siteId: string) => void;
}

export const SiteContext = createContext<SiteContextValue | null>(null);
