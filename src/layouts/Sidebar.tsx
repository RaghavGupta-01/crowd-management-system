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
      className={`relative flex shrink-0 flex-col overflow-hidden bg-[rgba(0,0,0,1)] text-white shadow-lg transition-all duration-200 ${
        collapsed ? 'w-[68px]' : 'w-[220px]'
      }`}
    >
      <img
        src={sidebarBg}
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-85"
      />

      {/* Top brand bar with hamburger toggle */}
      <div
        className={`relative z-10 flex h-16 items-center ${
          collapsed ? 'justify-center px-2' : 'justify-between px-5'
        }`}
      >
        {!collapsed && (
          <img src={kloudspotLogo} alt="kloudspot" className="h-7 w-auto" />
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

      {/* Navigation & Logout */}
      <div className="relative z-10 flex flex-1 flex-col justify-between">
        <nav className="space-y-1 p-2.5" aria-label="Main navigation">
          {NAV_ITEMS.map(({ label, to, icon: Icon }) => (
            <NavLink
              key={to}
              to={to}
              end={to === '/'}
              title={collapsed ? label : undefined}
              className={({ isActive }) =>
                `relative flex items-center rounded-[4px] py-2.5 text-sm font-medium transition ${
                  collapsed ? 'justify-center px-2' : 'gap-3 px-3.5'
                } ${
                  isActive
                    ? 'bg-white/20 text-white'
                    : 'text-white/80 hover:bg-white/10 hover:text-white'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  {isActive && (
                    <span
                      aria-hidden="true"
                      className="absolute left-1 h-5 w-[3.5px] rounded-full bg-white"
                    />
                  )}
                  <Icon className="h-[18px] w-[18px] shrink-0" />
                  {!collapsed && <span>{label}</span>}
                </>
              )}
            </NavLink>
          ))}
        </nav>

        <div className="p-2.5">
          <button
            type="button"
            onClick={logout}
            title={collapsed ? 'Logout' : undefined}
            className={`flex w-full cursor-pointer items-center rounded-[4px] py-2.5 text-sm font-medium text-white/85 transition hover:bg-white/10 hover:text-white ${
              collapsed ? 'justify-center px-2' : 'gap-3 px-3.5'
            }`}
          >
            <PowerIcon className="h-[18px] w-[18px] shrink-0" />
            {!collapsed && <span>Logout</span>}
          </button>
        </div>
      </div>
    </aside>
  );
}
