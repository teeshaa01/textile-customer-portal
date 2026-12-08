import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import MultiStepForm from '../components/forms/MultiStepForm';
import { useAuth } from '../hooks/useAuth';
import { useToast } from '../hooks/useToast';
import requestService from '../services/requestService';
import { extractApiErrorMessage } from '../utils/formatters';

export default function CreateRequest() {
  const { user } = useAuth();
  const toast = useToast();
  const navigate = useNavigate();

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');

  async function handleSubmitRequest(payload) {
    setSubmitError('');
    setIsSubmitting(true);
    try {
      const res = await requestService.createRequest(payload);
      const created = res.request || res.data || res;
      const targetId = created?.requestId || created?.id;

      toast?.success(
        res?.message || `Request ${targetId || ''} submitted successfully.`,
        'Request Submitted'
      );

      if (targetId) {
        navigate(`/requests/${encodeURIComponent(targetId)}`, { replace: true });
      } else {
        navigate('/requests', { replace: true });
      }
    } catch (error) {
      setSubmitError(
        extractApiErrorMessage(
          error,
          'Unable to submit your request. Please verify your entries and try again.'
        )
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <Link
            to="/requests"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 transition hover:text-navy-900"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back to Requests
          </Link>
          <h1 className="mt-1.5 text-2xl font-bold text-slate-900">
            Submit New Textile Request
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Complete the 4-step workflow to log a product inquiry, sample request, order change, or quality ticket.
          </p>
        </div>
      </div>

      <MultiStepForm
        user={user}
        onSubmitRequest={handleSubmitRequest}
        isSubmitting={isSubmitting}
        submitError={submitError}
      />
    </div>
  );
}
