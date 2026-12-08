import { Check, Clock, XCircle, Circle } from 'lucide-react';
import { TIMELINE_STEPS } from '../../utils/constants';
import { formatDate } from '../../utils/formatters';

function getStepIndexForStatus(status) {
  switch (status) {
    case 'Submitted':
    case 'Pending':
      return 0;
    case 'Under Review':
      return 1;
    case 'Approved':
    case 'Rejected':
      return 2;
    case 'In Progress':
      return 3;
    case 'Completed':
      return 4;
    default:
      return 0;
  }
}

function findHistoryEntry(statusHistory = [], stepKey) {
  if (!Array.isArray(statusHistory)) return null;
  if (stepKey === 'Decision') {
    return (
      statusHistory.find((h) => h.status === 'Approved' || h.status === 'Rejected') ||
      null
    );
  }
  if (stepKey === 'Submitted') {
    return (
      statusHistory.find((h) => h.status === 'Submitted' || h.status === 'Pending') ||
      null
    );
  }
  return statusHistory.find((h) => h.status === stepKey) || null;
}

export default function RequestTimeline({ currentStatus, statusHistory = [] }) {
  const activeIdx = getStepIndexForStatus(currentStatus);
  const isRejected = currentStatus === 'Rejected';

  return (
    <ol className="relative space-y-0" aria-label="Request Status Timeline">
      {TIMELINE_STEPS.map((step, idx) => {
        const historyEntry = findHistoryEntry(statusHistory, step.key);
        const isLast = idx === TIMELINE_STEPS.length - 1;

        let state = 'upcoming';
        if (isRejected) {
          if (idx < 2) state = 'completed';
          else if (idx === 2) state = 'rejected';
          else state = 'upcoming';
        } else if (currentStatus === 'Completed') {
          state = 'completed';
        } else if (idx < activeIdx) {
          state = 'completed';
        } else if (idx === activeIdx) {
          state = 'current';
        }

        let displayTitle = step.label;
        if (step.key === 'Decision') {
          if (historyEntry?.status === 'Rejected' || isRejected) {
            displayTitle = 'Rejected';
          } else if (historyEntry?.status === 'Approved' || state === 'completed') {
            displayTitle = 'Approved';
          }
        }

        const displayDescription =
          historyEntry?.note ||
          (state === 'upcoming'
            ? isRejected
              ? 'Closed following decision.'
              : 'Pending prior lifecycle step.'
            : step.description);

        const iconWrapperClass =
          state === 'completed'
            ? 'border-emerald-600 bg-emerald-600 text-white'
            : state === 'rejected'
            ? 'border-rose-600 bg-rose-600 text-white'
            : state === 'current'
            ? 'border-teal-600 bg-teal-50 text-teal-700 ring-4 ring-teal-100'
            : 'border-slate-300 bg-white text-slate-400';

        const connectorClass =
          state === 'completed' ? 'bg-emerald-500' : 'bg-slate-200';

        return (
          <li key={step.key} className="relative flex gap-4 pb-7 last:pb-0">
            {!isLast ? (
              <span
                aria-hidden="true"
                className={`absolute left-4 top-8 -ml-px h-[calc(100%-2rem)] w-0.5 ${connectorClass}`}
              />
            ) : null}

            <div
              className={`relative z-10 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border-2 ${iconWrapperClass}`}
            >
              {state === 'completed' ? (
                <Check className="h-4 w-4" aria-hidden="true" />
              ) : state === 'rejected' ? (
                <XCircle className="h-4 w-4" aria-hidden="true" />
              ) : state === 'current' ? (
                <Clock className="h-4 w-4" aria-hidden="true" />
              ) : (
                <Circle className="h-3 w-3" aria-hidden="true" />
              )}
            </div>

            <div className="flex-1 pt-0.5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h4
                  className={`text-sm font-semibold ${
                    state === 'upcoming'
                      ? 'text-slate-400'
                      : state === 'rejected'
                      ? 'text-rose-700'
                      : state === 'current'
                      ? 'text-navy-900'
                      : 'text-slate-900'
                  }`}
                >
                  {displayTitle}
                  {state === 'current' ? (
                    <span className="ml-2 inline-flex items-center rounded-full bg-teal-50 px-2 py-0.5 text-[11px] font-medium text-teal-700">
                      Current Stage
                    </span>
                  ) : null}
                </h4>

                {historyEntry?.timestamp ? (
                  <time
                    dateTime={historyEntry.timestamp}
                    className="text-xs font-medium text-slate-500 tabular-nums"
                  >
                    {formatDate(historyEntry.timestamp, true)}
                  </time>
                ) : null}
              </div>

              <p
                className={`mt-1 text-sm ${
                  state === 'upcoming' ? 'text-slate-400' : 'text-slate-600'
                }`}
              >
                {displayDescription}
              </p>
            </div>
          </li>
        );
      })}
    </ol>
  );
}
