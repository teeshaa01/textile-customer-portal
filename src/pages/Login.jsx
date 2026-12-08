import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { Eye, EyeOff, Factory, Lock, ShieldCheck } from 'lucide-react';
import FormInput from '../components/forms/FormInput';
import ErrorMessage from '../components/common/ErrorMessage';
import { useAuth } from '../hooks/useAuth';
import { useToast } from '../hooks/useToast';
import { IS_MOCK_API } from '../services/api';
import { DEMO_CREDENTIALS } from '../services/mockAdapter';
import { extractApiErrorMessage } from '../utils/formatters';

export default function Login() {
  const { login } = useAuth();
  const toast = useToast();
  const navigate = useNavigate();
  const location = useLocation();

  const [showPassword, setShowPassword] = useState(false);
  const [apiError, setApiError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm({
    defaultValues: {
      email: '',
      password: '',
    },
  });

  const redirectPath = location.state?.from?.pathname || '/dashboard';

  async function onSubmit(values) {
    setApiError('');
    setIsSubmitting(true);
    try {
      const loggedInUser = await login({
        email: values.email.trim(),
        password: values.password,
      });
      toast?.success(`Welcome back, ${loggedInUser.name}.`, 'Signed In');
      navigate(redirectPath, { replace: true });
    } catch (error) {
      setApiError(
        extractApiErrorMessage(error, 'Invalid credentials. Please try again.')
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  function handleFillDemo() {
    setValue('email', DEMO_CREDENTIALS.email, { shouldValidate: true });
    setValue('password', DEMO_CREDENTIALS.password, { shouldValidate: true });
    setApiError('');
  }

  return (
    <div className="flex min-h-screen flex-col bg-slate-50 lg:flex-row">
      {/* Left Brand Panel */}
      <div className="flex flex-col justify-between bg-navy-900 px-8 py-10 text-white lg:w-[44%] lg:px-14 lg:py-14">
        <div>
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-teal-600 text-white">
              <Factory className="h-6 w-6" aria-hidden="true" />
            </div>
            <div>
              <span className="text-lg font-bold tracking-tight">SuratTex Mills</span>
              <p className="text-xs text-slate-400">GIDC Pandesara, Surat, Gujarat</p>
            </div>
          </div>

          <div className="mt-12 max-w-md lg:mt-20">
            <p className="text-xs font-semibold uppercase tracking-widest text-teal-400">
              Enterprise B2B Portal
            </p>
            <h1 className="mt-3 text-3xl font-bold leading-tight tracking-tight sm:text-4xl">
              Streamlined Fabric Inquiries, Samples & Order Tracking
            </h1>
            <p className="mt-4 text-sm leading-relaxed text-slate-300">
              Access real-time production review milestones, submit technical fabric specifications, and track your weaving & dyeing requests directly with our Surat manufacturing unit.
            </p>
          </div>
        </div>

        <div className="mt-10 flex items-center gap-3 border-t border-navy-800 pt-6 text-xs text-slate-400">
          <ShieldCheck className="h-4 w-4 shrink-0 text-teal-400" aria-hidden="true" />
          <span>Authenticated B2B Customer Workspace • ISO 9001 & OEKO-TEX Certified Unit</span>
        </div>
      </div>

      {/* Right Login Form Panel */}
      <div className="flex flex-1 items-center justify-center px-4 py-10 sm:px-8">
        <div className="w-full max-w-md">
          <div className="rounded-2xl border border-slate-200 bg-white p-7 shadow-sm sm:p-9">
            <div className="mb-6">
              <h2 className="text-2xl font-bold text-slate-900">Sign in to your account</h2>
              <p className="mt-1.5 text-sm text-slate-500">
                Enter your registered business email and password to continue.
              </p>
            </div>

            {apiError ? (
              <ErrorMessage
                title="Authentication Error"
                message={apiError}
                className="mb-5"
              />
            ) : null}

            <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-5">
              <FormInput
                label="Business Email"
                type="email"
                autoComplete="email"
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

              <div>
                <FormInput
                  label="Password"
                  type={showPassword ? 'text' : 'password'}
                  autoComplete="current-password"
                  placeholder="Enter your password"
                  required
                  error={errors.password?.message}
                  rightElement={
                    <button
                      type="button"
                      onClick={() => setShowPassword((prev) => !prev)}
                      className="rounded p-1 text-slate-400 transition hover:text-slate-700 focus:outline-none focus:ring-2 focus:ring-teal-500"
                      aria-label={showPassword ? 'Hide password' : 'Show password'}
                    >
                      {showPassword ? (
                        <EyeOff className="h-4 w-4" aria-hidden="true" />
                      ) : (
                        <Eye className="h-4 w-4" aria-hidden="true" />
                      )}
                    </button>
                  }
                  {...register('password', {
                    required: 'Password is required.',
                    minLength: {
                      value: 6,
                      message: 'Password must be at least 6 characters.',
                    },
                  })}
                />

                <div className="mt-2 flex justify-end">
                  <Link
                    to="/forgot-password"
                    className="text-xs font-semibold text-teal-700 hover:text-teal-800"
                  >
                    Forgot password?
                  </Link>
                </div>
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="flex w-full items-center justify-center gap-2 rounded-lg bg-navy-900 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-navy-800 focus:outline-none focus:ring-2 focus:ring-navy-700 focus:ring-offset-2 disabled:opacity-60"
              >
                <Lock className="h-4 w-4" aria-hidden="true" />
                {isSubmitting ? 'Signing in...' : 'Sign In'}
              </button>
            </form>

            {IS_MOCK_API ? (
              <div className="mt-6 rounded-xl border border-teal-200 bg-teal-50/70 p-4 text-xs text-slate-700">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-semibold text-teal-900">
                    Local Demo Mode Active
                  </span>
                  <button
                    type="button"
                    onClick={handleFillDemo}
                    className="rounded-md bg-teal-700 px-2.5 py-1 text-[11px] font-semibold text-white transition hover:bg-teal-800"
                  >
                    Use Demo Account
                  </button>
                </div>
                <p className="mt-1.5 text-slate-600">
                  Email: <code className="font-mono text-slate-800">{DEMO_CREDENTIALS.email}</code>
                </p>
                <p className="text-slate-600">
                  Password: <code className="font-mono text-slate-800">{DEMO_CREDENTIALS.password}</code>
                </p>
              </div>
            ) : null}
          </div>
        </div>
      </div>
    </div>
  );
}
