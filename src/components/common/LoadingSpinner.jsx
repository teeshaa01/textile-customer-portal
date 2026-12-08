import { Loader2 } from 'lucide-react';

export default function LoadingSpinner({
  size = 'md',
  label = 'Loading...',
  fullPage = false,
  className = '',
}) {
  const sizeClasses = {
    sm: 'h-4 w-4',
    md: 'h-6 w-6',
    lg: 'h-10 w-10',
  };

  const spinner = (
    <div
      className={`inline-flex flex-col items-center justify-center gap-2.5 text-slate-600 ${className}`}
      role="status"
      aria-live="polite"
    >
      <Loader2 className={`animate-spin text-teal-600 ${sizeClasses[size] || sizeClasses.md}`} />
      {label ? <span className="text-sm font-medium text-slate-600">{label}</span> : null}
    </div>
  );

  if (fullPage) {
    return (
      <div className="flex min-h-[60vh] w-full items-center justify-center">
        {spinner}
      </div>
    );
  }

  return spinner;
}
