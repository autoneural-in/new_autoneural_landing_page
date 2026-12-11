import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowRight, CheckCircle2, Sparkles, X, Zap } from 'lucide-react';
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

const POPUP_INTERVAL_MS = 15000;

const QUICK_SCOPES = [
  {
    name: 'AI Agent Development',
    shortLabel: 'AI Agents',
    activeClass: 'bg-[#18F26A] text-[#0A0E12] border-[#18F26A]',
    idleClass: 'bg-[#E7FFF0] text-[#04783A] border-[#18F26A]/45 hover:border-[#04783A]',
  },
  {
    name: 'SaaS Product Development',
    shortLabel: 'SaaS Build',
    activeClass: 'bg-[#165DFF] text-white border-[#165DFF]',
    idleClass: 'bg-[#EEF3FF] text-[#165DFF] border-[#165DFF]/25 hover:border-[#165DFF]',
  },
  {
    name: 'AI Automation',
    shortLabel: 'Workflow AI',
    activeClass: 'bg-[#059669] text-white border-[#059669]',
    idleClass: 'bg-[#E6FAF3] text-[#059669] border-[#059669]/25 hover:border-[#059669]',
  },
  {
    name: 'CRM Development',
    shortLabel: 'Custom CRM',
    activeClass: 'bg-[#6D28D9] text-white border-[#6D28D9]',
    idleClass: 'bg-[#F3EEFF] text-[#6D28D9] border-[#6D28D9]/25 hover:border-[#6D28D9]',
  },
  {
    name: 'SEO, GEO & AEO',
    shortLabel: 'AI Search / GEO',
    activeClass: 'bg-[#B45309] text-white border-[#B45309]',
    idleClass: 'bg-[#FFF4D6] text-[#B45309] border-[#B45309]/25 hover:border-[#B45309]',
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
      isInteractingWithContact,
    });

    if (!canSchedule) {
      return;
    }

    const timerId = window.setTimeout(() => {
      setIsOpen(true);
    }, POPUP_INTERVAL_MS);

    return () => {
      window.clearTimeout(timerId);
    };
  }, [isOpen, isSubmitted, isMuted, isInteractingWithContact]);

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
        message: payload.message ?? 'Your project brief is in with our engineering leads.',
      });
      setIsSubmitted(true);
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
          onClick={() => setIsOpen(false)}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#111111]/70"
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
            className="relative w-full max-w-lg max-h-[90vh] overflow-y-auto rounded-3xl bg-[#F3F7FC] text-[#111111] border-2 border-[#111111] shadow-[10px_10px_0px_#18F26A]"
          >
            <div
              aria-hidden="true"
              className="h-2 w-full bg-gradient-to-r from-[#18F26A] via-[#06B6D4] to-[#E2FF1A]"
            />

            <div className="p-6 sm:p-7">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.14em] text-[#04783A]">
                    <Zap className="w-3.5 h-3.5 text-[#04783A]" aria-hidden="true" />
                    <span>Fast-Track Build Brief</span>
                  </p>
                  <h2
                    id="genz-popup-heading"
                    className="mt-1.5 font-display text-2xl sm:text-[1.75rem] font-extrabold tracking-tight leading-[1.12] text-[#111111]"
                  >
                    Skip the deck.{' '}
                    <span className="bg-gradient-to-r from-[#059669] via-[#06B6D4] to-[#165DFF] bg-clip-text text-transparent">
                      Let&apos;s ship your system.
                    </span>
                  </h2>
                </div>

                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  aria-label="Close enquiry popup"
                  className="w-9 h-9 rounded-full border-2 border-[#111111] bg-white hover:bg-[#111111] hover:text-white flex items-center justify-center transition-colors shrink-0"
                >
                  <X className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>

              {receipt ? (
                <div className="mt-6 space-y-4" role="status" aria-live="polite">
                  <div className="w-12 h-12 rounded-2xl bg-[#E6FAF3] border border-[#059669]/30 text-[#059669] flex items-center justify-center">
                    <CheckCircle2 className="w-6 h-6" aria-hidden="true" />
                  </div>
                  <h3 className="font-display text-xl font-bold text-[#111111]">
                    Locked in — brief received.
                  </h3>
                  <p className="text-sm text-[#3F3F3F] leading-relaxed">{receipt.message}</p>
                  <div className="rounded-xl bg-white border border-black/15 p-4 text-xs text-[#3F3F3F] space-y-1">
                    <p>
                      Reference ID:{' '}
                      <span className="font-bold text-[#111111] tabular-nums">
                        {receipt.referenceId}
                      </span>
                    </p>
                    <p>
                      Submitted at:{' '}
                      <span className="font-medium text-[#111111] tabular-nums">
                        {new Date(receipt.submittedAt).toLocaleString()}
                      </span>
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setIsOpen(false)}
                    className="w-full py-3 rounded-xl bg-[#18F26A] text-[#0A0E12] text-sm font-bold hover:bg-[#E2FF1A] transition-colors"
                  >
                    Back to AutoNeural
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="mt-5 space-y-4">
                  <div>
                    <p className="text-xs font-bold uppercase tracking-[0.08em] text-[#111111] mb-2">
                      1. Tap your build vibe
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {QUICK_SCOPES.map((scope) => {
                        const active = form.requiredService === scope.name;
                        return (
                          <motion.button
                            key={scope.name}
                            type="button"
                            whileHover={{ y: -1 }}
                            whileTap={{ scale: 0.96 }}
                            onClick={() => updateField('requiredService', scope.name)}
                            aria-pressed={active}
                            className={`px-3 py-1.5 rounded-lg border text-xs font-bold transition-colors ${
                              active ? scope.activeClass : scope.idleClass
                            }`}
                          >
                            {scope.shortLabel}
                          </motion.button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label
                        htmlFor="popup-fullName"
                        className="block text-xs font-bold text-[#111111] mb-1"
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
                        className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-black/20 text-sm text-[#111111] placeholder:text-[#737373] focus:outline-none focus:border-[#165DFF]"
                      />
                      {errors.fullName ? (
                        <p className="mt-1 text-[11px] font-medium text-[#7C6500]" role="alert">
                          {errors.fullName}
                        </p>
                      ) : null}
                    </div>

                    <div>
                      <label
                        htmlFor="popup-email"
                        className="block text-xs font-bold text-[#111111] mb-1"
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
                        className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-black/20 text-sm text-[#111111] placeholder:text-[#737373] focus:outline-none focus:border-[#165DFF]"
                      />
                      {errors.email ? (
                        <p className="mt-1 text-[11px] font-medium text-[#7C6500]" role="alert">
                          {errors.email}
                        </p>
                      ) : null}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label
                        htmlFor="popup-phone"
                        className="block text-xs font-bold text-[#111111] mb-1"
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
                        className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-black/20 text-sm text-[#111111] placeholder:text-[#737373] focus:outline-none focus:border-[#165DFF]"
                      />
                      {errors.phone ? (
                        <p className="mt-1 text-[11px] font-medium text-[#7C6500]" role="alert">
                          {errors.phone}
                        </p>
                      ) : null}
                    </div>

                    <div>
                      <label
                        htmlFor="popup-service"
                        className="block text-xs font-bold text-[#111111] mb-1"
                      >
                        Required Service *
                      </label>
                      <select
                        id="popup-service"
                        name="requiredService"
                        required
                        value={form.requiredService}
                        onChange={(e) => updateField('requiredService', e.target.value)}
                        aria-invalid={Boolean(errors.requiredService)}
                        className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-black/20 text-sm text-[#111111] focus:outline-none focus:border-[#165DFF]"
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
                        <p className="mt-1 text-[11px] font-medium text-[#7C6500]" role="alert">
                          {errors.requiredService}
                        </p>
                      ) : null}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="popup-details"
                      className="block text-xs font-bold text-[#111111] mb-1"
                    >
                      What are we building? *
                    </label>
                    <textarea
                      id="popup-details"
                      name="projectDetails"
                      rows={2}
                      required
                      value={form.projectDetails}
                      onChange={(e) => updateField('projectDetails', e.target.value)}
                      placeholder="Drop the quick TL;DR — AI voice bot, CRM sync, SaaS MVP, timeline..."
                      aria-invalid={Boolean(errors.projectDetails)}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-black/20 text-sm text-[#111111] placeholder:text-[#737373] focus:outline-none focus:border-[#165DFF]"
                    />
                    {errors.projectDetails ? (
                      <p className="mt-1 text-[11px] font-medium text-[#7C6500]" role="alert">
                        {errors.projectDetails}
                      </p>
                    ) : null}
                  </div>

                  {serverError ? (
                    <div
                      role="alert"
                      className="rounded-xl bg-[#FCFFE0] border border-[#C6E600] px-3.5 py-2.5 text-xs font-semibold text-[#526600]"
                    >
                      {serverError}
                    </div>
                  ) : null}

                  <div className="pt-1 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <motion.button
                      type="submit"
                      disabled={submitting}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.97 }}
                      className="group inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#18F26A] hover:bg-[#E2FF1A] text-[#0A0E12] text-sm font-bold disabled:opacity-60 transition-colors border-2 border-[#111111] shadow-[4px_4px_0px_#111111]"
                    >
                      <Sparkles className="w-4 h-4" aria-hidden="true" />
                      <span>{submitting ? 'Sending Brief...' : 'Launch Enquiry'}</span>
                      <ArrowRight
                        className="w-4 h-4 transition-transform group-hover:translate-x-1"
                        aria-hidden="true"
                      />
                    </motion.button>

                    <button
                      type="button"
                      onClick={() => {
                        setIsMuted(true);
                        setIsOpen(false);
                      }}
                      className="text-xs font-medium text-[#595959] hover:text-[#111111] underline underline-offset-4 text-left sm:text-right"
                    >
                      Mute 15s reminders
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
