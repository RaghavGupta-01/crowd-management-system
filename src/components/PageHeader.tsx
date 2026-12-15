import { CalendarIcon } from '../icons';

export interface PageHeaderProps {
  title: string;
  dateLabel?: string;
}

export function PageHeader({ title, dateLabel = 'Today' }: PageHeaderProps) {
  return (
    <div className="flex h-[44px] w-full  items-center justify-between py-[2px]">
      <h1 className="text-center font-['IBM_Plex_Sans'] text-[20px] font-medium leading-[20px] tracking-[0.02em] text-[rgba(30,30,31,1)]">
        {title}
      </h1>

      <div className="flex h-[40px] min-h-[40px] w-[200px] items-center gap-[4px] rounded-[6px] border border-slate-300 bg-white px-3">
        <CalendarIcon className="h-4 w-4 shrink-0 text-[rgba(30,30,31,1)]" />
        <span className="font-['IBM_Plex_Sans'] text-[14px] font-normal leading-[20px] tracking-[0em] text-[rgba(30,30,31,1)]">
          {dateLabel}
        </span>
      </div>
    </div>
  );
}
