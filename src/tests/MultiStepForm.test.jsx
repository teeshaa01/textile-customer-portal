import { describe, it, expect, vi, beforeEach } from 'vitest';
import { screen, waitFor } from '@testing-library/react';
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
    getRequestById: vi.fn(),
    createRequest: vi.fn(),
  },
}));

describe('Multi-Step Request Form & Submission', () => {
  beforeEach(() => {
    localStorage.setItem(TOKEN_STORAGE_KEY, 'jwt-test-token');
    localStorage.setItem(USER_STORAGE_KEY, JSON.stringify(MOCK_USER));
    authService.getCurrentUser.mockResolvedValue({ user: MOCK_USER });
  });

  it('prevents advancing steps with invalid fields and shows validation errors', async () => {
    const user = userEvent.setup();
    renderApp({ initialEntries: ['/requests/new'] });

    const nextButton = await screen.findByRole('button', { name: /next/i });
    await user.click(nextButton);

    expect(await screen.findByText(/please select a request type/i)).toBeInTheDocument();
    expect(screen.getByText(/subject is required/i)).toBeInTheDocument();
    expect(screen.getByText(/description is required/i)).toBeInTheDocument();
    expect(screen.queryByLabelText(/product name/i)).not.toBeInTheDocument();
  });

  it('completes all 4 steps, submits request to API, and redirects to request details', async () => {
    const user = userEvent.setup();
    const createdRequest = {
      id: 'req_99',
      requestId: 'REQ-2026-0099',
      requestType: 'Sample Request',
      subject: '40s Cotton Greige Sample Roll',
      description: 'Need 20 meters of unbleached 40s cotton greige fabric for trial.',
      product: {
        productName: '40s Cotton Greige',
        fabricType: 'Cotton Greige',
        quantity: 20,
        unit: 'Meters',
        requiredDeliveryDate: '2026-12-28',
      },
      additionalNotes: 'Deliver before noon',
      contactInfo: {
        contactName: MOCK_USER.name,
        contactPhone: MOCK_USER.phone,
        contactEmail: MOCK_USER.email,
      },
      documents: [],
      status: 'Submitted',
      statusHistory: [
        {
          status: 'Submitted',
          timestamp: '2026-12-07T12:30:00.000Z',
          note: 'Request submitted via Customer Portal.',
        },
      ],
      createdAt: '2026-12-07T12:30:00.000Z',
    };

    requestService.createRequest.mockResolvedValue({
      message: 'Request REQ-2026-0099 submitted successfully.',
      request: createdRequest,
    });
    requestService.getRequestById.mockResolvedValue({
      request: createdRequest,
    });

    renderApp({ initialEntries: ['/requests/new'] });

    // Step 1
    await user.selectOptions(await screen.findByLabelText(/request type/i), 'Sample Request');
    await user.type(screen.getByLabelText(/subject/i), '40s Cotton Greige Sample Roll');
    await user.type(
      screen.getByLabelText(/description/i),
      'Need 20 meters of unbleached 40s cotton greige fabric for trial.'
    );
    await user.click(screen.getByRole('button', { name: /next/i }));

    // Step 2
    await user.type(await screen.findByLabelText(/product name/i), '40s Cotton Greige');
    await user.selectOptions(screen.getByLabelText(/fabric type/i), 'Cotton Greige');
    await user.type(screen.getByLabelText(/quantity/i), '20');
    await user.selectOptions(screen.getByLabelText(/unit of measurement/i), 'Meters');
    await user.type(screen.getByLabelText(/required delivery date/i), '2026-12-28');
    await user.click(screen.getByRole('button', { name: /next/i }));

    // Step 3 (contact info prefilled from user)
    await user.type(await screen.findByLabelText(/additional notes/i), 'Deliver before noon');
    await user.click(screen.getByRole('button', { name: /next/i }));

    // Step 4 Review & Submit
    expect(await screen.findByRole('heading', { name: /review & submit/i })).toBeInTheDocument();
    expect(screen.getByText('40s Cotton Greige Sample Roll')).toBeInTheDocument();
    expect(screen.getByText('20 Meters')).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: /submit request/i }));

    await waitFor(() => {
      expect(requestService.createRequest).toHaveBeenCalledTimes(1);
    });
    expect(requestService.createRequest).toHaveBeenCalledWith(
      expect.objectContaining({
        requestType: 'Sample Request',
        subject: '40s Cotton Greige Sample Roll',
        product: expect.objectContaining({
          productName: '40s Cotton Greige',
          fabricType: 'Cotton Greige',
          quantity: 20,
          unit: 'Meters',
        }),
      })
    );

    expect(
      await screen.findByRole('heading', { name: /REQ-2026-0099/i })
    ).toBeInTheDocument();
  });

  it('displays API error message if request submission fails', async () => {
    const user = userEvent.setup();
    requestService.createRequest.mockRejectedValue({
      response: {
        status: 400,
        data: { message: 'Required delivery date is outside mill schedule.' },
      },
    });

    renderApp({ initialEntries: ['/requests/new'] });

    await user.selectOptions(await screen.findByLabelText(/request type/i), 'Product Inquiry');
    await user.type(screen.getByLabelText(/subject/i), 'Dyed Georgette Bulk Quote');
    await user.type(
      screen.getByLabelText(/description/i),
      'Requesting contract pricing for 10,000 meters dyed georgette.'
    );
    await user.click(screen.getByRole('button', { name: /next/i }));

    await user.type(await screen.findByLabelText(/product name/i), '60 GSM Georgette');
    await user.selectOptions(screen.getByLabelText(/fabric type/i), 'Polyester Georgette');
    await user.type(screen.getByLabelText(/quantity/i), '10000');
    await user.type(screen.getByLabelText(/required delivery date/i), '2026-12-30');
    await user.click(screen.getByRole('button', { name: /next/i }));

    await user.click(await screen.findByRole('button', { name: /next/i }));
    await user.click(await screen.findByRole('button', { name: /submit request/i }));

    expect(
      await screen.findByText(/required delivery date is outside mill schedule\./i)
    ).toBeInTheDocument();
  });
});
