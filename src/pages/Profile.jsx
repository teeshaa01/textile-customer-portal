import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { Building2, CheckCircle2, Edit3, Mail, Phone, Shield, User, Save, X } from 'lucide-react';
import FormInput from '../components/forms/FormInput';
import ErrorMessage from '../components/common/ErrorMessage';
import { useAuth } from '../hooks/useAuth';
import { useToast } from '../hooks/useToast';
import authService from '../services/authService';
import { extractApiErrorMessage, formatDate } from '../utils/formatters';

export default function Profile() {
  const { user, updateUser } = useAuth();
  const toast = useToast();

  const [isEditing, setIsEditing] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [apiError, setApiError] = useState('');

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    values: {
      name: user?.name || '',
      companyName: user?.companyName || '',
      phone: user?.phone || '',
      gstNumber: user?.gstNumber || '',
      address: user?.address || '',
    },
  });

  function handleCancelEdit() {
    reset({
      name: user?.name || '',
      companyName: user?.companyName || '',
      phone: user?.phone || '',
      gstNumber: user?.gstNumber || '',
      address: user?.address || '',
    });
    setApiError('');
    setIsEditing(false);
  }

  async function onSubmit(values) {
    setApiError('');
    setIsSaving(true);
    try {
      const res = await authService.updateProfile(values);
      const updatedUser = res.user || { ...user, ...values };
      updateUser(updatedUser);
      setIsEditing(false);
      toast?.success(
        res?.message || 'Your customer profile has been updated.',
        'Profile Updated'
      );
    } catch (error) {
      setApiError(
        extractApiErrorMessage(error, 'Failed to update customer profile.')
      );
    } finally {
      setIsSaving(false);
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Customer Profile</h1>
          <p className="mt-1 text-sm text-slate-500">
            Manage your business contact information and view B2B account details.
          </p>
        </div>

        {!isEditing ? (
          <button
            type="button"
            onClick={() => setIsEditing(true)}
            className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-navy-900 shadow-sm transition hover:bg-slate-50"
          >
            <Edit3 className="h-4 w-4" />
            Edit Profile
          </button>
        ) : null}
      </div>

      {apiError ? (
        <ErrorMessage title="Update Failed" message={apiError} />
      ) : null}

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {/* Account Overview Card */}
        <section className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="flex items-center gap-4">
            <div className="flex h-14 w-14 items-center justify-center rounded-full bg-navy-900 text-xl font-bold text-white">
              {user?.name ? user.name.charAt(0).toUpperCase() : 'C'}
            </div>
            <div className="min-w-0">
              <h2 className="truncate text-lg font-bold text-slate-900">
                {user?.name || 'Customer'}
              </h2>
              <p className="truncate text-sm text-slate-500">{user?.companyName || '—'}</p>
            </div>
          </div>

          <dl className="mt-6 space-y-3 border-t border-slate-100 pt-5 text-sm">
            <div className="flex items-center justify-between">
              <dt className="text-slate-500">Account ID</dt>
              <dd className="font-mono text-xs font-semibold text-navy-900">
                {user?.customerId || user?.id || '—'}
              </dd>
            </div>
            <div className="flex items-center justify-between">
              <dt className="text-slate-500">Account Status</dt>
              <dd className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-0.5 text-xs font-semibold text-emerald-700">
                <CheckCircle2 className="h-3.5 w-3.5" />
                {user?.accountStatus || 'Active'}
              </dd>
            </div>
            <div className="flex items-center justify-between">
              <dt className="text-slate-500">Account Tier</dt>
              <dd className="font-medium text-slate-900">
                {user?.accountTier || 'B2B Trade'}
              </dd>
            </div>
            <div className="flex items-center justify-between">
              <dt className="text-slate-500">Member Since</dt>
              <dd className="font-medium text-slate-900">
                {formatDate(user?.createdAt)}
              </dd>
            </div>
          </dl>
        </section>

        {/* Contact & Business Details / Edit Form */}
        <section className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm lg:col-span-2">
          <div className="mb-5 flex items-center gap-2 border-b border-slate-100 pb-4">
            <Shield className="h-5 w-5 text-teal-600" aria-hidden="true" />
            <h2 className="text-base font-semibold text-slate-900">
              Business & Contact Information
            </h2>
          </div>

          {isEditing ? (
            <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-4">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <FormInput
                  label="Customer Name"
                  required
                  error={errors.name?.message}
                  {...register('name', { required: 'Customer name is required.' })}
                />
                <FormInput
                  label="Company Name"
                  required
                  error={errors.companyName?.message}
                  {...register('companyName', {
                    required: 'Company name is required.',
                  })}
                />
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <FormInput
                  label="Phone Number"
                  required
                  error={errors.phone?.message}
                  {...register('phone', { required: 'Phone number is required.' })}
                />
                <FormInput
                  label="GST Number"
                  placeholder="e.g. 24AAAAA0000A1Z5"
                  {...register('gstNumber')}
                />
              </div>

              <FormInput
                label="Email Address"
                value={user?.email || ''}
                disabled
                helperText="Primary login email is managed by SuratTex account administration."
              />

              <FormInput
                label="Registered Business Address"
                multiline
                rows={3}
                {...register('address')}
              />

              <div className="flex items-center justify-end gap-3 border-t border-slate-100 pt-4">
                <button
                  type="button"
                  onClick={handleCancelEdit}
                  disabled={isSaving}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
                >
                  <X className="h-4 w-4" />
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isSaving}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-teal-600 px-5 py-2 text-sm font-semibold text-white transition hover:bg-teal-700 disabled:opacity-60"
                >
                  <Save className="h-4 w-4" />
                  {isSaving ? 'Saving...' : 'Save Changes'}
                </button>
              </div>
            </form>
          ) : (
            <dl className="grid grid-cols-1 gap-5 text-sm sm:grid-cols-2">
              <div className="rounded-lg bg-slate-50 p-4">
                <dt className="flex items-center gap-1.5 text-xs font-medium text-slate-500">
                  <User className="h-3.5 w-3.5" />
                  Customer Name
                </dt>
                <dd className="mt-1.5 font-semibold text-slate-900">{user?.name || '—'}</dd>
              </div>

              <div className="rounded-lg bg-slate-50 p-4">
                <dt className="flex items-center gap-1.5 text-xs font-medium text-slate-500">
                  <Mail className="h-3.5 w-3.5" />
                  Email Address
                </dt>
                <dd className="mt-1.5 font-semibold text-slate-900">{user?.email || '—'}</dd>
              </div>

              <div className="rounded-lg bg-slate-50 p-4">
                <dt className="flex items-center gap-1.5 text-xs font-medium text-slate-500">
                  <Building2 className="h-3.5 w-3.5" />
                  Company Name
                </dt>
                <dd className="mt-1.5 font-semibold text-slate-900">
                  {user?.companyName || '—'}
                </dd>
              </div>

              <div className="rounded-lg bg-slate-50 p-4">
                <dt className="flex items-center gap-1.5 text-xs font-medium text-slate-500">
                  <Phone className="h-3.5 w-3.5" />
                  Phone Number
                </dt>
                <dd className="mt-1.5 font-semibold text-slate-900">{user?.phone || '—'}</dd>
              </div>

              <div className="rounded-lg bg-slate-50 p-4">
                <dt className="text-xs font-medium text-slate-500">GST Identification</dt>
                <dd className="mt-1.5 font-mono font-semibold text-slate-900">
                  {user?.gstNumber || 'Not Provided'}
                </dd>
              </div>

              <div className="rounded-lg bg-slate-50 p-4">
                <dt className="text-xs font-medium text-slate-500">Plant / Trade Region</dt>
                <dd className="mt-1.5 font-semibold text-slate-900">
                  {user?.city || 'Surat, Gujarat'}
                </dd>
              </div>

              <div className="rounded-lg bg-slate-50 p-4 sm:col-span-2">
                <dt className="text-xs font-medium text-slate-500">Registered Address</dt>
                <dd className="mt-1.5 text-slate-800">{user?.address || '—'}</dd>
              </div>
            </dl>
          )}
        </section>
      </div>
    </div>
  );
}
