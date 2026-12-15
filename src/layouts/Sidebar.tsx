import { useState, type ComponentType, type SVGProps } from 'react';
import { NavLink } from 'react-router-dom';
import { useAuth } from '../context/authContext';
import { EntriesIcon, HomeIcon, MenuIcon, PowerIcon } from '../icons';
import kloudspotLogo from '../pages/Login/assets/kloudspot-logo.svg';
import sidebarBg from './assets/sidebar-bg.svg';

interface NavItem {
  label: string;
  to: string;
  icon: ComponentType<SVGProps<SVGSVGElement>>;
}

const NAV_ITEMS: NavItem[] = [
  { label: 'Overview', to: '/', icon: HomeIcon },
  { label: 'Crowd Entries', to: '/entries', icon: EntriesIcon },
];

export function Sidebar() {
  const { logout } = useAuth();
  const [collapsed, setCollapsed] = useState(false);

  return (
    <aside
      className={`relative flex shrink-0 flex-col gap-[12px] overflow-hidden bg-[rgba(0,0,0,1)] pb-[20px] text-white shadow-lg transition-all duration-200 ${
        collapsed ? 'w-[68px]' : 'w-[240px]'
      }`}
    >
      <img
        src={sidebarBg}
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-85"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/65 via-transparent to-black/35"
      />

      {/* Top div */}
      <div
        className={`relative z-10 flex h-[64px] items-center ${
          collapsed
            ? 'w-full justify-center px-2'
            : 'w-[240px] justify-between pr-[16px] pl-[12px]'
        }`}
      >
        {!collapsed && (
          <img src={kloudspotLogo} alt="kloudspot" className="h-7 w-auto mx-2 my-1" />
        )}
        <button
          type="button"
          onClick={() => setCollapsed((prev) => !prev)}
          aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
          title={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
          className="cursor-pointer rounded p-1 text-white/80 transition hover:bg-white/10 hover:text-white"
        >
          <MenuIcon className="h-6 w-6" />
        </button>
      </div>

      {/* Bottom div */}
      <div
        className={`relative z-10 flex flex-1 flex-col justify-between ${
          collapsed ? 'w-full px-2' : 'w-[240px] px-[12px]'
        }`}
      >
        {/* Tabs list div */}
        <nav
          className={`flex min-h-[104px] flex-col gap-[4px] ${
            collapsed ? 'w-full' : 'w-[216px]'
          }`}
          aria-label="Main navigation"
        >
          {NAV_ITEMS.map(({ label, to, icon: Icon }) => (
            <NavLink
              key={to}
              to={to}
              end={to === '/'}
              title={collapsed ? label : undefined}
              className={({ isActive }) =>
                `relative flex h-[50px] items-center py-[8px] transition ${
                  collapsed
                    ? 'w-full justify-center px-2'
                    : 'w-[216px] gap-[16px] px-[16px]'
                } ${
                  isActive
                    ? 'rounded-[4px] bg-[rgba(255,255,255,0.3)]'
                    : 'rounded-[4px] hover:bg-white/10'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  {isActive && (
                    <span
                      aria-hidden="true"
                      className="absolute left-0 h-[34px] w-[6px] rounded-full bg-[rgba(255,255,255,1)]"
                    />
                  )}
                  <Icon className="h-[18px] w-[18px] shrink-0 text-white" />
                  {!collapsed && (
                    <span className="align-middle font-['IBM_Plex_Sans'] text-[16px] font-normal leading-[14.63px] tracking-[-0.27px] capitalize text-[rgba(255,255,255,1)]">
                      {label}
                    </span>
                  )}
                </>
              )}
            </NavLink>
          ))}
        </nav>

        {/* Logout div */}
        <button
          type="button"
          onClick={logout}
          title={collapsed ? 'Logout' : undefined}
          className={`flex h-[50px] cursor-pointer items-center rounded-[4px] py-[8px] transition hover:bg-white/10 ${
            collapsed
              ? 'w-full justify-center px-2'
              : 'w-[216px] gap-[16px] px-[16px]'
          }`}
        >
          <PowerIcon className="h-[18px] w-[18px] shrink-0 text-white" />
          {!collapsed && (
            <span className="align-middle font-['IBM_Plex_Sans'] text-[16px] font-normal leading-[14.63px] tracking-[-0.27px] capitalize text-[rgba(255,255,255,1)]">
              Logout
            </span>
          )}
        </button>
      </div>
    </aside>
  );
}
