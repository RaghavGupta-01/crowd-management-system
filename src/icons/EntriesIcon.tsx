import type { SVGProps } from 'react';

export function EntriesIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      aria-hidden="true"
      {...props}
    >
      <rect x="3.5" y="3.5" width="17" height="17" rx="2.5" />
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M8.5 8.5h3.5m-3.5 0V12m0-3.5 7 7m0 0H12m3.5 0V12"
      />
    </svg>
  );
}
