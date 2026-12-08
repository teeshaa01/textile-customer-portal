const STATUS_STYLES = {
  Submitted: {
    bg: 'bg-slate-100',
    text: 'text-slate-700',
    dot: 'bg-slate-500',
    border: 'border-slate-200',
  },
  Pending: {
    bg: 'bg-slate-100',
    text: 'text-slate-700',
    dot: 'bg-slate-500',
    border: 'border-slate-200',
  },
  'Under Review': {
    bg: 'bg-amber-50',
    text: 'text-amber-800',
    dot: 'bg-amber-500',
    border: 'border-amber-200',
  },
  Approved: {
    bg: 'bg-sky-50',
    text: 'text-sky-800',
    dot: 'bg-sky-600',
    border: 'border-sky-200',
  },
  'In Progress': {
    bg: 'bg-teal-50',
    text: 'text-teal-800',
    dot: 'bg-teal-600',
    border: 'border-teal-200',
  },
  Completed: {
    bg: 'bg-emerald-50',
    text: 'text-emerald-800',
    dot: 'bg-emerald-600',
    border: 'border-emerald-200',
  },
  Rejected: {
    bg: 'bg-rose-50',
    text: 'text-rose-800',
    dot: 'bg-rose-600',
    border: 'border-rose-200',
  },
};

export default function StatusBadge({ status }) {
  const style = STATUS_STYLES[status] || STATUS_STYLES.Submitted;

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-semibold tracking-tight ${style.bg} ${style.text} ${style.border}`}
    >
      <span className={`h-1.5 w-1.5 rounded-full ${style.dot}`} aria-hidden="true" />
      {status || 'Unknown'}
    </span>
  );
}
