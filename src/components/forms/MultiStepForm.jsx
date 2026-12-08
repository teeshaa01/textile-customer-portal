import { useState } from 'react';
import { useForm } from 'react-hook-form';
import {
  Check,
  ChevronLeft,
  ChevronRight,
  UploadCloud,
  FileText,
  Trash2,
  Edit2,
  Send,
} from 'lucide-react';
import FormInput from './FormInput';
import FormSelect from './FormSelect';
import ErrorMessage from '../common/ErrorMessage';
import {
  ACCEPTED_FILE_TYPES,
  FABRIC_TYPES,
  MAX_FILES_COUNT,
  MAX_FILE_SIZE_MB,
  MEASUREMENT_UNITS,
  REQUEST_TYPES,
} from '../../utils/constants';
import { formatDate, formatFileSize } from '../../utils/formatters';

const STEPS = [
  { id: 1, title: 'Request Information', fields: ['requestType', 'subject', 'description'] },
  {
    id: 2,
    title: 'Product Information',
    fields: ['productName', 'fabricType', 'quantity', 'unit', 'requiredDeliveryDate'],
  },
  {
    id: 3,
    title: 'Additional Information',
    fields: ['contactName', 'contactPhone', 'contactEmail'],
  },
  { id: 4, title: 'Review & Submit', fields: [] },
];

export default function MultiStepForm({
  user,
  onSubmitRequest,
  isSubmitting = false,
  submitError = '',
}) {
  const [currentStep, setCurrentStep] = useState(1);
  const [attachedFiles, setAttachedFiles] = useState([]);
  const [fileError, setFileError] = useState('');

  const {
    register,
    handleSubmit,
    trigger,
    getValues,
    formState: { errors },
  } = useForm({
    mode: 'onTouched',
    defaultValues: {
      requestType: '',
      subject: '',
      description: '',
      productName: '',
      fabricType: '',
      quantity: '',
      unit: 'Meters',
      requiredDeliveryDate: '',
      additionalNotes: '',
      contactName: user?.name || '',
      contactPhone: user?.phone || '',
      contactEmail: user?.email || '',
    },
  });

  const todayStr = new Date().toISOString().split('T')[0];

  async function handleNext() {
    const stepConfig = STEPS.find((s) => s.id === currentStep);
    if (!stepConfig) return;

    const isStepValid = await trigger(stepConfig.fields);
    if (!isStepValid) return;

    setCurrentStep((prev) => Math.min(STEPS.length, prev + 1));
  }

  function handlePrevious() {
    setCurrentStep((prev) => Math.max(1, prev - 1));
  }

  function handleFileChange(event) {
    setFileError('');
    const selected = Array.from(event.target.files || []);
    if (!selected.length) return;

    const nextFiles = [...attachedFiles];
    for (const file of selected) {
      if (nextFiles.length >= MAX_FILES_COUNT) {
        setFileError(`You can attach up to ${MAX_FILES_COUNT} supporting documents.`);
        break;
      }
      if (file.size > MAX_FILE_SIZE_MB * 1024 * 1024) {
        setFileError(`"${file.name}" exceeds the ${MAX_FILE_SIZE_MB} MB file size limit.`);
        continue;
      }
      const duplicate = nextFiles.some(
        (existing) => existing.name === file.name && existing.size === file.size
      );
      if (!duplicate) {
        nextFiles.push(file);
      }
    }

    setAttachedFiles(nextFiles);
    event.target.value = '';
  }

  function handleRemoveFile(index) {
    setFileError('');
    setAttachedFiles((prev) => prev.filter((_, i) => i !== index));
  }

  function onValidSubmit(values) {
    const payload = {
      requestType: values.requestType,
      subject: values.subject.trim(),
      description: values.description.trim(),
      product: {
        productName: values.productName.trim(),
        fabricType: values.fabricType,
        quantity: Number(values.quantity),
        unit: values.unit,
        requiredDeliveryDate: values.requiredDeliveryDate,
      },
      additionalNotes: values.additionalNotes?.trim() || '',
      contactInfo: {
        contactName: values.contactName.trim(),
        contactPhone: values.contactPhone.trim(),
        contactEmail: values.contactEmail.trim(),
      },
      files: attachedFiles,
    };

    onSubmitRequest(payload);
  }

  const values = getValues();

  return (
    <div className="space-y-6">
      {/* Step indicator / progress bar */}
      <nav aria-label="Form progress" className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
        <ol className="grid grid-cols-1 gap-4 sm:grid-cols-4">
          {STEPS.map((step) => {
            const isCompleted = currentStep > step.id;
            const isCurrent = currentStep === step.id;
            return (
              <li key={step.id} className="flex items-center gap-3">
                <div
                  className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border text-xs font-bold transition ${
                    isCompleted
                      ? 'border-emerald-600 bg-emerald-600 text-white'
                      : isCurrent
                      ? 'border-navy-900 bg-navy-900 text-white ring-4 ring-navy-100'
                      : 'border-slate-300 bg-slate-50 text-slate-500'
                  }`}
                >
                  {isCompleted ? <Check className="h-4 w-4" aria-hidden="true" /> : step.id}
                </div>
                <div className="min-w-0">
                  <p className="text-[11px] font-medium uppercase tracking-wider text-slate-400">
                    Step {step.id} of {STEPS.length}
                  </p>
                  <p
                    className={`truncate text-sm font-semibold ${
                      isCurrent
                        ? 'text-navy-900'
                        : isCompleted
                        ? 'text-slate-800'
                        : 'text-slate-500'
                    }`}
                  >
                    {step.title}
                  </p>
                </div>
              </li>
            );
          })}
        </ol>
        <div className="mt-4 h-1.5 w-full overflow-hidden rounded-full bg-slate-100">
          <div
            className="h-full rounded-full bg-teal-600 transition-all duration-300"
            style={{ width: `${(currentStep / STEPS.length) * 100}%` }}
          />
        </div>
      </nav>

      {submitError ? (
        <ErrorMessage title="Submission Failed" message={submitError} />
      ) : null}

      {/* Form body */}
      <form
        onSubmit={handleSubmit(onValidSubmit)}
        noValidate
        className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8"
      >
        {/* Step 1: Request Information */}
        {currentStep === 1 ? (
          <div className="space-y-5">
            <div>
              <h2 className="text-lg font-semibold text-slate-900">Request Information</h2>
              <p className="mt-1 text-sm text-slate-500">
                Select the category and describe your manufacturing or service requirement.
              </p>
            </div>

            <FormSelect
              label="Request Type"
              required
              options={REQUEST_TYPES}
              placeholder="Select request type"
              error={errors.requestType?.message}
              {...register('requestType', {
                required: 'Please select a request type.',
              })}
            />

            <FormInput
              label="Subject"
              required
              placeholder="e.g., 60s Combed Cotton Poplin Lab-Dip Swatches"
              error={errors.subject?.message}
              {...register('subject', {
                required: 'Subject is required.',
                minLength: {
                  value: 5,
                  message: 'Subject must be at least 5 characters.',
                },
              })}
            />

            <FormInput
              label="Description"
              required
              multiline
              rows={5}
              placeholder="Provide shade specs, GSM, finish requirements, order reference, or issue details..."
              error={errors.description?.message}
              {...register('description', {
                required: 'Description is required.',
                minLength: {
                  value: 15,
                  message: 'Please provide at least 15 characters describing your request.',
                },
              })}
            />
          </div>
        ) : null}

        {/* Step 2: Product Information */}
        {currentStep === 2 ? (
          <div className="space-y-5">
            <div>
              <h2 className="text-lg font-semibold text-slate-900">Product Information</h2>
              <p className="mt-1 text-sm text-slate-500">
                Specify the fabric construction, quantity, and target delivery schedule.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <FormInput
                label="Product Name"
                required
                placeholder="e.g., 60s Combed Cotton Poplin (58&quot; Width)"
                error={errors.productName?.message}
                {...register('productName', {
                  required: 'Product name is required.',
                })}
              />

              <FormSelect
                label="Fabric Type"
                required
                options={FABRIC_TYPES}
                placeholder="Select fabric type"
                error={errors.fabricType?.message}
                {...register('fabricType', {
                  required: 'Please select a fabric type.',
                })}
              />
            </div>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
              <FormInput
                label="Quantity"
                type="number"
                min="1"
                step="any"
                required
                placeholder="e.g., 500"
                error={errors.quantity?.message}
                {...register('quantity', {
                  required: 'Quantity is required.',
                  validate: (val) =>
                    Number(val) > 0 || 'Quantity must be greater than zero.',
                })}
              />

              <FormSelect
                label="Unit of Measurement"
                required
                options={MEASUREMENT_UNITS}
                placeholder="Select unit"
                error={errors.unit?.message}
                {...register('unit', {
                  required: 'Unit of measurement is required.',
                })}
              />

              <FormInput
                label="Required Delivery Date"
                type="date"
                min={todayStr}
                required
                error={errors.requiredDeliveryDate?.message}
                {...register('requiredDeliveryDate', {
                  required: 'Required delivery date is required.',
                })}
              />
            </div>
          </div>
        ) : null}

        {/* Step 3: Additional Information */}
        {currentStep === 3 ? (
          <div className="space-y-6">
            <div>
              <h2 className="text-lg font-semibold text-slate-900">
                Additional Information & Contact
              </h2>
              <p className="mt-1 text-sm text-slate-500">
                Attach technical specification sheets, shade cards, or PO amendments, and confirm point-of-contact details.
              </p>
            </div>

            <div>
              <label className="mb-1.5 block text-sm font-medium text-slate-700">
                Supporting Documents (Optional)
              </label>
              <label
                htmlFor="supporting-documents"
                className="flex cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-slate-300 bg-slate-50 px-6 py-6 text-center transition hover:border-teal-500 hover:bg-teal-50/30"
              >
                <UploadCloud className="h-8 w-8 text-slate-400" aria-hidden="true" />
                <span className="mt-2 text-sm font-medium text-slate-700">
                  Click to upload technical files or shade cards
                </span>
                <span className="mt-1 text-xs text-slate-500">
                  PDF, DOC, XLSX, CSV, PNG or JPG up to {MAX_FILE_SIZE_MB} MB each (max {MAX_FILES_COUNT} files)
                </span>
                <input
                  id="supporting-documents"
                  type="file"
                  multiple
                  accept={ACCEPTED_FILE_TYPES}
                  onChange={handleFileChange}
                  className="sr-only"
                />
              </label>

              {fileError ? (
                <p role="alert" className="mt-2 text-xs font-medium text-rose-600">
                  {fileError}
                </p>
              ) : null}

              {attachedFiles.length > 0 ? (
                <ul className="mt-3 divide-y divide-slate-200 rounded-lg border border-slate-200 bg-white">
                  {attachedFiles.map((file, idx) => (
                    <li
                      key={`${file.name}-${idx}`}
                      className="flex items-center justify-between px-4 py-2.5 text-sm"
                    >
                      <div className="flex items-center gap-2.5 overflow-hidden">
                        <FileText className="h-4 w-4 shrink-0 text-teal-600" aria-hidden="true" />
                        <span className="truncate font-medium text-slate-700">{file.name}</span>
                        <span className="shrink-0 text-xs text-slate-400">
                          ({formatFileSize(file.size)})
                        </span>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleRemoveFile(idx)}
                        className="rounded p-1 text-slate-400 transition hover:bg-rose-50 hover:text-rose-600"
                        aria-label={`Remove ${file.name}`}
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </li>
                  ))}
                </ul>
              ) : null}
            </div>

            <FormInput
              label="Additional Notes"
              multiline
              rows={3}
              placeholder="Packaging instructions, transport preference, lab report requirements..."
              {...register('additionalNotes')}
            />

            <div className="border-t border-slate-200 pt-5">
              <h3 className="mb-4 text-sm font-semibold text-slate-900">
                Point of Contact Information
              </h3>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                <FormInput
                  label="Contact Person"
                  required
                  error={errors.contactName?.message}
                  {...register('contactName', {
                    required: 'Contact person name is required.',
                  })}
                />

                <FormInput
                  label="Phone Number"
                  required
                  error={errors.contactPhone?.message}
                  {...register('contactPhone', {
                    required: 'Contact phone number is required.',
                  })}
                />

                <FormInput
                  label="Contact Email"
                  type="email"
                  required
                  error={errors.contactEmail?.message}
                  {...register('contactEmail', {
                    required: 'Contact email is required.',
                    pattern: {
                      value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                      message: 'Enter a valid email address.',
                    },
                  })}
                />
              </div>
            </div>
          </div>
        ) : null}

        {/* Step 4: Review and Submit */}
        {currentStep === 4 ? (
          <div className="space-y-6">
            <div>
              <h2 className="text-lg font-semibold text-slate-900">Review & Submit</h2>
              <p className="mt-1 text-sm text-slate-500">
                Verify all specifications before submitting your request to SuratTex Mills.
              </p>
            </div>

            <div className="space-y-4">
              {/* Review Section 1 */}
              <div className="rounded-lg border border-slate-200 bg-slate-50/70 p-4">
                <div className="mb-3 flex items-center justify-between">
                  <h3 className="text-sm font-semibold text-navy-900">1. Request Information</h3>
                  <button
                    type="button"
                    onClick={() => setCurrentStep(1)}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-teal-700 hover:text-teal-800"
                  >
                    <Edit2 className="h-3.5 w-3.5" />
                    Edit
                  </button>
                </div>
                <dl className="grid grid-cols-1 gap-3 text-sm sm:grid-cols-2">
                  <div>
                    <dt className="text-xs text-slate-500">Request Type</dt>
                    <dd className="font-medium text-slate-900">{values.requestType}</dd>
                  </div>
                  <div>
                    <dt className="text-xs text-slate-500">Subject</dt>
                    <dd className="font-medium text-slate-900">{values.subject}</dd>
                  </div>
                  <div className="sm:col-span-2">
                    <dt className="text-xs text-slate-500">Description</dt>
                    <dd className="mt-0.5 whitespace-pre-line text-slate-700">
                      {values.description}
                    </dd>
                  </div>
                </dl>
              </div>

              {/* Review Section 2 */}
              <div className="rounded-lg border border-slate-200 bg-slate-50/70 p-4">
                <div className="mb-3 flex items-center justify-between">
                  <h3 className="text-sm font-semibold text-navy-900">2. Product Information</h3>
                  <button
                    type="button"
                    onClick={() => setCurrentStep(2)}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-teal-700 hover:text-teal-800"
                  >
                    <Edit2 className="h-3.5 w-3.5" />
                    Edit
                  </button>
                </div>
                <dl className="grid grid-cols-1 gap-3 text-sm sm:grid-cols-3">
                  <div>
                    <dt className="text-xs text-slate-500">Product Name</dt>
                    <dd className="font-medium text-slate-900">{values.productName}</dd>
                  </div>
                  <div>
                    <dt className="text-xs text-slate-500">Fabric Type</dt>
                    <dd className="font-medium text-slate-900">{values.fabricType}</dd>
                  </div>
                  <div>
                    <dt className="text-xs text-slate-500">Quantity</dt>
                    <dd className="font-medium text-slate-900 tabular-nums">
                      {values.quantity} {values.unit}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-slate-500">Required Delivery Date</dt>
                    <dd className="font-medium text-slate-900">
                      {formatDate(values.requiredDeliveryDate)}
                    </dd>
                  </div>
                </dl>
              </div>

              {/* Review Section 3 */}
              <div className="rounded-lg border border-slate-200 bg-slate-50/70 p-4">
                <div className="mb-3 flex items-center justify-between">
                  <h3 className="text-sm font-semibold text-navy-900">
                    3. Additional & Contact Information
                  </h3>
                  <button
                    type="button"
                    onClick={() => setCurrentStep(3)}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-teal-700 hover:text-teal-800"
                  >
                    <Edit2 className="h-3.5 w-3.5" />
                    Edit
                  </button>
                </div>
                <dl className="grid grid-cols-1 gap-3 text-sm sm:grid-cols-3">
                  <div>
                    <dt className="text-xs text-slate-500">Contact Person</dt>
                    <dd className="font-medium text-slate-900">{values.contactName}</dd>
                  </div>
                  <div>
                    <dt className="text-xs text-slate-500">Phone</dt>
                    <dd className="font-medium text-slate-900">{values.contactPhone}</dd>
                  </div>
                  <div>
                    <dt className="text-xs text-slate-500">Email</dt>
                    <dd className="font-medium text-slate-900">{values.contactEmail}</dd>
                  </div>
                  <div className="sm:col-span-3">
                    <dt className="text-xs text-slate-500">Additional Notes</dt>
                    <dd className="text-slate-700">
                      {values.additionalNotes?.trim() || 'No additional notes provided.'}
                    </dd>
                  </div>
                  <div className="sm:col-span-3">
                    <dt className="text-xs text-slate-500">Attached Documents</dt>
                    <dd className="mt-1 text-slate-700">
                      {attachedFiles.length > 0 ? (
                        <ul className="list-inside list-disc space-y-0.5 text-sm">
                          {attachedFiles.map((f, idx) => (
                            <li key={`${f.name}-${idx}`}>
                              {f.name} ({formatFileSize(f.size)})
                            </li>
                          ))}
                        </ul>
                      ) : (
                        'No documents attached.'
                      )}
                    </dd>
                  </div>
                </dl>
              </div>
            </div>
          </div>
        ) : null}

        {/* Navigation Footer */}
        <div className="mt-8 flex items-center justify-between border-t border-slate-200 pt-5">
          {currentStep > 1 ? (
            <button
              type="button"
              onClick={handlePrevious}
              disabled={isSubmitting}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 transition hover:bg-slate-50 disabled:opacity-50"
            >
              <ChevronLeft className="h-4 w-4" />
              Previous
            </button>
          ) : (
            <div />
          )}

          {currentStep < STEPS.length ? (
            <button
              type="button"
              onClick={handleNext}
              className="inline-flex items-center gap-1.5 rounded-lg bg-navy-900 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-navy-800 focus:outline-none focus:ring-2 focus:ring-navy-700 focus:ring-offset-2"
            >
              Next
              <ChevronRight className="h-4 w-4" />
            </button>
          ) : (
            <button
              type="submit"
              disabled={isSubmitting}
              className="inline-flex items-center gap-2 rounded-lg bg-teal-600 px-6 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-teal-700 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:ring-offset-2 disabled:opacity-60"
            >
              <Send className="h-4 w-4" />
              {isSubmitting ? 'Submitting Request...' : 'Submit Request'}
            </button>
          )}
        </div>
      </form>
    </div>
  );
}
