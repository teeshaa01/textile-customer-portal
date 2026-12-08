import { forwardRef } from 'react';

const FormInput = forwardRef(function FormInput(
  {
    id,
    label,
    error,
    helperText,
    required = false,
    multiline = false,
    rows = 4,
    className = '',
    rightElement = null,
    ...props
  },
  ref
) {
  const inputId = id || props.name;
  const baseClass = `block w-full rounded-lg border bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder-slate-400 transition focus:outline-none focus:ring-2 ${
    error
      ? 'border-rose-400 focus:border-rose-500 focus:ring-rose-200'
      : 'border-slate-300 focus:border-teal-600 focus:ring-teal-100'
  } disabled:cursor-not-allowed disabled:bg-slate-50 disabled:text-slate-500`;

  return (
    <div className={className}>
      {label ? (
        <label
          htmlFor={inputId}
          className="mb-1.5 block text-sm font-medium text-slate-700"
        >
          {label}
          {required ? <span className="ml-0.5 text-rose-600">*</span> : null}
        </label>
      ) : null}

      <div className="relative">
        {multiline ? (
          <textarea
            id={inputId}
            ref={ref}
            rows={rows}
            aria-invalid={Boolean(error)}
            aria-describedby={error ? `${inputId}-error` : undefined}
            className={baseClass}
            {...props}
          />
        ) : (
          <input
            id={inputId}
            ref={ref}
            aria-invalid={Boolean(error)}
            aria-describedby={error ? `${inputId}-error` : undefined}
            className={`${baseClass} ${rightElement ? 'pr-10' : ''}`}
            {...props}
          />
        )}
        {rightElement ? (
          <div className="absolute inset-y-0 right-0 flex items-center pr-3">
            {rightElement}
          </div>
        ) : null}
      </div>

      {error ? (
        <p id={`${inputId}-error`} role="alert" className="mt-1.5 text-xs font-medium text-rose-600">
          {error}
        </p>
      ) : helperText ? (
        <p className="mt-1.5 text-xs text-slate-500">{helperText}</p>
      ) : null}
    </div>
  );
});

export default FormInput;
