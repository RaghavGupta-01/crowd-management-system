import { useState } from 'react';
import type { AlertItem } from '../../types/socket';
import { AlertCard } from './AlertCard';

export interface AlertsPanelProps {
  isOpen: boolean;
  alerts: AlertItem[];
  timezone?: string;
  onClose: () => void;
}

export function AlertsPanel({
  isOpen,
  alerts,
  timezone = 'UTC',
  onClose,
}: AlertsPanelProps) {
  const [selectedId, setSelectedId] = useState<string | null>(null);

  if (!isOpen) return null;

  return (
    <>
      <div
        aria-hidden="true"
        onClick={onClose}
        className="fixed inset-0 z-40 bg-[rgba(0,0,0,0.4)]"
      />

      <aside
        aria-label="Alerts panel"
        className="fixed inset-y-0 right-0 z-50 flex w-[320px] flex-col gap-[12px] rounded-tl-[16px] bg-white px-[12px] py-[20px] shadow-2xl"
      >
        <div className="flex items-center justify-between border-b border-slate-200 pb-3">
          <h2 className="font-['IBM_Plex_Sans'] text-[18px] font-semibold leading-[28px] tracking-[0em] text-slate-900">
            Alerts
          </h2>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close alerts panel"
            className="flex h-[20px] w-[20px] cursor-pointer items-center justify-center rounded text-slate-600 transition hover:bg-slate-100 hover:text-slate-900"
          >
            ✕
          </button>
        </div>

        <div className="flex-1 space-y-2.5 overflow-y-auto">
          {alerts.length === 0 ? (
            <p className="py-12 text-center text-sm text-slate-400">
              No alerts yet.
            </p>
          ) : (
            alerts.map((alert) => (
              <AlertCard
                key={alert.id}
                alert={alert}
                timezone={timezone}
                isActive={alert.id === selectedId}
                onClick={() =>
                  setSelectedId((prev) => (prev === alert.id ? null : alert.id))
                }
              />
            ))
          )}
        </div>
      </aside>
    </>
  );
}
