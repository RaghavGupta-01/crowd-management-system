import type { ComponentType, ReactElement, SVGProps } from 'react';
import { EntriesIcon, HomeIcon } from '../icons';
import { CrowdEntriesPage } from '../pages/CrowdEntries/CrowdEntriesPage';
import { OverviewPage } from '../pages/Overview/OverviewPage';

export interface AppPageConfig {
  path: string;
  label: string;
  icon: ComponentType<SVGProps<SVGSVGElement>>;
  element: ReactElement;
}

export const pages: AppPageConfig[] = [
  {
    path: '/overview',
    label: 'Overview',
    icon: HomeIcon,
    element: <OverviewPage />,
  },
  {
    path: '/crowd-entries',
    label: 'Crowd Entries',
    icon: EntriesIcon,
    element: <CrowdEntriesPage />,
  },
];
