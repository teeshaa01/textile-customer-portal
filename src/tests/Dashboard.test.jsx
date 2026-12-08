import { describe, it, expect, vi, beforeEach } from 'vitest';
import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { renderApp, MOCK_USER } from './testUtils';
import authService from '../services/authService';
import requestService from '../services/requestService';
import { TOKEN_STORAGE_KEY, USER_STORAGE_KEY } from '../services/api';

vi.mock('../services/authService', () => ({
  default: {
    getCurrentUser: vi.fn(),
    logout: vi.fn(),
  },
}));

vi.mock('../services/requestService', () => ({
  default: {
    getDashboardStats: vi.fn(),
    getRequests: vi.fn(),
  },
}));

describe('Dashboard Page', () => {
  beforeEach(() => {
    localStorage.setItem(TOKEN_STORAGE_KEY, 'jwt-test-token');
    localStorage.setItem(USER_STORAGE_KEY, JSON.stringify(MOCK_USER));
    authService.getCurrentUser.mockResolvedValue({ user: MOCK_USER });
  });

  it('renders customer welcome, KPI statistics, and recent requests table', async () => {
    requestService.getDashboardStats.mockResolvedValue({
      stats: { total: 12, pending: 4, inProgress: 3, completed: 5 },
    });
    requestService.getRequests.mockResolvedValue({
      requests: [
        {
          id: 'req_01',
          requestId: 'REQ-2026-0041',
          requestType: 'Sample Request',
          subject: '60s Combed Cotton Poplin Dye Lot Swatches',
          status: 'In Progress',
          createdAt: '2026-11-28T10:15:00.000Z',
        },
      ],
      pagination: { total: 1, page: 1, limit: 5, totalPages: 1 },
    });

    renderApp({ initialEntries: ['/dashboard'] });

    expect(
      await screen.findByRole('heading', { name: /welcome back, aarav mehta/i })
    ).toBeInTheDocument();
    expect(await screen.findByText('12')).toBeInTheDocument();
    expect(screen.getByText('4')).toBeInTheDocument();
    expect(screen.getByText('3')).toBeInTheDocument();
    expect(screen.getByText('5')).toBeInTheDocument();

    expect(await screen.findByText('REQ-2026-0041')).toBeInTheDocument();
    expect(screen.getByText('Sample Request')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /view details/i })).toHaveAttribute(
      'href',
      '/requests/REQ-2026-0041'
    );
  });

  it('renders clear empty state when customer has no requests', async () => {
    requestService.getDashboardStats.mockResolvedValue({
      stats: { total: 0, pending: 0, inProgress: 0, completed: 0 },
    });
    requestService.getRequests.mockResolvedValue({
      requests: [],
      pagination: { total: 0, page: 1, limit: 5, totalPages: 1 },
    });

    renderApp({ initialEntries: ['/dashboard'] });

    expect(await screen.findByText(/no requests submitted yet/i)).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /create first request/i })).toHaveAttribute(
      'href',
      '/requests/new'
    );
  });

  it('handles API errors gracefully and allows retrying', async () => {
    const user = userEvent.setup();
    requestService.getDashboardStats
      .mockRejectedValueOnce({
        response: { status: 500, data: { message: 'Database aggregation timeout.' } },
      })
      .mockResolvedValueOnce({
        stats: { total: 2, pending: 1, inProgress: 1, completed: 0 },
      });

    requestService.getRequests
      .mockRejectedValueOnce({
        response: { status: 500, data: { message: 'Database aggregation timeout.' } },
      })
      .mockResolvedValueOnce({
        requests: [],
        pagination: { total: 0, page: 1, limit: 5, totalPages: 1 },
      });

    renderApp({ initialEntries: ['/dashboard'] });

    expect(await screen.findByText(/database aggregation timeout\./i)).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: /try again/i }));

    expect(await screen.findByText('2')).toBeInTheDocument();
  });
});
