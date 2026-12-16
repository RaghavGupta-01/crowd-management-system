import { useState } from 'react';
import { AlertsPanel } from '../components/alerts/AlertsPanel';
import { useSite } from '../hooks/useSite';
import { useSocket } from '../hooks/useSocket';
import profile from './assets/user-profile.png';

export function Header() {
  const { sites, site, isLoading, selectSite } = useSite();
  const { alerts, unreadCount, markAllRead } = useSocket();
  const [language, setLanguage] = useState<'en' | 'ar'>('en');
  const [alertsOpen, setAlertsOpen] = useState(false);

  const handleOpenAlerts = () => {
    setAlertsOpen(true);
    if (unreadCount > 0) {
      markAllRead();
    }
  };

  return (
    <header className="flex h-[64px] w-full items-center justify-between border-b border-slate-200 bg-[rgba(255,255,255,1)] pl-[12px]">
      <div className="flex h-[36px] max-w-[639px] items-center gap-[24px]">
        <h1 className="text-center font-['IBM_Plex_Sans'] text-[18px] font-medium leading-[20px] tracking-[0.02em] whitespace-nowrap text-[rgba(30,30,31,1)]">
          Crowd Solutions
        </h1>

        <span
          aria-hidden="true"
          className="h-[22px] w-[1px] border-l border-[rgba(30,30,31,0.5)]"
        />

        {isLoading ? (
          <div
            aria-label="Loading venues"
            className="h-[36px] w-[290px] animate-pulse rounded-[8px] bg-slate-100"
          />
        ) : (
          <div className="relative flex h-[36px] items-center">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="currentColor"
              className="pointer-events-none absolute left-3 h-4 w-4 text-slate-800"
              aria-hidden="true"
            >
              <path
                fillRule="evenodd"
                d="m11.54 22.351.07.04.028.016a.76.76 0 0 0 .723 0l.028-.015.071-.041a16.975 16.975 0 0 0 1.144-.742 19.58 19.58 0 0 0 2.683-2.282c1.944-1.99 3.963-4.98 3.963-8.827a8.25 8.25 0 0 0-16.5 0c0 3.846 2.02 6.837 3.963 8.827a19.58 19.58 0 0 0 2.682 2.282 16.975 16.975 0 0 0 1.145.742ZM12 13.5a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z"
                clipRule="evenodd"
              />
            </svg>
            <select
              aria-label="Select venue"
              value={site?.siteId ?? ''}
              onChange={(e) => selectSite(e.target.value)}
              disabled={sites.length === 0}
              className="h-[36px] cursor-pointer appearance-none rounded-[8px] border border-slate-300 bg-white pr-8 pl-8 text-sm font-normal text-slate-800 transition hover:border-slate-400 focus:border-[rgba(0,148,144,1)] focus:outline-none disabled:cursor-not-allowed disabled:opacity-60"
            >
              {sites.map((s) => (
                <option key={s.siteId} value={s.siteId}>
                  {s.name}
                </option>
              ))}
            </select>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 20 20"
              fill="currentColor"
              className="pointer-events-none absolute right-2.5 h-4 w-4 text-slate-600"
              aria-hidden="true"
            >
              <path
                fillRule="evenodd"
                d="M5.22 8.22a.75.75 0 0 1 1.06 0L10 11.94l3.72-3.72a.75.75 0 1 1 1.06 1.06l-4.25 4.25a.75.75 0 0 1-1.06 0L5.22 9.28a.75.75 0 0 1 0-1.06Z"
                clipRule="evenodd"
              />
            </svg>
          </div>
        )}
      </div>

      <div className="flex h-[48px] w-[204px] items-center justify-end gap-[20px] px-[12px]">
        <div
          role="group"
          aria-label="Language selector"
          className="inline-flex h-[36px] items-center rounded-full border border-slate-200 bg-white p-1"
        >
          <button
            type="button"
            onClick={() => setLanguage('en')}
            className={`flex h-7 w-7 cursor-pointer items-center justify-center rounded-full font-['IBM_Plex_Sans'] text-[14px] font-light leading-[22px] tracking-[0.1px] transition ${
              language === 'en'
                ? 'bg-[#3ba39f] text-white'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            En
          </button>
          <button
            type="button"
            onClick={() => setLanguage('ar')}
            className={`flex h-7 w-7 cursor-pointer items-center justify-center rounded-full font-['IBM_Plex_Sans'] text-[14px] font-light leading-[22px] tracking-[0.1px] transition ${
              language === 'ar'
                ? 'bg-[#3ba39f] text-white'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            ع
          </button>
        </div>

        <button
          type="button"
          onClick={handleOpenAlerts}
          aria-label="Notifications"
          aria-expanded={alertsOpen}
          className="relative flex h-8 w-8 cursor-pointer items-center justify-center rounded-full text-slate-700 transition hover:bg-slate-100 hover:text-slate-900"
        >
          <svg width="28" height="28" viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M21.874 10.5058V11.3278C21.874 12.3144 22.1553 13.2788 22.6826 14.0996L23.9746 16.1111C25.1547 17.9484 24.2538 20.4457 22.2012 21.0267C16.8318 22.5466 11.1682 22.5466 5.79876 21.0267C3.74622 20.4457 2.84529 17.9484 4.02542 16.1111L5.31743 14.0996C5.84467 13.2788 6.12602 12.3144 6.12602 11.3278V10.5058C6.12602 5.99227 9.65132 2.33333 14 2.33333C18.3487 2.33333 21.874 5.99227 21.874 10.5058Z" stroke="#030303" />
            <path d="M8.75 22.1667C9.5142 24.2058 11.5762 25.6667 14 25.6667C16.4238 25.6667 18.4858 24.2058 19.25 22.1667" strokeLinecap="round" stroke="#030303" />
          </svg>

          {unreadCount > 0 && (
            <span
              aria-hidden="true"
              className="absolute top-1 right-1.5 h-2 w-2 rounded-full bg-rose-500"
            />
          )}
        </button>

        <AlertsPanel
          isOpen={alertsOpen}
          alerts={alerts}
          timezone={site?.timezone}
          onClose={() => setAlertsOpen(false)}
        />

        <button
          type="button"
          aria-label="User profile"
          className="flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center overflow-hidden rounded-full bg-slate-200 transition hover:opacity-90"
        >
          <img
            src={profile}
            alt="User profile"
            className="h-full w-full object-cover"
          />
        </button>
      </div>
    </header>
  );
}
