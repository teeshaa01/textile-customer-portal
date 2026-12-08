import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { ArrowLeft, CheckCircle2, Factory, Mail } from 'lucide-react';
import FormInput from '../components/forms/FormInput';
import ErrorMessage from '../components/common/ErrorMessage';
import authService from '../services/authService';
import { extractApiErrorMessage } from '../utils/formatters';

export default function ForgotPassword() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [apiError, setApiError] = useState('');
  const [submittedMessage, setSubmittedMessage] = useState('');

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    defaultValues: { email: '' },
  });

  async function onSubmit({ email }) {
    setApiError('');
    setIsSubmitting(true);
    try {
      const res = await authService.forgotPassword(email.trim());
      setSubmittedMessage(
        res?.message ||
          'If an account exists for that email address, password reset instructions have been sent.'
      );
    } catch (error) {
      setApiError(
        extractApiErrorMessage(
          error,
          'Unable to process password reset request right now.'
        )
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-50 px-4 py-12">
      <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-7 shadow-sm sm:p-9">
        <div className="mb-6 flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-navy-900 text-white">
            <Factory className="h-5 w-5" aria-hidden="true" />
          </div>
          <div>
            <p className="text-sm font-bold text-slate-900">SuratTex Mills</p>
            <p className="text-xs text-slate-500">Customer Account Recovery</p>
          </div>
        </div>

        {submittedMessage ? (
          <div className="space-y-4">
            <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-emerald-900">
              <div className="flex items-start gap-3">
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
                <div>
                  <h2 className="text-sm font-semibold">Reset Request Sent</h2>
                  <p className="mt-1 text-sm text-emerald-800">{submittedMessage}</p>
                </div>
              </div>
            </div>
            <Link
              to="/login"
              className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-navy-900 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-navy-800"
            >
              <ArrowLeft className="h-4 w-4" />
              Return to Sign In
            </Link>
          </div>
        ) : (
          <>
            <h1 className="text-xl font-bold text-slate-900">Reset your password</h1>
            <p className="mt-1.5 text-sm text-slate-500">
              Enter your registered business email and we will send password recovery instructions.
            </p>

            {apiError ? (
              <ErrorMessage title="Request Failed" message={apiError} className="mt-4" />
            ) : null}

            <form onSubmit={handleSubmit(onSubmit)} noValidate className="mt-6 space-y-5">
              <FormInput
                label="Business Email"
                type="email"
                placeholder="name@example.com"
                required
                error={errors.email?.message}
                {...register('email', {
                  required: 'Email address is required.',
                  pattern: {
                    value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                    message: 'Please enter a valid email address.',
                  },
                })}
              />

              <button
                type="submit"
                disabled={isSubmitting}
                className="flex w-full items-center justify-center gap-2 rounded-lg bg-navy-900 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-navy-800 disabled:opacity-60"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                {isSubmitting ? 'Sending Instructions...' : 'Send Reset Instructions'}
              </button>
            </form>

            <div className="mt-6 text-center">
              <Link
                to="/login"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 hover:text-navy-900"
              >
                <ArrowLeft className="h-4 w-4" />
                Back to Sign In
              </Link>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
