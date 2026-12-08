import { useCallback, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Search,
  PlusCircle,
  Eye,
  RotateCcw,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import DataTable from '../components/requests/DataTable';
import StatusBadge from '../components/common/StatusBadge';
import EmptyState from '../components/common/EmptyState';
import ErrorMessage from '../components/common/ErrorMessage';
import { useDebounce } from '../hooks/useDebounce';
import requestService from '../services/requestService';
import { REQUEST_STATUSES, REQUEST_TYPES } from '../utils/constants';
import { extractApiErrorMessage, formatDate } from '../utils/formatters';

const PAGE_LIMIT = 5;

export default function MyRequests() {
  const [searchInput, setSearchInput] = useState('');
  const debouncedSearch = useDebounce(searchInput, 250);

  const [statusFilter, setStatusFilter] = useState('All');
  const [typeFilter, setTypeFilter] = useState('All');
  const [sortOrder, setSortOrder] = useState('desc');
  const [page, setPage] = useState(1);

  const [requests, setRequests] = useState([]);
  const [pagination, setPagination] = useState({
    total: 0,
    page: 1,
    limit: PAGE_LIMIT,
    totalPages: 1,
  });
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');

  const fetchRequests = useCallback(async () => {
    setIsLoading(true);
    setError('');
    try {
      const res = await requestService.getRequests({
        search: debouncedSearch.trim() || undefined,
        status: statusFilter !== 'All' ? statusFilter : undefined,
        type: typeFilter !== 'All' ? typeFilter : undefined,
        sortBy: 'createdAt',
        sortOrder,
        page,
        limit: PAGE_LIMIT,
      });

      setRequests(res.requests || []);
      if (res.pagination) {
        setPagination(res.pagination);
      } else {
        setPagination({
          total: (res.requests || []).length,
          page,
          limit: PAGE_LIMIT,
          totalPages: 1,
        });
      }
    } catch (err) {
      setError(extractApiErrorMessage(err, 'Unable to load your requests.'));
    } finally {
      setIsLoading(false);
    }
  }, [debouncedSearch, statusFilter, typeFilter, sortOrder, page]);

  useEffect(() => {
    fetchRequests();
  }, [fetchRequests]);

  function handleResetFilters() {
    setSearchInput('');
    setStatusFilter('All');
    setTypeFilter('All');
    setSortOrder('desc');
    setPage(1);
  }

  const hasActiveFilters =
    searchInput.trim() !== '' ||
    statusFilter !== 'All' ||
    typeFilter !== 'All' ||
    sortOrder !== 'desc';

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
      key: 'subject',
      header: 'Subject & Product',
      render: (row) => (
        <div className="max-w-xs">
          <p className="truncate font-medium text-slate-900">{row.subject}</p>
          {row.product?.productName ? (
            <p className="truncate text-xs text-slate-500">{row.product.productName}</p>
          ) : null}
        </div>
      ),
    },
    {
      key: 'requestType',
      header: 'Type',
      render: (row) => <span className="text-sm text-slate-700">{row.requestType}</span>,
    },
    {
      key: 'createdAt',
      header: 'Submitted',
      render: (row) => (
        <span className="text-sm text-slate-600 tabular-nums">
          {formatDate(row.createdAt)}
        </span>
      ),
    },
    {
      key: 'status',
      header: 'Status',
      render: (row) => <StatusBadge status={row.status} />,
    },
    {
      key: 'actions',
      header: 'Details',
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
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">My Requests</h1>
          <p className="mt-1 text-sm text-slate-500">
            Search, filter, and track every request submitted to SuratTex Mills.
          </p>
        </div>

        <Link
          to="/requests/new"
          className="inline-flex items-center justify-center gap-2 rounded-lg bg-navy-900 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-navy-800"
        >
          <PlusCircle className="h-4 w-4" aria-hidden="true" />
          New Request
        </Link>
      </div>

      {/* Filters Toolbar */}
      <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
        <div className="grid grid-cols-1 gap-3 md:grid-cols-12">
          <div className="relative md:col-span-4">
            <label htmlFor="request-search" className="sr-only">
              Search by Request ID
            </label>
            <Search
              className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
              aria-hidden="true"
            />
            <input
              id="request-search"
              type="search"
              value={searchInput}
              onChange={(e) => {
                setSearchInput(e.target.value);
                setPage(1);
              }}
              placeholder="Search by Request ID (e.g. REQ-2026-0041)..."
              className="block w-full rounded-lg border border-slate-300 bg-white py-2 pl-9 pr-3 text-sm text-slate-900 placeholder-slate-400 focus:border-teal-600 focus:outline-none focus:ring-2 focus:ring-teal-100"
            />
          </div>

          <div className="md:col-span-3">
            <label htmlFor="filter-status" className="sr-only">
              Filter by Status
            </label>
            <select
              id="filter-status"
              value={statusFilter}
              onChange={(e) => {
                setStatusFilter(e.target.value);
                setPage(1);
              }}
              className="block w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-teal-600 focus:outline-none focus:ring-2 focus:ring-teal-100"
            >
              <option value="All">All Statuses</option>
              {REQUEST_STATUSES.map((st) => (
                <option key={st} value={st}>
                  {st}
                </option>
              ))}
            </select>
          </div>

          <div className="md:col-span-3">
            <label htmlFor="filter-type" className="sr-only">
              Filter by Request Type
            </label>
            <select
              id="filter-type"
              value={typeFilter}
              onChange={(e) => {
                setTypeFilter(e.target.value);
                setPage(1);
              }}
              className="block w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-teal-600 focus:outline-none focus:ring-2 focus:ring-teal-100"
            >
              <option value="All">All Request Types</option>
              {REQUEST_TYPES.map((t) => (
                <option key={t} value={t}>
                  {t}
                </option>
              ))}
            </select>
          </div>

          <div className="md:col-span-2">
            <label htmlFor="sort-date" className="sr-only">
              Sort by Date
            </label>
            <select
              id="sort-date"
              value={sortOrder}
              onChange={(e) => {
                setSortOrder(e.target.value);
                setPage(1);
              }}
              className="block w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-teal-600 focus:outline-none focus:ring-2 focus:ring-teal-100"
            >
              <option value="desc">Newest First</option>
              <option value="asc">Oldest First</option>
            </select>
          </div>
        </div>

        {hasActiveFilters ? (
          <div className="mt-3 flex items-center justify-between border-t border-slate-100 pt-3">
            <span className="text-xs text-slate-500">
              Showing {pagination.total} matching request{pagination.total === 1 ? '' : 's'}
            </span>
            <button
              type="button"
              onClick={handleResetFilters}
              className="inline-flex items-center gap-1 text-xs font-semibold text-teal-700 hover:text-teal-800"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Reset Filters
            </button>
          </div>
        ) : null}
      </div>

      {error ? (
        <ErrorMessage
          title="Could Not Load Requests"
          message={error}
          onRetry={fetchRequests}
        />
      ) : null}

      <DataTable
        columns={columns}
        data={requests}
        isLoading={isLoading}
        emptyState={
          <EmptyState
            title={hasActiveFilters ? 'No matching requests' : 'No requests yet'}
            description={
              hasActiveFilters
                ? 'Try clearing your search or adjusting the status/type filters.'
                : 'Submit your first textile inquiry, sample request, or order modification.'
            }
            action={
              hasActiveFilters ? (
                <button
                  type="button"
                  onClick={handleResetFilters}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
                >
                  <RotateCcw className="h-4 w-4" />
                  Clear Filters
                </button>
              ) : (
                <Link
                  to="/requests/new"
                  className="inline-flex items-center gap-2 rounded-lg bg-navy-900 px-4 py-2 text-sm font-semibold text-white hover:bg-navy-800"
                >
                  <PlusCircle className="h-4 w-4" />
                  Submit Request
                </Link>
              )
            }
          />
        }
      />

      {/* Pagination */}
      {!isLoading && pagination.totalPages > 1 ? (
        <div className="flex flex-col items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white px-5 py-3.5 text-sm sm:flex-row">
          <p className="text-xs text-slate-500">
            Page <span className="font-semibold text-slate-900">{pagination.page}</span> of{' '}
            <span className="font-semibold text-slate-900">{pagination.totalPages}</span> ({pagination.total}{' '}
            total requests)
          </p>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              disabled={pagination.page <= 1}
              className="inline-flex items-center gap-1 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-50"
            >
              <ChevronLeft className="h-4 w-4" />
              Previous
            </button>
            <button
              type="button"
              onClick={() => setPage((p) => Math.min(pagination.totalPages, p + 1))}
              disabled={pagination.page >= pagination.totalPages}
              className="inline-flex items-center gap-1 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-50"
            >
              Next
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      ) : null}
    </div>
  );
}
