import { Link } from 'react-router-dom';
import { Menu, Plus, User as UserIcon } from 'lucide-react';
import { IS_MOCK_API } from '../../services/api';

export default function Navbar({ onMenuOpen, user }) {
  return (
    <header className="sticky top-0 z-20 border-b border-slate-200 bg-white/95 backdrop-blur">
      <div className="flex h-16 items-center justify-between px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onMenuOpen}
            className="rounded-lg p-2 text-slate-600 transition hover:bg-slate-100 hover:text-slate-900 lg:hidden"
            aria-label="Open navigation menu"
          >
            <Menu className="h-5 w-5" />
          </button>

          <div className="flex items-center gap-2">
            <span className="hidden text-xs font-medium uppercase tracking-wider text-slate-400 sm:inline">
              Surat Manufacturing Unit
            </span>
            {IS_MOCK_API ? (
              <span
                title="Running against local browser mock data (VITE_USE_MOCK_API=true)"
                className="inline-flex items-center gap-1.5 rounded-full border border-teal-200 bg-teal-50 px-2.5 py-0.5 text-[11px] font-semibold text-teal-800"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-teal-600" aria-hidden="true" />
                Demo API Mode
              </span>
            ) : null}
          </div>
        </div>

        <div className="flex items-center gap-3">
          <Link
            to="/requests/new"
            className="inline-flex items-center gap-1.5 rounded-lg bg-navy-900 px-3.5 py-2 text-xs font-semibold text-white shadow-sm transition hover:bg-navy-800 sm:text-sm"
          >
            <Plus className="h-4 w-4" aria-hidden="true" />
            <span>New Request</span>
          </Link>

          <Link
            to="/profile"
            className="flex items-center gap-2.5 rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 transition hover:border-slate-300 hover:bg-slate-100"
          >
            <div className="flex h-7 w-7 items-center justify-center rounded-full bg-navy-900 text-xs font-semibold text-white">
              {user?.name ? user.name.charAt(0).toUpperCase() : <UserIcon className="h-4 w-4" />}
            </div>
            <div className="hidden text-left md:block">
              <p className="text-xs font-semibold text-slate-900">{user?.name || 'Customer'}</p>
              <p className="text-[11px] text-slate-500">{user?.companyName || user?.email}</p>
            </div>
          </Link>
        </div>
      </div>
    </header>
  );
}
