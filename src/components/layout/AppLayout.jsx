import { useState } from 'react';
import { Outlet, useNavigate } from 'react-router-dom';
import { Info } from 'lucide-react';
import Sidebar from './Sidebar';
import Navbar from './Navbar';
import ConfirmationModal from '../common/ConfirmationModal';
import { useAuth } from '../../hooks/useAuth';
import { IS_MOCK_API } from '../../services/api';

export default function AppLayout() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [logoutModalOpen, setLogoutModalOpen] = useState(false);
  const [isLoggingOut, setIsLoggingOut] = useState(false);

  async function handleConfirmLogout() {
    setIsLoggingOut(true);
    try {
      await logout();
      setLogoutModalOpen(false);
      navigate('/login', { replace: true });
    } finally {
      setIsLoggingOut(false);
    }
  }

  return (
    <div className="min-h-screen bg-slate-50">
      <Sidebar
        isOpen={mobileMenuOpen}
        onClose={() => setMobileMenuOpen(false)}
        user={user}
        onRequestLogout={() => {
          setMobileMenuOpen(false);
          setLogoutModalOpen(true);
        }}
      />

      <div className="flex min-h-screen flex-col lg:pl-64">
        <Navbar user={user} onMenuOpen={() => setMobileMenuOpen(true)} />

        {IS_MOCK_API ? (
          <div
            role="note"
            className="border-b border-teal-200 bg-teal-50/70 px-4 py-2 text-xs text-teal-900 sm:px-6 lg:px-8"
          >
            <div className="mx-auto flex max-w-7xl items-center gap-2">
              <Info className="h-3.5 w-3.5 shrink-0 text-teal-700" aria-hidden="true" />
              <span>
                <strong>Demo API Mode:</strong> Using fictional demonstration data stored locally in your browser. Set{' '}
                <code className="rounded bg-teal-100 px-1 py-0.5 font-mono text-[11px]">VITE_USE_MOCK_API=false</code>{' '}
                to connect to a live backend.
              </span>
            </div>
          </div>
        ) : null}

        <main className="flex-1 px-4 py-6 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <Outlet />
          </div>
        </main>
      </div>

      <ConfirmationModal
        isOpen={logoutModalOpen}
        title="Sign Out of Portal"
        message="Are you sure you want to end your current session? Any unsaved request drafts will be cleared."
        confirmLabel="Confirm Sign Out"
        cancelLabel="Stay Signed In"
        isLoading={isLoggingOut}
        onConfirm={handleConfirmLogout}
        onCancel={() => setLogoutModalOpen(false)}
      />
    </div>
  );
}
