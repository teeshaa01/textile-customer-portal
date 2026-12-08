import { NavLink } from 'react-router-dom';
import {
  LayoutDashboard,
  FileText,
  PlusCircle,
  User,
  LogOut,
  X,
  Factory,
} from 'lucide-react';

const NAV_ITEMS = [
  { to: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { to: '/requests', label: 'My Requests', icon: FileText, end: true },
  { to: '/requests/new', label: 'New Request', icon: PlusCircle },
  { to: '/profile', label: 'Profile', icon: User },
];

export default function Sidebar({ isOpen, onClose, user, onRequestLogout }) {
  const linkClass = ({ isActive }) =>
    `flex items-center gap-3 rounded-lg px-3.5 py-2.5 text-sm font-medium transition ${
      isActive
        ? 'bg-teal-600 text-white shadow-sm'
        : 'text-slate-300 hover:bg-navy-800 hover:text-white'
    }`;

  const sidebarContent = (
    <div className="flex h-full flex-col bg-navy-900 text-white">
      <div className="flex items-center justify-between border-b border-navy-800 px-5 py-4">
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-teal-600 text-white">
            <Factory className="h-5 w-5" aria-hidden="true" />
          </div>
          <div>
            <p className="text-sm font-bold tracking-tight text-white">SuratTex Mills</p>
            <p className="text-[11px] font-medium text-slate-400">B2B Customer Portal</p>
          </div>
        </div>
        {onClose ? (
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-1.5 text-slate-400 hover:bg-navy-800 hover:text-white lg:hidden"
            aria-label="Close navigation menu"
          >
            <X className="h-5 w-5" />
          </button>
        ) : null}
      </div>

      <nav className="flex-1 space-y-1.5 px-3 py-5" aria-label="Primary Navigation">
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              onClick={onClose}
              className={linkClass}
            >
              <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{item.label}</span>
            </NavLink>
          );
        })}
      </nav>

      <div className="border-t border-navy-800 p-4">
        {user ? (
          <div className="mb-3 rounded-lg bg-navy-800/70 px-3 py-2.5">
            <p className="truncate text-xs font-semibold text-white">{user.companyName}</p>
            <p className="mt-0.5 truncate text-[11px] text-slate-400">
              {user.customerId || user.email}
            </p>
          </div>
        ) : null}

        <button
          type="button"
          onClick={onRequestLogout}
          className="flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-sm font-medium text-slate-300 transition hover:bg-navy-800 hover:text-white"
        >
          <LogOut className="h-4 w-4" aria-hidden="true" />
          <span>Sign Out</span>
        </button>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop fixed sidebar */}
      <aside className="hidden lg:fixed lg:inset-y-0 lg:left-0 lg:z-30 lg:block lg:w-64">
        {sidebarContent}
      </aside>

      {/* Mobile slide-over drawer */}
      {isOpen ? (
        <div className="fixed inset-0 z-40 flex lg:hidden">
          <div
            className="fixed inset-0 bg-slate-900/50 backdrop-blur-[1px]"
            onClick={onClose}
            aria-hidden="true"
          />
          <aside className="relative z-50 w-64 max-w-[80vw]">{sidebarContent}</aside>
        </div>
      ) : null}
    </>
  );
}
