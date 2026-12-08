import { render } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { ToastProvider } from '../context/ToastContext';
import { AuthProvider } from '../context/AuthContext';
import AppRoutes from '../routes/AppRoutes';

export const MOCK_USER = {
  id: 'cust_1001',
  customerId: 'DEMO-CUST-1001',
  name: 'Aarav Mehta',
  email: 'demo.customer@example.com',
  companyName: 'Sample Textile Buyers Pvt. Ltd.',
  phone: '+91 90000 00001',
  gstNumber: '24AAAAA0000A1Z5',
  city: 'Surat, Gujarat',
  address: 'Demo Plot 100, Sample Industrial Estate, Surat - 395001, Gujarat',
  accountStatus: 'Active',
  accountTier: 'Enterprise B2B (Demo)',
  createdAt: '2024-06-15T09:30:00.000Z',
};

export function renderApp({ initialEntries = ['/'] } = {}) {
  return render(
    <MemoryRouter
      initialEntries={initialEntries}
      future={{ v7_startTransition: true, v7_relativeSplatPath: true }}
    >
      <ToastProvider>
        <AuthProvider>
          <AppRoutes />
        </AuthProvider>
      </ToastProvider>
    </MemoryRouter>
  );
}
