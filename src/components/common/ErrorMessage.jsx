import { AlertCircle, RefreshCw } from 'lucide-react';

export default function ErrorMessage({
  title = 'Unable to load data',
  message = 'An unexpected error occurred.',
  onRetry = null,
  className = '',
}) {
  return (
    <div
      role="alert"
      className={`rounded-xl border border-rose-200 bg-rose-50/90 p-4 text-rose-900 ${className}`}
    >
      <div className="flex items-start gap-3">
        <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-rose-600" aria-hidden="true" />
        <div className="flex-1">
          {title ? <h4 className="text-sm font-semibold text-rose-900">{title}</h4> : null}
          <p className="mt-0.5 text-sm text-rose-700">{message}</p>
          {onRetry ? (
            <button
              type="button"
              onClick={onRetry}
              className="mt-3 inline-flex items-center gap-1.5 rounded-lg border border-rose-300 bg-white px-3 py-1.5 text-xs font-medium text-rose-700 transition hover:bg-rose-100 focus:outline-none focus:ring-2 focus:ring-rose-500"
            >
              <RefreshCw className="h-3.5 w-3.5" />
              Try again
            </button>
          ) : null}
        </div>
      </div>
    </div>
  );
}
