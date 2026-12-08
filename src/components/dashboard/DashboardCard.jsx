export default function DashboardCard({
  title,
  value,
  subtitle,
  icon: Icon,
  accentColor = 'navy',
  isLoading = false,
}) {
  const accentStyles = {
    navy: 'bg-navy-50 text-navy-800 border-navy-100',
    amber: 'bg-amber-50 text-amber-700 border-amber-100',
    teal: 'bg-teal-50 text-teal-700 border-teal-100',
    emerald: 'bg-emerald-50 text-emerald-700 border-emerald-100',
  };

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition hover:border-slate-300 hover:shadow">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-sm font-medium text-slate-500">{title}</p>
          {isLoading ? (
            <div className="mt-2 h-8 w-16 animate-pulse rounded bg-slate-200" />
          ) : (
            <p className="mt-1.5 text-3xl font-bold tracking-tight text-slate-900 tabular-nums">
              {value ?? 0}
            </p>
          )}
          {subtitle ? <p className="mt-1.5 text-xs text-slate-500">{subtitle}</p> : null}
        </div>
        {Icon ? (
          <div
            className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border ${
              accentStyles[accentColor] || accentStyles.navy
            }`}
          >
            <Icon className="h-5 w-5" aria-hidden="true" />
          </div>
        ) : null}
      </div>
    </div>
  );
}
