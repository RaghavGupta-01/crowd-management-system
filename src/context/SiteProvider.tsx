import {
    useCallback,
    useMemo,
    useState,
    type ReactNode,
} from 'react';
import { useSites } from '../hooks/useSites';
import { SiteContext, type SiteContextValue } from './siteContext';

const STORAGE_KEY = 'selectedSiteId';

function getStoredSiteId(): string | null {
    try {
        return sessionStorage.getItem(STORAGE_KEY);
    } catch {
        return null;
    }
}

export function SiteProvider({ children }: { children: ReactNode }) {
    const { data: sites, isLoading } = useSites();
    const [selectedId, setSelectedId] = useState<string | null>(getStoredSiteId);

    const site = useMemo(
        () => sites?.find((s) => s.siteId === selectedId) ?? sites?.[0],
        [sites, selectedId],
    );

    const selectSite = useCallback((id: string) => {
        try {
            sessionStorage.setItem(STORAGE_KEY, id);
        } catch {
            // Ignore storage errors in restricted environments
        }
        setSelectedId(id);
    }, []);

    const value = useMemo<SiteContextValue | null>(() => {
        if (!sites?.length || !site) return null;
        return { sites, site, selectSite };
    }, [sites, site, selectSite]);

    if (isLoading) {
        return (
            <div className="flex min-h-screen items-center justify-center bg-slate-50 text-sm text-slate-600">
                Loading sites...
            </div>
        );
    }

    return (
        <SiteContext.Provider value={value}>
            {children}
        </SiteContext.Provider>
    );
}
