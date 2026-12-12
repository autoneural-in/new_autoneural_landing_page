import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowRight, CheckCircle2, Sparkles, X } from 'lucide-react';
import { ALL_SERVICES } from '../data/services';
import {
  type ConsultationFormInput,
  type ConsultationValidationErrors,
  validateConsultationInput,
} from '../utils/consultationValidation';
import { shouldTriggerEnquiryPopup } from '../utils/heroCarousel';

interface GenZEnquiryPopupProps {
  isInteractingWithContact: boolean;
  preselectedService?: string;
}

interface PopupReceipt {
  referenceId: string;
  submittedAt: string;
  message: string;
}

const POPUP_DELAY_MS = 15000;

const QUICK_SCOPES = [
  {
    name: 'AI Agent Development',
    shortLabel: 'AI Agents',
    activeClass: 'glossy-black text-white border-[#090A0D]',
    idleClass: 'bg-white text-[#090A0D] border-black/15 hover:border-[#090A0D]',
  },
  {
    name: 'SaaS Product Development',
    shortLabel: 'SaaS Build',
    activeClass: 'glossy-black text-white border-[#090A0D]',
    idleClass: 'bg-white text-[#090A0D] border-black/15 hover:border-[#090A0D]',
  },
  {
    name: 'AI Automation',
    shortLabel: 'Workflow AI',
    activeClass: 'glossy-black text-white border-[#090A0D]',
    idleClass: 'bg-white text-[#090A0D] border-black/15 hover:border-[#090A0D]',
  },
  {
    name: 'CRM Development',
    shortLabel: 'Custom CRM',
    activeClass: 'glossy-black text-white border-[#090A0D]',
    idleClass: 'bg-white text-[#090A0D] border-black/15 hover:border-[#090A0D]',
  },
  {
    name: 'SEO, GEO & AEO',
    shortLabel: 'AI Search / GEO',
    activeClass: 'glossy-black text-white border-[#090A0D]',
    idleClass: 'bg-white text-[#090A0D] border-black/15 hover:border-[#090A0D]',
  },
];

const INITIAL_FORM: ConsultationFormInput = {
  fullName: '',
  email: '',
  phone: '',
  company: '',
  requiredService: 'AI Agent Development',
  projectDetails: '',
};

export function GenZEnquiryPopup({
  isInteractingWithContact,
  preselectedService,
}: GenZEnquiryPopupProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [hasShownOnce, setHasShownOnce] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isMuted, setIsMuted] = useState(false);

  const [form, setForm] = useState<ConsultationFormInput>(INITIAL_FORM);
  const [errors, setErrors] = useState<ConsultationValidationErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);
  const [receipt, setReceipt] = useState<PopupReceipt | null>(null);

  useEffect(() => {
    if (preselectedService) {
      setForm((prev) => ({ ...prev, requiredService: preselectedService }));
    }
  }, [preselectedService]);

  useEffect(() => {
    const canSchedule = shouldTriggerEnquiryPopup({
      isOpen,
      isSubmitted,
      isMuted,
      hasShownOnce,
      isInteractingWithContact,
    });

    if (!canSchedule) {
      return;
    }

    const timerId = window.setTimeout(() => {
      setHasShownOnce(true);
      setIsOpen(true);
    }, POPUP_DELAY_MS);

    return () => {
      window.clearTimeout(timerId);
    };
  }, [isOpen, isSubmitted, isMuted, hasShownOnce, isInteractingWithContact]);

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen]);

  const closeOnce = () => {
    setHasShownOnce(true);
    setIsMuted(true);
    setIsOpen(false);
  };

  const updateField = (field: keyof ConsultationFormInput, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (field in errors) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
    if (serverError) setServerError(null);
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setServerError(null);

    const check = validateConsultationInput(form);
    if (!check.valid) {
      setErrors(check.errors);
      return;
    }

    setSubmitting(true);
    try {
      const response = await fetch('/api/consultation', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(check.data),
      });

      const payload = (await response.json()) as {
        ok?: boolean;
        referenceId?: string;
        submittedAt?: string;
        message?: string;
        errors?: ConsultationValidationErrors;
      };

      if (!response.ok || !payload.ok || !payload.referenceId) {
        if (payload.errors) {
          setErrors(payload.errors);
        }
        setServerError(
          payload.message ?? 'Unable to submit enquiry right now. Please try again.'
        );
        return;
      }

      setReceipt({
        referenceId: payload.referenceId,
        submittedAt: payload.submittedAt ?? new Date().toISOString(),
        message: payload.message ?? 'Your project brief is with our engineering leads.',
      });
      setIsSubmitted(true);
      setHasShownOnce(true);
      setErrors({});
    } catch {
      setServerError(
        'Network error reaching the consultation endpoint. Please check your connection and try again.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <AnimatePresence>
      {isOpen ? (
        <motion.div
          key="genz-enquiry-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.16 }}
          onClick={closeOnce}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#090A0D]/75 backdrop-blur-xs"
        >
          <motion.div
            key="genz-enquiry-dialog"
            role="dialog"
            aria-modal="true"
            aria-labelledby="genz-popup-heading"
            data-testid="genz-enquiry-popup"
            initial={{ opacity: 0, y: 24, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.97 }}
            transition={{ duration: 0.16, ease: 'easeOut' }}
            onClick={(event) => event.stopPropagation()}
            className="relative w-full max-w-lg max-h-[90vh] overflow-y-auto rounded-2xl bg-[#F6F8FB] text-[#090A0D] border border-black/15 shadow-[0_32px_80px_-16px_rgba(9,10,13,0.45)]"
          >
            <div className="glossy-black px-6 py-5 sm:px-7 border-b border-white/10">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#CBD5E1]">
                    Direct Architecture Desk
                  </p>
                  <h2
                    id="genz-popup-heading"
                    className="mt-1 font-display text-xl sm:text-2xl font-bold tracking-tight text-white"
                  >
                    Tell Us What You&apos;re Building.
                  </h2>
                </div>

                <button
                  type="button"
                  onClick={closeOnce}
                  aria-label="Close enquiry popup"
                  className="w-9 h-9 rounded-full border border-white/20 bg-white/10 text-white hover:bg-white hover:text-[#090A0D] flex items-center justify-center transition-colors shrink-0 cursor-pointer"
                >
                  <X className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            <div className="p-6 sm:p-7">
              {receipt ? (
                <div className="space-y-4" role="status" aria-live="polite">
                  <div className="w-12 h-12 rounded-xl glossy-black text-white flex items-center justify-center">
                    <CheckCircle2 className="w-6 h-6" aria-hidden="true" />
                  </div>
                  <h3 className="font-display text-xl font-bold text-[#090A0D]">
                    Brief Received.
                  </h3>
                  <p className="text-sm text-[#475569] leading-relaxed">{receipt.message}</p>
                  <div className="rounded-xl bg-white border border-black/10 p-4 text-xs text-[#475569] space-y-1">
                    <p>
                      Reference ID:{' '}
                      <span className="font-bold text-[#090A0D] tabular-nums">
                        {receipt.referenceId}
                      </span>
                    </p>
                    <p>
                      Submitted:{' '}
                      <span className="font-medium text-[#090A0D] tabular-nums">
                        {new Date(receipt.submittedAt).toLocaleString()}
                      </span>
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={closeOnce}
                    className="w-full py-3 rounded-lg glossy-black text-sm font-semibold transition-all cursor-pointer"
                  >
                    Back to Page
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-4">
                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#475569] mb-2">
                      Focus Area
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {QUICK_SCOPES.map((scope) => {
                        const active = form.requiredService === scope.name;
                        return (
                          <button
                            key={scope.name}
                            type="button"
                            onClick={() => updateField('requiredService', scope.name)}
                            aria-pressed={active}
                            className={`px-3 py-1.5 rounded-lg border text-xs font-semibold transition-all cursor-pointer ${
                              active ? scope.activeClass : scope.idleClass
                            }`}
                          >
                            {scope.shortLabel}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label
                        htmlFor="popup-fullName"
                        className="block text-xs font-semibold text-[#090A0D] mb-1"
                      >
                        Full Name *
                      </label>
                      <input
                        id="popup-fullName"
                        name="fullName"
                        type="text"
                        required
                        value={form.fullName}
                        onChange={(e) => updateField('fullName', e.target.value)}
                        placeholder="Aarav Mehta"
                        aria-invalid={Boolean(errors.fullName)}
                        className="w-full px-3.5 py-2.5 rounded-lg bg-white border border-black/15 text-sm text-[#090A0D] placeholder:text-[#94A3B8] focus:outline-none focus:border-[#090A0D]"
                      />
                      {errors.fullName ? (
                        <p className="mt-1 text-[11px] font-medium text-[#1D4ED8]" role="alert">
                          {errors.fullName}
                        </p>
                      ) : null}
                    </div>

                    <div>
                      <label
                        htmlFor="popup-email"
                        className="block text-xs font-semibold text-[#090A0D] mb-1"
                      >
                        Work Email *
                      </label>
                      <input
                        id="popup-email"
                        name="email"
                        type="email"
                        required
                        value={form.email}
                        onChange={(e) => updateField('email', e.target.value)}
                        placeholder="you@company.com"
                        aria-invalid={Boolean(errors.email)}
                        className="w-full px-3.5 py-2.5 rounded-lg bg-white border border-black/15 text-sm text-[#090A0D] placeholder:text-[#94A3B8] focus:outline-none focus:border-[#090A0D]"
                      />
                      {errors.email ? (
                        <p className="mt-1 text-[11px] font-medium text-[#1D4ED8]" role="alert">
                          {errors.email}
                        </p>
                      ) : null}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label
                        htmlFor="popup-phone"
                        className="block text-xs font-semibold text-[#090A0D] mb-1"
                      >
                        Phone / WhatsApp *
                      </label>
                      <input
                        id="popup-phone"
                        name="phone"
                        type="tel"
                        required
                        value={form.phone}
                        onChange={(e) => updateField('phone', e.target.value)}
                        placeholder="+91 98300 00000"
                        aria-invalid={Boolean(errors.phone)}
                        className="w-full px-3.5 py-2.5 rounded-lg bg-white border border-black/15 text-sm text-[#090A0D] placeholder:text-[#94A3B8] focus:outline-none focus:border-[#090A0D]"
                      />
                      {errors.phone ? (
                        <p className="mt-1 text-[11px] font-medium text-[#1D4ED8]" role="alert">
                          {errors.phone}
                        </p>
                      ) : null}
                    </div>

                    <div>
                      <label
                        htmlFor="popup-service"
                        className="block text-xs font-semibold text-[#090A0D] mb-1"
                      >
                        Service *
                      </label>
                      <select
                        id="popup-service"
                        name="requiredService"
                        required
                        value={form.requiredService}
                        onChange={(e) => updateField('requiredService', e.target.value)}
                        aria-invalid={Boolean(errors.requiredService)}
                        className="w-full px-3.5 py-2.5 rounded-lg bg-white border border-black/15 text-sm text-[#090A0D] focus:outline-none focus:border-[#090A0D]"
                      >
                        {ALL_SERVICES.map((service) => (
                          <option key={service.id} value={service.name}>
                            {service.name}
                          </option>
                        ))}
                        <option value="General Technology Consultation">
                          General Technology Consultation
                        </option>
                      </select>
                      {errors.requiredService ? (
                        <p className="mt-1 text-[11px] font-medium text-[#1D4ED8]" role="alert">
                          {errors.requiredService}
                        </p>
                      ) : null}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="popup-details"
                      className="block text-xs font-semibold text-[#090A0D] mb-1"
                    >
                      Project Summary *
                    </label>
                    <textarea
                      id="popup-details"
                      name="projectDetails"
                      rows={2}
                      required
                      value={form.projectDetails}
                      onChange={(e) => updateField('projectDetails', e.target.value)}
                      placeholder="Voice bot, CRM routing, SaaS MVP, or timeline..."
                      aria-invalid={Boolean(errors.projectDetails)}
                      className="w-full px-3.5 py-2.5 rounded-lg bg-white border border-black/15 text-sm text-[#090A0D] placeholder:text-[#94A3B8] focus:outline-none focus:border-[#090A0D]"
                    />
                    {errors.projectDetails ? (
                      <p className="mt-1 text-[11px] font-medium text-[#1D4ED8]" role="alert">
                        {errors.projectDetails}
                      </p>
                    ) : null}
                  </div>

                  {serverError ? (
                    <div
                      role="alert"
                      className="rounded-lg bg-[#EFF4FF] border border-[#1D4ED8]/30 px-3.5 py-2.5 text-xs font-medium text-[#1E3A8A]"
                    >
                      {serverError}
                    </div>
                  ) : null}

                  <div className="pt-1 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <motion.button
                      type="submit"
                      disabled={submitting}
                      whileHover={{ scale: 1.01 }}
                      whileTap={{ scale: 0.98 }}
                      className="group inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg glossy-black text-sm font-semibold disabled:opacity-60 transition-all cursor-pointer"
                    >
                      <Sparkles className="w-4 h-4 text-[#C5A46D]" aria-hidden="true" />
                      <span>{submitting ? 'Sending...' : 'Request Consultation'}</span>
                      <ArrowRight
                        className="w-4 h-4 transition-transform group-hover:translate-x-1"
                        aria-hidden="true"
                      />
                    </motion.button>

                    <button
                      type="button"
                      onClick={closeOnce}
                      className="text-xs font-medium text-[#475569] hover:text-[#090A0D] underline underline-offset-4 text-left sm:text-right cursor-pointer"
                    >
                      Dismiss
                    </button>
                  </div>
                </form>
              )}
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
