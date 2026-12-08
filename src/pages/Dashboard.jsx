import { useCallback, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ClipboardList,
  Clock,
  Cog,
  CheckCircle2,
  PlusCircle,
  ArrowRight,
  Eye,
} from 'lucide-react';
import DashboardCard from '../components/dashboard/DashboardCard';
import DataTable from '../components/requests/DataTable';
import StatusBadge from '../components/common/StatusBadge';
import EmptyState from '../components/common/EmptyState';
import ErrorMessage from '../components/common/ErrorMessage';
import { useAuth } from '../hooks/useAuth';
import requestService from '../services/requestService';
import { extractApiErrorMessage, formatDate } from '../utils/formatters';

export default function Dashboard() {
  const { user } = useAuth();
  const [stats, setStats] = useState(null);
  const [recentRequests, setRecentRequests] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');

  const loadDashboard = useCallback(async () => {
    setIsLoading(true);
    setError('');
    try {
      const [statsRes, requestsRes] = await Promise.all([
        requestService.getDashboardStats(),
        requestService.getRequests({ limit: 5, page: 1, sortOrder: 'desc' }),
      ]);
      setStats(statsRes.stats || statsRes);
      setRecentRequests(requestsRes.requests || []);
    } catch (err) {
      setError(
        extractApiErrorMessage(err, 'Failed to load dashboard overview from server.')
      );
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    loadDashboard();
  }, [loadDashboard]);

  const columns = [
    {
      key: 'requestId',
      header: 'Request ID',
      render: (row) => (
        <span className="font-mono text-xs font-semibold text-navy-900 tabular-nums">
          {row.requestId}
        </span>
      ),
    },
    {
      key: 'requestType',
      header: 'Request Type',
      render: (row) => (
        <div>
          <p className="font-medium text-slate-900">{row.requestType}</p>
          <p className="max-w-xs truncate text-xs text-slate-500">{row.subject}</p>
        </div>
      ),
    },
    {
      key: 'createdAt',
      header: 'Submission Date',
      render: (row) => (
        <span className="text-sm text-slate-600 tabular-nums">
          {formatDate(row.createdAt)}
        </span>
      ),
    },
    {
      key: 'status',
      header: 'Current Status',
      render: (row) => <StatusBadge status={row.status} />,
    },
    {
      key: 'actions',
      header: 'Actions',
      headerClassName: 'text-right',
      cellClassName: 'text-right',
      render: (row) => (
        <Link
          to={`/requests/${encodeURIComponent(row.requestId || row.id)}`}
          className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-navy-900 transition hover:border-teal-600 hover:text-teal-700"
        >
          <Eye className="h-3.5 w-3.5" aria-hidden="true" />
          View Details
        </Link>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      {/* Welcome Banner */}
      <div className="flex flex-col justify-between gap-4 rounded-xl border border-slate-200 bg-white p-6 shadow-sm sm:flex-row sm:items-center">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-teal-700">
            Customer Dashboard
          </p>
          <h1 className="mt-1 text-2xl font-bold text-slate-900">
            Welcome back, {user?.name || 'Customer'}
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            {user?.companyName
              ? `${user.companyName} — Track inquiries, samples, and mill requests.`
              : 'Monitor your textile manufacturing requests and status updates.'}
          </p>
        </div>

        <Link
          to="/requests/new"
          className="inline-flex shrink-0 items-center justify-center gap-2 rounded-lg bg-navy-900 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-navy-800"
        >
          <PlusCircle className="h-4 w-4" aria-hidden="true" />
          Submit New Request
        </Link>
      </div>

      {error ? (
        <ErrorMessage
          title="Dashboard Unavailable"
          message={error}
          onRetry={loadDashboard}
        />
      ) : null}

      {/* KPI Cards */}
      <section aria-label="Request Statistics" className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <DashboardCard
          title="Total Requests"
          value={stats?.total ?? 0}
          subtitle="All submitted portal requests"
          icon={ClipboardList}
          accentColor="navy"
          isLoading={isLoading}
        />
        <DashboardCard
          title="Pending Requests"
          value={stats?.pending ?? 0}
          subtitle="Submitted, under review, or approved"
          icon={Clock}
          accentColor="amber"
          isLoading={isLoading}
        />
        <DashboardCard
          title="In Progress"
          value={stats?.inProgress ?? 0}
          subtitle="Active on lab or production floor"
          icon={Cog}
          accentColor="teal"
          isLoading={isLoading}
        />
        <DashboardCard
          title="Completed Requests"
          value={stats?.completed ?? 0}
          subtitle="Fulfilled and closed"
          icon={CheckCircle2}
          accentColor="emerald"
          isLoading={isLoading}
        />
      </section>

      {/* Recent Requests Table */}
      <section aria-label="Recent Requests" className="space-y-3">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-lg font-semibold text-slate-900">Recent Requests</h2>
            <p className="text-xs text-slate-500">
              Latest 5 requests submitted under your customer account.
            </p>
          </div>
          <Link
            to="/requests"
            className="inline-flex items-center gap-1 text-sm font-semibold text-teal-700 hover:text-teal-800"
          >
            View all requests
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <DataTable
          columns={columns}
          data={recentRequests}
          isLoading={isLoading}
          emptyState={
            <EmptyState
              title="No requests submitted yet"
              description="You haven't submitted any fabric inquiries, sample requests, or order modifications yet."
              action={
                <Link
                  to="/requests/new"
                  className="inline-flex items-center gap-2 rounded-lg bg-navy-900 px-4 py-2 text-sm font-semibold text-white transition hover:bg-navy-800"
                >
                  <PlusCircle className="h-4 w-4" />
                  Create First Request
                </Link>
              }
            />
          }
        />
      </section>
    </div>
  );
}
