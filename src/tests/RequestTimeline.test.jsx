import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import RequestTimeline from '../components/requests/RequestTimeline';

describe('RequestTimeline Component', () => {
  it('renders completed, current, and upcoming lifecycle steps using only API timestamps', () => {
    const statusHistory = [
      {
        status: 'Submitted',
        timestamp: '2026-11-28T10:15:00.000Z',
        note: 'Sample request submitted via Customer Portal.',
      },
      {
        status: 'Under Review',
        timestamp: '2026-11-29T06:40:00.000Z',
        note: 'Assigned to Dye House Lab.',
      },
      {
        status: 'Approved',
        timestamp: '2026-11-30T11:20:00.000Z',
        note: 'Lab-dip recipe approved.',
      },
      {
        status: 'In Progress',
        timestamp: '2026-12-03T08:05:00.000Z',
        note: 'Dyeing batch underway.',
      },
    ];

    render(
      <RequestTimeline currentStatus="In Progress" statusHistory={statusHistory} />
    );

    expect(screen.getByText('Request Submitted')).toBeInTheDocument();
    expect(screen.getByText('Under Review')).toBeInTheDocument();
    expect(screen.getByText('Approved')).toBeInTheDocument();
    expect(screen.getByText(/In Progress/i)).toBeInTheDocument();
    expect(screen.getByText('Current Stage')).toBeInTheDocument();
    expect(screen.getByText('Completed')).toBeInTheDocument();

    // Only the 4 steps present in statusHistory should render <time> elements
    const timeElements = document.querySelectorAll('time');
    expect(timeElements).toHaveLength(4);
    expect(screen.getByText('Pending prior lifecycle step.')).toBeInTheDocument();
  });

  it('displays Rejected decision state cleanly without marking In Progress or Completed', () => {
    const statusHistory = [
      {
        status: 'Submitted',
        timestamp: '2026-11-04T09:00:00.000Z',
        note: 'Sample request logged.',
      },
      {
        status: 'Under Review',
        timestamp: '2026-11-05T11:30:00.000Z',
        note: 'Loom feasibility checked.',
      },
      {
        status: 'Rejected',
        timestamp: '2026-11-06T15:10:00.000Z',
        note: 'Minimum strike-off run is 50 meters.',
      },
    ];

    render(
      <RequestTimeline currentStatus="Rejected" statusHistory={statusHistory} />
    );

    expect(screen.getByText('Rejected')).toBeInTheDocument();
    expect(screen.getByText('Minimum strike-off run is 50 meters.')).toBeInTheDocument();
    expect(screen.queryByText('Current Stage')).not.toBeInTheDocument();
    expect(document.querySelectorAll('time')).toHaveLength(3);
  });
});
