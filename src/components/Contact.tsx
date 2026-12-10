import { useState, type FormEvent } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  ExternalLink,
  Info,
  Mail,
  Send,
} from 'lucide-react';
import {
  BUDGET_RANGES,
  CONTACT_CONFIG,
  PROJECT_TYPES,
} from '../data/studioData';

interface FormValues {
  fullName: string;
  email: string;
  projectType: string;
  budgetRange: string;
  projectDetails: string;
  honeypot: string;
}

interface FormErrors {
  fullName?: string;
  email?: string;
  projectType?: string;
  projectDetails?: string;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function Contact() {
  const [values, setValues] = useState<FormValues>({
    fullName: '',
    email: '',
    projectType: PROJECT_TYPES[0],
    budgetRange: BUDGET_RANGES[0],
    projectDetails: '',
    honeypot: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>(
    'idle'
  );
  const [feedback, setFeedback] = useState('');

  const isEndpointConfigured = Boolean(CONTACT_CONFIG.formEndpoint);
  const isEmailConfigured = Boolean(CONTACT_CONFIG.email);

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};
    if (!values.fullName.trim() || values.fullName.trim().length < 2) {
      nextErrors.fullName = 'Please enter your full name.';
    }
    if (!values.email.trim() || !EMAIL_REGEX.test(values.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!values.projectType.trim()) {
      nextErrors.projectType = 'Please select a project type.';
    }
    if (
      !values.projectDetails.trim() ||
      values.projectDetails.trim().length < 15
    ) {
      nextErrors.projectDetails =
        'Please share your project details (at least 15 characters).';
    }
    return nextErrors;
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    // Prevent duplicate submissions while in flight
    if (status === 'submitting') return;

    // Honeypot check for automated bots
    if (values.honeypot.trim() !== '') {
      return;
    }

    const validationErrors = validate();
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      setStatus('error');
      setFeedback('Please fix the highlighted fields before submitting.');
      return;
    }

    if (!isEndpointConfigured) {
      setStatus('error');
      setFeedback(
        'Contact delivery is not active yet because no static form endpoint (such as Formspree) has been configured.'
      );
      return;
    }

    setStatus('submitting');
    setFeedback('');

    try {
      const response = await fetch(CONTACT_CONFIG.formEndpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: values.fullName.trim(),
          email: values.email.trim(),
          projectType: values.projectType,
          budgetRange: values.budgetRange,
          message: values.projectDetails.trim(),
          _subject: `New Inquiry: ${values.projectType} — ${values.fullName.trim()}`,
          _gotcha: values.honeypot,
        }),
      });

      const payload = await response.json().catch(() => null);

      if (!response.ok) {
        const apiError =
          payload &&
          Array.isArray(payload.errors) &&
          payload.errors.length > 0 &&
          typeof payload.errors[0]?.message === 'string'
            ? payload.errors[0].message
            : 'The form service could not accept your inquiry right now.';
        throw new Error(apiError);
      }

      setStatus('success');
      setFeedback(
        'Your inquiry has been delivered successfully. Thank you for reaching out to Rahats Studio.'
      );
      setValues({
        fullName: '',
        email: '',
        projectType: PROJECT_TYPES[0],
        budgetRange: BUDGET_RANGES[0],
        projectDetails: '',
        honeypot: '',
      });
    } catch (error) {
      setStatus('error');
      setFeedback(
        error instanceof Error
          ? error.message
          : 'Unable to submit your inquiry right now. Please try again later.'
      );
    }
  };

  const socialChannels = [
    { label: 'LinkedIn', href: CONTACT_CONFIG.linkedin },
    { label: 'GitHub', href: CONTACT_CONFIG.github },
    { label: 'Facebook', href: CONTACT_CONFIG.facebook },
  ];

  return (
    <section id="contact" className="bg-white py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
          {/* Left Column: Direct Email & Social Channels */}
          <div className="lg:col-span-5 flex flex-col justify-between">
            <div>
              <p className="text-xs font-semibold tracking-[0.08em] text-[#0284c7] mb-2">
                CONTACT
              </p>
              <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-[#0f172a] text-balance">
                Let&apos;s Build Something Great Together.
              </h2>
              <p className="mt-4 text-sm sm:text-base text-[#475569] leading-relaxed">
                Share your website goals, application requirements, or redesign
                scope. Every inquiry goes directly through configured studio
                channels.
              </p>

              {/* Email Contact Action */}
              <div className="mt-8 rounded-2xl border border-sky-100 bg-[#f8fafc] p-5">
                <p className="text-xs font-semibold tracking-[0.06em] text-[#0284c7]">
                  EMAIL CONTACT
                </p>
                {isEmailConfigured ? (
                  <div className="mt-2.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <span className="text-sm font-medium text-[#0f172a] break-all">
                      {CONTACT_CONFIG.email}
                    </span>
                    <a
                      href={`mailto:${CONTACT_CONFIG.email}`}
                      className="inline-flex items-center justify-center gap-2 btn-secondary text-[#0f172a] text-xs font-semibold px-3.5 py-2 rounded-xl whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0284c7]"
                    >
                      <Mail className="w-3.5 h-3.5 text-[#0284c7]" aria-hidden="true" />
                      <span>Email Contact</span>
                    </a>
                  </div>
                ) : (
                  <p className="mt-2 text-sm text-[#64748b]">
                    Email address not configured yet. Set{' '}
                    <code className="font-mono-tabular text-xs">
                      VITE_STUDIO_EMAIL
                    </code>{' '}
                    to activate direct email links.
                  </p>
                )}
              </div>

              {/* Social Links */}
              <div className="mt-6 divide-y divide-slate-200/80 border-t border-b border-slate-200/80">
                {socialChannels.map((channel) => (
                  <div
                    key={channel.label}
                    className="py-3.5 flex items-center justify-between gap-4"
                  >
                    <span className="text-sm font-medium text-[#0f172a]">
                      {channel.label}
                    </span>
                    {channel.href ? (
                      <a
                        href={channel.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-sm font-medium text-[#0284c7] hover:text-[#0369a1] truncate max-w-[240px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0284c7] rounded"
                      >
                        <span className="truncate">{channel.href}</span>
                        <ExternalLink className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      </a>
                    ) : (
                      <span className="text-xs text-[#64748b]">
                        Not configured
                      </span>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Project Inquiry Form */}
          <div className="lg:col-span-7">
            <form
              noValidate
              onSubmit={handleSubmit}
              className="studio-card rounded-2xl p-6 sm:p-8"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 pb-5 mb-6 border-b border-slate-100">
                <h3 className="font-display text-lg sm:text-xl font-bold text-[#0f172a]">
                  Project Inquiry Form
                </h3>
                <span
                  className={`text-xs font-medium ${
                    isEndpointConfigured ? 'text-[#0f766e]' : 'text-[#64748b]'
                  }`}
                >
                  {isEndpointConfigured
                    ? 'Form delivery active'
                    : 'Delivery endpoint pending'}
                </span>
              </div>

              {/* Honest Inactive Delivery Notice */}
              {!isEndpointConfigured && (
                <div
                  role="note"
                  className="mb-6 rounded-xl bg-sky-50/70 border border-sky-200/80 px-4 py-3.5 flex items-start gap-3 text-xs sm:text-sm text-[#0c4a6e]"
                >
                  <Info
                    className="w-4 h-4 shrink-0 mt-0.5 text-[#0284c7]"
                    aria-hidden="true"
                  />
                  <p className="leading-relaxed">
                    Contact delivery is not active yet. Configure{' '}
                    <code className="font-mono-tabular text-xs">
                      VITE_FORMSPREE_ENDPOINT
                    </code>{' '}
                    in <code className="font-mono-tabular text-xs">.env</code>{' '}
                    (or <code className="font-mono-tabular text-xs">CONTACT_CONFIG.formEndpoint</code>{' '}
                    in <code className="font-mono-tabular text-xs">src/data/studioData.ts</code>)
                    to receive live form submissions.
                  </p>
                </div>
              )}

              {/* Honeypot anti-spam field */}
              <div
                aria-hidden="true"
                className="absolute -left-[9999px] w-px h-px overflow-hidden"
              >
                <label htmlFor="contact-company-website">Leave blank</label>
                <input
                  id="contact-company-website"
                  name="_gotcha"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={values.honeypot}
                  onChange={(e) =>
                    setValues((prev) => ({ ...prev, honeypot: e.target.value }))
                  }
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
                <div>
                  <label
                    htmlFor="contact-full-name"
                    className="block text-xs sm:text-sm font-medium text-[#0f172a] mb-1.5"
                  >
                    Full Name
                  </label>
                  <input
                    id="contact-full-name"
                    name="fullName"
                    type="text"
                    autoComplete="name"
                    required
                    value={values.fullName}
                    onChange={(e) => {
                      setValues((prev) => ({
                        ...prev,
                        fullName: e.target.value,
                      }));
                      if (errors.fullName)
                        setErrors((prev) => ({ ...prev, fullName: undefined }));
                    }}
                    aria-invalid={Boolean(errors.fullName)}
                    aria-describedby={
                      errors.fullName ? 'contact-full-name-error' : undefined
                    }
                    placeholder="Your full name"
                    className={`w-full rounded-xl bg-white px-4 py-2.5 text-sm text-[#0f172a] placeholder:text-[#94a3b8] border transition-colors focus:outline-none focus:ring-2 focus:ring-[#0284c7]/25 ${
                      errors.fullName
                        ? 'border-[#dc2626]'
                        : 'border-slate-200 focus:border-[#0284c7]'
                    }`}
                  />
                  {errors.fullName && (
                    <p
                      id="contact-full-name-error"
                      className="mt-1.5 text-xs text-[#dc2626]"
                    >
                      {errors.fullName}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-xs sm:text-sm font-medium text-[#0f172a] mb-1.5"
                  >
                    Email Address
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    required
                    value={values.email}
                    onChange={(e) => {
                      setValues((prev) => ({ ...prev, email: e.target.value }));
                      if (errors.email)
                        setErrors((prev) => ({ ...prev, email: undefined }));
                    }}
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={
                      errors.email ? 'contact-email-error' : undefined
                    }
                    placeholder="you@example.com"
                    className={`w-full rounded-xl bg-white px-4 py-2.5 text-sm text-[#0f172a] placeholder:text-[#94a3b8] border transition-colors focus:outline-none focus:ring-2 focus:ring-[#0284c7]/25 ${
                      errors.email
                        ? 'border-[#dc2626]'
                        : 'border-slate-200 focus:border-[#0284c7]'
                    }`}
                  />
                  {errors.email && (
                    <p
                      id="contact-email-error"
                      className="mt-1.5 text-xs text-[#dc2626]"
                    >
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              <div className="mt-4 sm:mt-5 grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
                <div>
                  <label
                    htmlFor="contact-project-type"
                    className="block text-xs sm:text-sm font-medium text-[#0f172a] mb-1.5"
                  >
                    Project Type
                  </label>
                  <select
                    id="contact-project-type"
                    name="projectType"
                    value={values.projectType}
                    onChange={(e) => {
                      setValues((prev) => ({
                        ...prev,
                        projectType: e.target.value,
                      }));
                      if (errors.projectType)
                        setErrors((prev) => ({
                          ...prev,
                          projectType: undefined,
                        }));
                    }}
                    aria-invalid={Boolean(errors.projectType)}
                    className="w-full rounded-xl bg-white px-4 py-2.5 text-sm text-[#0f172a] border border-slate-200 transition-colors focus:outline-none focus:border-[#0284c7] focus:ring-2 focus:ring-[#0284c7]/25"
                  >
                    {PROJECT_TYPES.map((type) => (
                      <option key={type} value={type}>
                        {type}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="contact-budget-range"
                    className="block text-xs sm:text-sm font-medium text-[#0f172a] mb-1.5"
                  >
                    Budget Range <span className="text-[#64748b] font-normal">(Optional)</span>
                  </label>
                  <select
                    id="contact-budget-range"
                    name="budgetRange"
                    value={values.budgetRange}
                    onChange={(e) =>
                      setValues((prev) => ({
                        ...prev,
                        budgetRange: e.target.value,
                      }))
                    }
                    className="w-full rounded-xl bg-white px-4 py-2.5 text-sm text-[#0f172a] border border-slate-200 transition-colors focus:outline-none focus:border-[#0284c7] focus:ring-2 focus:ring-[#0284c7]/25"
                  >
                    {BUDGET_RANGES.map((range) => (
                      <option key={range} value={range}>
                        {range}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="mt-4 sm:mt-5">
                <label
                  htmlFor="contact-project-details"
                  className="block text-xs sm:text-sm font-medium text-[#0f172a] mb-1.5"
                >
                  Project Details
                </label>
                <textarea
                  id="contact-project-details"
                  name="projectDetails"
                  rows={5}
                  required
                  value={values.projectDetails}
                  onChange={(e) => {
                    setValues((prev) => ({
                      ...prev,
                      projectDetails: e.target.value,
                    }));
                    if (errors.projectDetails)
                      setErrors((prev) => ({
                        ...prev,
                        projectDetails: undefined,
                      }));
                  }}
                  aria-invalid={Boolean(errors.projectDetails)}
                  aria-describedby={
                    errors.projectDetails
                      ? 'contact-project-details-error'
                      : undefined
                  }
                  placeholder="Describe your website goals, core features, and target timeline."
                  className={`w-full rounded-xl bg-white px-4 py-3 text-sm text-[#0f172a] placeholder:text-[#94a3b8] border transition-colors resize-y focus:outline-none focus:ring-2 focus:ring-[#0284c7]/25 ${
                    errors.projectDetails
                      ? 'border-[#dc2626]'
                      : 'border-slate-200 focus:border-[#0284c7]'
                  }`}
                />
                {errors.projectDetails && (
                  <p
                    id="contact-project-details-error"
                    className="mt-1.5 text-xs text-[#dc2626]"
                  >
                    {errors.projectDetails}
                  </p>
                )}
              </div>

              {/* Real Submission Feedback */}
              {status === 'error' && feedback && (
                <div
                  role="alert"
                  className="mt-4 rounded-xl bg-[#fef2f2] border border-[#fecaca] px-4 py-3 flex items-start gap-2.5 text-xs sm:text-sm text-[#b91c1c]"
                >
                  <AlertCircle
                    className="w-4 h-4 shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <span>{feedback}</span>
                </div>
              )}

              {status === 'success' && feedback && (
                <div
                  role="status"
                  className="mt-4 rounded-xl bg-[#f0fdf4] border border-[#bbf7d0] px-4 py-3 flex items-start gap-2.5 text-xs sm:text-sm text-[#15803d]"
                >
                  <CheckCircle2
                    className="w-4 h-4 shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <span>{feedback}</span>
                </div>
              )}

              <div className="mt-6 flex flex-wrap items-center justify-end gap-3">
                {!isEndpointConfigured && isEmailConfigured && (
                  <a
                    href={`mailto:${encodeURIComponent(
                      CONTACT_CONFIG.email
                    )}?subject=${encodeURIComponent(
                      `Project Inquiry: ${values.projectType}`
                    )}`}
                    className="inline-flex items-center justify-center gap-2 btn-secondary text-[#0f172a] text-sm font-medium px-5 py-3 rounded-xl min-h-[44px] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0284c7]"
                  >
                    <Mail className="w-4 h-4 text-[#0284c7]" aria-hidden="true" />
                    <span>Email Directly</span>
                  </a>
                )}

                <button
                  type="submit"
                  disabled={status === 'submitting'}
                  className="inline-flex items-center justify-center gap-2 btn-primary text-white text-sm font-medium px-6 py-3 rounded-xl min-h-[44px] whitespace-nowrap shrink-0 disabled:opacity-60 disabled:cursor-not-allowed focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#0284c7]"
                >
                  <span>
                    {status === 'submitting' ? 'Sending...' : 'Send Inquiry'}
                  </span>
                  <Send className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
