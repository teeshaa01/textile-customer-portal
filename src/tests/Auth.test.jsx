import { describe, it, expect, vi, beforeEach } from 'vitest';
import { screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { renderApp, MOCK_USER } from './testUtils';
import authService from '../services/authService';
import requestService from '../services/requestService';
import { TOKEN_STORAGE_KEY, USER_STORAGE_KEY } from '../services/api';

vi.mock('../services/authService', () => ({
  default: {
    login: vi.fn(),
    getCurrentUser: vi.fn(),
    updateProfile: vi.fn(),
    forgotPassword: vi.fn(),
    logout: vi.fn(),
  },
}));

vi.mock('../services/requestService', () => ({
  default: {
    getDashboardStats: vi.fn(),
    getRequests: vi.fn(),
    getRequestById: vi.fn(),
    createRequest: vi.fn(),
  },
}));

describe('Authentication & Route Protection Flows', () => {
  beforeEach(() => {
    requestService.getDashboardStats.mockResolvedValue({
      stats: { total: 3, pending: 1, inProgress: 1, completed: 1 },
    });
    requestService.getRequests.mockResolvedValue({
      requests: [],
      pagination: { total: 0, page: 1, limit: 5, totalPages: 1 },
    });
    authService.logout.mockResolvedValue({ success: true });
  });

  it('validates required and malformed fields on the login form', async () => {
    const user = userEvent.setup();
    renderApp({ initialEntries: ['/login'] });

    const submitButton = await screen.findByRole('button', { name: /sign in/i });
    await user.click(submitButton);

    expect(await screen.findByText(/email address is required/i)).toBeInTheDocument();
    expect(screen.getByText(/password is required/i)).toBeInTheDocument();
    expect(authService.login).not.toHaveBeenCalled();

    await user.type(screen.getByLabelText(/business email/i), 'invalid-email');
    await user.type(screen.getByLabelText(/^password/i), '123');
    await user.click(submitButton);

    expect(await screen.findByText(/valid email address/i)).toBeInTheDocument();
    expect(screen.getByText(/at least 6 characters/i)).toBeInTheDocument();
    expect(authService.login).not.toHaveBeenCalled();
  });

  it('logs in successfully, persists session, and redirects to dashboard', async () => {
    const user = userEvent.setup();
    authService.login.mockResolvedValue({
      token: 'jwt-test-token',
      user: MOCK_USER,
    });

    renderApp({ initialEntries: ['/login'] });

    await user.type(screen.getByLabelText(/business email/i), MOCK_USER.email);
    await user.type(screen.getByLabelText(/^password/i), 'DemoPass@123');
    await user.click(screen.getByRole('button', { name: /sign in/i }));

    expect(
      await screen.findByRole('heading', { name: /welcome back, aarav mehta/i })
    ).toBeInTheDocument();
    expect(localStorage.getItem(TOKEN_STORAGE_KEY)).toBe('jwt-test-token');
  });

  it('displays API error message when login fails', async () => {
    const user = userEvent.setup();
    authService.login.mockRejectedValue({
      response: {
        status: 401,
        data: { message: 'Invalid email or password.' },
      },
    });

    renderApp({ initialEntries: ['/login'] });

    await user.type(screen.getByLabelText(/business email/i), MOCK_USER.email);
    await user.type(screen.getByLabelText(/^password/i), 'WrongPass123');
    await user.click(screen.getByRole('button', { name: /sign in/i }));

    expect(await screen.findByText(/invalid email or password\./i)).toBeInTheDocument();
  });

  it('redirects unauthenticated users from protected routes to login', async () => {
    renderApp({ initialEntries: ['/requests'] });

    expect(
      await screen.findByRole('heading', { name: /sign in to your account/i })
    ).toBeInTheDocument();
  });

  it('prevents authenticated users from accessing login and redirects to dashboard', async () => {
    localStorage.setItem(TOKEN_STORAGE_KEY, 'jwt-test-token');
    localStorage.setItem(USER_STORAGE_KEY, JSON.stringify(MOCK_USER));
    authService.getCurrentUser.mockResolvedValue({ user: MOCK_USER });

    renderApp({ initialEntries: ['/login'] });

    expect(
      await screen.findByRole('heading', { name: /welcome back, aarav mehta/i })
    ).toBeInTheDocument();
  });

  it('logs out the user and redirects back to login', async () => {
    const user = userEvent.setup();
    localStorage.setItem(TOKEN_STORAGE_KEY, 'jwt-test-token');
    localStorage.setItem(USER_STORAGE_KEY, JSON.stringify(MOCK_USER));
    authService.getCurrentUser.mockResolvedValue({ user: MOCK_USER });

    renderApp({ initialEntries: ['/dashboard'] });

    await screen.findByRole('heading', { name: /welcome back, aarav mehta/i });

    const signOutBtn = screen.getByRole('button', { name: /sign out/i });
    await user.click(signOutBtn);

    const confirmBtn = await screen.findByRole('button', { name: /confirm sign out/i });
    await user.click(confirmBtn);

    await waitFor(() => {
      expect(
        screen.getByRole('heading', { name: /sign in to your account/i })
      ).toBeInTheDocument();
    });
    expect(localStorage.getItem(TOKEN_STORAGE_KEY)).toBeNull();
  });
});
