import { useCallback, useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  Calendar,
  FileText,
  Package,
  Phone,
  Mail,
  User,
  Paperclip,
} from 'lucide-react';
import StatusBadge from '../components/common/StatusBadge';
import LoadingSpinner from '../components/common/LoadingSpinner';
import ErrorMessage from '../components/common/ErrorMessage';
import RequestTimeline from '../components/requests/RequestTimeline';
import requestService from '../services/requestService';
import { extractApiErrorMessage, formatDate, formatFileSize } from '../utils/formatters';

export default function RequestDetails() {
  const { id } = useParams();
  const [request, setRequest] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');

  const loadRequest = useCallback(async () => {
    setIsLoading(true);
    setError('');
    try {
      const res = await requestService.getRequestById(id);
      setRequest(res.request || res);
    } catch (err) {
      setError(
        extractApiErrorMessage(err, 'Unable to load details for this request.')
      );
    } finally {
      setIsLoading(false);
    }
  }, [id]);

  useEffect(() => {
    loadRequest();
  }, [loadRequest]);

  if (isLoading) {
    return <LoadingSpinner fullPage size="lg" label="Loading request details..." />;
  }

  if (error || !request) {
    return (
      <div className="space-y-4">
        <Link
          to="/requests"
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-600 hover:text-navy-900"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Requests
        </Link>
        <ErrorMessage
          title="Request Not Available"
          message={error || 'The requested record could not be found.'}
          onRetry={loadRequest}
        />
      </div>
    );
  }

  const product = request.product || {};
  const contact = request.contactInfo || {};
  const documents = Array.isArray(request.documents) ? request.documents : [];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col justify-between gap-4 rounded-xl border border-slate-200 bg-white p-6 shadow-sm sm:flex-row sm:items-start">
        <div className="space-y-2">
          <Link
            to="/requests"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 transition hover:text-navy-900"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back to Requests
          </Link>

          <div className="flex flex-wrap items-center gap-3">
            <h1 className="font-mono text-xl font-bold text-navy-900 tabular-nums sm:text-2xl">
              {request.requestId}
            </h1>
            <StatusBadge status={request.status} />
          </div>

          <p className="text-lg font-semibold text-slate-900">{request.subject}</p>

          <div className="flex flex-wrap items-center gap-4 text-xs text-slate-500">
            <span className="inline-flex items-center gap-1.5">
              <FileText className="h-3.5 w-3.5 text-slate-400" />
              {request.requestType}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Calendar className="h-3.5 w-3.5 text-slate-400" />
              Submitted on {formatDate(request.createdAt, true)}
            </span>
          </div>
        </div>
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {/* Left 2 columns: Description, Product, Notes, Documents */}
        <div className="space-y-6 lg:col-span-2">
          {/* Description */}
          <section className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="text-base font-semibold text-slate-900">Request Description</h2>
            <p className="mt-3 whitespace-pre-line text-sm leading-relaxed text-slate-700">
              {request.description}
            </p>
          </section>

          {/* Product Information */}
          <section className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
            <div className="mb-4 flex items-center gap-2">
              <Package className="h-5 w-5 text-teal-600" aria-hidden="true" />
              <h2 className="text-base font-semibold text-slate-900">Product Information</h2>
            </div>

            <dl className="grid grid-cols-1 gap-4 text-sm sm:grid-cols-2">
              <div className="rounded-lg bg-slate-50 p-3.5">
                <dt className="text-xs font-medium text-slate-500">Product Name</dt>
                <dd className="mt-1 font-semibold text-slate-900">
                  {product.productName || '—'}
                </dd>
              </div>
              <div className="rounded-lg bg-slate-50 p-3.5">
                <dt className="text-xs font-medium text-slate-500">Fabric Type</dt>
                <dd className="mt-1 font-semibold text-slate-900">
                  {product.fabricType || '—'}
                </dd>
              </div>
              <div className="rounded-lg bg-slate-50 p-3.5">
                <dt className="text-xs font-medium text-slate-500">Quantity & Unit</dt>
                <dd className="mt-1 font-semibold text-slate-900 tabular-nums">
                  {product.quantity ? `${product.quantity} ${product.unit || ''}` : '—'}
                </dd>
              </div>
              <div className="rounded-lg bg-slate-50 p-3.5">
                <dt className="text-xs font-medium text-slate-500">Required Delivery Date</dt>
                <dd className="mt-1 font-semibold text-slate-900 tabular-nums">
                  {formatDate(product.requiredDeliveryDate)}
                </dd>
              </div>
            </dl>
          </section>

          {/* Additional Notes & Contact */}
          <section className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="text-base font-semibold text-slate-900">
              Additional Notes & Contact
            </h2>

            <div className="mt-4 space-y-4">
              <div>
                <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                  Notes
                </h3>
                <p className="mt-1 text-sm text-slate-700">
                  {request.additionalNotes || 'No additional notes provided.'}
                </p>
              </div>

              <div className="border-t border-slate-100 pt-4">
                <h3 className="mb-3 text-xs font-semibold uppercase tracking-wider text-slate-400">
                  Point of Contact
                </h3>
                <div className="grid grid-cols-1 gap-3 text-sm sm:grid-cols-3">
                  <div className="flex items-center gap-2 text-slate-700">
                    <User className="h-4 w-4 text-slate-400" />
                    <span>{contact.contactName || '—'}</span>
                  </div>
                  <div className="flex items-center gap-2 text-slate-700">
                    <Phone className="h-4 w-4 text-slate-400" />
                    <span>{contact.contactPhone || '—'}</span>
                  </div>
                  <div className="flex items-center gap-2 text-slate-700">
                    <Mail className="h-4 w-4 text-slate-400" />
                    <span className="truncate">{contact.contactEmail || '—'}</span>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Uploaded Documents */}
          <section className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
            <div className="mb-3 flex items-center gap-2">
              <Paperclip className="h-4 w-4 text-teal-600" aria-hidden="true" />
              <h2 className="text-base font-semibold text-slate-900">Uploaded Documents</h2>
            </div>

            {documents.length > 0 ? (
              <ul className="divide-y divide-slate-200 rounded-lg border border-slate-200">
                {documents.map((doc, idx) => (
                  <li
                    key={`${doc.name}-${idx}`}
                    className="flex items-center justify-between px-4 py-3 text-sm"
                  >
                    <div className="flex items-center gap-2.5 overflow-hidden">
                      <FileText className="h-4 w-4 shrink-0 text-navy-700" />
                      <span className="truncate font-medium text-slate-800">{doc.name}</span>
                    </div>
                    <div className="flex shrink-0 items-center gap-3 text-xs text-slate-500">
                      <span>{formatFileSize(doc.size)}</span>
                      {doc.uploadedAt ? <span>{formatDate(doc.uploadedAt)}</span> : null}
                    </div>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-sm text-slate-500">
                No supporting documents were attached to this request.
              </p>
            )}
          </section>
        </div>

        {/* Right column: Vertical Request Status Timeline */}
        <aside className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm lg:h-fit">
          <h2 className="text-base font-semibold text-slate-900">Request Status Timeline</h2>
          <p className="mt-1 mb-6 text-xs text-slate-500">
            Live lifecycle updates confirmed by SuratTex Mills operations.
          </p>

          <RequestTimeline
            currentStatus={request.status}
            statusHistory={request.statusHistory}
          />
        </aside>
      </div>
    </div>
  );
}
