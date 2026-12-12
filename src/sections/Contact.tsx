import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import {
  ArrowRight,
  Building2,
  Check,
  CheckCircle2,
  Clock,
  Copy,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Sparkles,
} from 'lucide-react';
import { ALL_SERVICES } from '../data/services';
import { COMPANY_INFO } from '../data/company';
import { SectionHeader } from '../components/SectionHeader';
import {
  type ConsultationFormInput,
  type ConsultationValidationErrors,
  validateConsultationInput,
} from '../utils/consultationValidation';

interface ContactProps {
  preselectedService: string;
}

interface SubmissionReceipt {
  referenceId: string;
  submittedAt: string;
  message: string;
}

const INITIAL_FORM: ConsultationFormInput = {
  fullName: '',
  email: '',
  phone: '',
  company: '',
  requiredService: '',
  projectDetails: '',
};

const QUICK_SERVICE_HIGHLIGHTS = [
  'AI Agent Development',
  'AI Automation',
  'SaaS Product Development',
  'CRM Development',
  'ERP Development',
  'SEO, GEO & AEO',
];

const TIMELINE_OPTIONS = [
  'Immediate (Within 2 weeks)',
  '1 – 2 Months',
  '3+ Months / Quarterly Roadmap',
  'Exploring Scope',
];

export function Contact({ preselectedService }: ContactProps) {
  const [form, setForm] = useState<ConsultationFormInput>(INITIAL_FORM);
  const [cityAddress, setCityAddress] = useState('');
  const [timeline, setTimeline] = useState(TIMELINE_OPTIONS[0]);
  const [copiedAddress, setCopiedAddress] = useState(false);
  const [errors, setErrors] = useState<ConsultationValidationErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);
  const [receipt, setReceipt] = useState<SubmissionReceipt | null>(null);

  useEffect(() => {
    if (preselectedService) {
      setForm((prev) => ({ ...prev, requiredService: preselectedService }));
      setErrors((prev) => ({ ...prev, requiredService: undefined }));
    }
  }, [preselectedService]);

  const updateField = (field: keyof ConsultationFormInput, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (field in errors) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
    if (serverError) setServerError(null);
  };

  const handleCopyAddress = async () => {
    try {
      await navigator.clipboard?.writeText(COMPANY_INFO.address);
      setCopiedAddress(true);
      window.setTimeout(() => setCopiedAddress(false), 2200);
    } catch {
      setCopiedAddress(false);
    }
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setServerError(null);

    const check = validateConsultationInput(form);
    if (!check.valid) {
      setErrors(check.errors);
      return;
    }

    const extraContext: string[] = [];
    if (cityAddress.trim()) {
      extraContext.push(`Location/Address: ${cityAddress.trim()}`);
    }
    if (timeline) {
      extraContext.push(`Timeline: ${timeline}`);
    }

    const payloadToSubmit: ConsultationFormInput = {
      ...check.data,
      projectDetails: extraContext.length
        ? `${check.data.projectDetails}\n\n[${extraContext.join(' | ')}]`
        : check.data.projectDetails,
    };

    setSubmitting(true);
    try {
      const response = await fetch('/api/consultation', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payloadToSubmit),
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
          payload.message ?? 'Unable to submit consultation request right now. Please try again.'
        );
        return;
      }

      setReceipt({
        referenceId: payload.referenceId,
        submittedAt: payload.submittedAt ?? new Date().toISOString(),
        message: payload.message ?? 'Your consultation request has been received.',
      });
      setForm(INITIAL_FORM);
      setCityAddress('');
      setErrors({});
    } catch {
      setServerError(
        'Network error reaching the consultation endpoint. You can also reach us via email or WhatsApp.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-20 sm:py-24 bg-[#090A0D] text-white border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-12 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <SectionHeader
            eyebrow="Start Your Project"
            eyebrowAccent="blue"
            dark
            title="Have an Idea? Let's Engineer It."
            highlightWord="Engineer It."
            description="Share your workflow bottlenecks and speak straight with our engineering desk."
          />
          <div className="flex flex-wrap items-center gap-4 text-xs text-neutral-300 shrink-0">
            <span className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-white/5 border border-white/10">
              <Clock className="w-3.5 h-3.5 text-[#D6BE96]" aria-hidden="true" />
              <span>Discovery call in 24h</span>
            </span>
            <span className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-white/5 border border-white/10">
              <Building2 className="w-3.5 h-3.5 text-[#93C5FD]" aria-hidden="true" />
              <span>Kolkata HQ · Global Delivery</span>
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          <div className="lg:col-span-5 flex flex-col justify-between gap-5">
            <div className="space-y-4">
              <div className="rounded-2xl bg-[#14161C] border border-white/12 p-5 hover:border-white/30 transition-colors">
                <div className="flex items-start gap-3.5">
                  <span className="w-10 h-10 rounded-xl bg-white/10 text-[#D6BE96] flex items-center justify-center shrink-0">
                    <MapPin className="w-5 h-5" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-neutral-400">
                      Registered Office
                    </p>
                    <p className="mt-1 text-sm text-white font-medium leading-relaxed">
                      {COMPANY_INFO.address}
                    </p>
                  </div>
                </div>
                <div className="mt-3 pt-3 border-t border-white/10 flex items-center justify-between text-xs">
                  <span className="text-neutral-400">{COMPANY_INFO.legalName}</span>
                  <button
                    type="button"
                    onClick={handleCopyAddress}
                    className="inline-flex items-center gap-1.5 font-semibold text-[#CBD5E1] hover:text-white transition-colors cursor-pointer"
                  >
                    {copiedAddress ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-[#93C5FD]" aria-hidden="true" />
                        <span className="text-[#93C5FD]">Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Copy Address</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              <div className="rounded-2xl bg-[#14161C] border border-white/12 p-5 hover:border-white/30 transition-colors">
                <div className="flex items-start gap-3.5">
                  <span className="w-10 h-10 rounded-xl bg-white/10 text-white flex items-center justify-center shrink-0">
                    <Mail className="w-5 h-5" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-neutral-400">
                      Business Email
                    </p>
                    <a
                      href={`mailto:${COMPANY_INFO.email}`}
                      className="mt-1 block font-display text-base sm:text-lg font-bold text-white hover:text-[#93C5FD] transition-colors truncate"
                    >
                      {COMPANY_INFO.email}
                    </a>
                    <p className="mt-1 text-xs text-neutral-400">
                      Direct RFPs, system briefs, and architecture questions.
                    </p>
                  </div>
                </div>
              </div>

              <div className="rounded-2xl bg-[#14161C] border border-white/12 p-5 hover:border-white/30 transition-colors">
                <div className="flex items-start gap-3.5">
                  <span className="w-10 h-10 rounded-xl bg-white/10 text-[#93C5FD] flex items-center justify-center shrink-0">
                    <Phone className="w-5 h-5" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-neutral-400">
                      Phone &amp; WhatsApp
                    </p>
                    <a
                      href={COMPANY_INFO.phoneHref}
                      className="mt-1 block font-display text-base sm:text-lg font-bold text-white hover:text-[#93C5FD] transition-colors tabular-nums"
                    >
                      {COMPANY_INFO.phoneDisplay}
                    </a>
                    <div className="mt-3 flex flex-wrap items-center gap-3">
                      <a
                        href={COMPANY_INFO.whatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-white text-[#090A0D] hover:bg-[#E2E8F0] text-xs font-bold transition-colors"
                      >
                        <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Chat on WhatsApp</span>
                      </a>
                      <a
                        href={COMPANY_INFO.phoneHref}
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-white/15 hover:border-white/40 text-xs font-semibold text-neutral-200 transition-colors"
                      >
                        <Phone className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Call Directly</span>
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="rounded-2xl bg-[#14161C] border border-white/12 p-5">
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#D6BE96]">
                {COMPANY_INFO.tagline}
              </p>
              <p className="mt-2 text-xs sm:text-sm text-neutral-300 leading-relaxed">
                Your brief goes straight to engineering leads so our first call focuses on real
                architecture.
              </p>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="h-full rounded-2xl bg-white text-[#090A0D] border border-black/15 p-6 sm:p-8 shadow-2xl">
              {receipt ? (
                <div className="py-10 space-y-5" role="status" aria-live="polite">
                  <div className="w-14 h-14 rounded-2xl glossy-black text-white flex items-center justify-center">
                    <CheckCircle2 className="w-7 h-7" aria-hidden="true" />
                  </div>
                  <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#090A0D]">
                    Consultation Request Confirmed
                  </h3>
                  <p className="text-sm sm:text-base text-[#475569] leading-relaxed max-w-xl">
                    {receipt.message}
                  </p>
                  <div className="rounded-xl bg-[#F6F8FB] border border-black/10 p-4 text-xs sm:text-sm text-[#475569] space-y-1.5">
                    <p>
                      Reference ID:{' '}
                      <span className="font-bold text-[#090A0D] tabular-nums">
                        {receipt.referenceId}
                      </span>
                    </p>
                    <p>
                      Recorded at:{' '}
                      <span className="text-[#090A0D] tabular-nums">
                        {new Date(receipt.submittedAt).toLocaleString()}
                      </span>
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setReceipt(null)}
                    className="px-5 py-3 rounded-lg glossy-black text-sm font-semibold transition-all cursor-pointer"
                  >
                    Submit Another Enquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 border-b border-black/10">
                    <div>
                      <h3 className="font-display text-xl font-bold text-[#090A0D]">
                        Project Consultation Form
                      </h3>
                      <p className="text-xs text-[#64748B] mt-0.5">
                        Tap a capability or share your scope below.
                      </p>
                    </div>
                    <span className="text-xs font-semibold text-[#090A0D] inline-flex items-center gap-1.5 shrink-0">
                      <Sparkles className="w-3.5 h-3.5 text-[#9A7B4F]" aria-hidden="true" />
                      <span>No obligation</span>
                    </span>
                  </div>

                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.1em] text-[#64748B] mb-2">
                      Quick Scope
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {QUICK_SERVICE_HIGHLIGHTS.map((serviceName) => {
                        const active = form.requiredService === serviceName;
                        return (
                          <button
                            key={serviceName}
                            type="button"
                            onClick={() => updateField('requiredService', serviceName)}
                            aria-pressed={active}
                            className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-all cursor-pointer ${
                              active
                                ? 'glossy-black border-[#090A0D] text-white'
                                : 'bg-[#F6F8FB] border-black/10 text-[#334155] hover:border-[#090A0D] hover:text-[#090A0D]'
                            }`}
                          >
                            {serviceName}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="fullName" className="block text-xs font-semibold text-[#090A0D] mb-1.5">
                        Full Name *
                      </label>
                      <input
                        id="fullName"
                        name="fullName"
                        type="text"
                        required
                        value={form.fullName}
                        onChange={(e) => updateField('fullName', e.target.value)}
                        placeholder="Your full name"
                        aria-invalid={Boolean(errors.fullName)}
                        className="w-full px-4 py-3 rounded-lg bg-[#F6F8FB] border border-black/15 text-sm text-[#090A0D] placeholder:text-[#94A3B8] focus:outline-none focus:border-[#090A0D]"
                      />
                      {errors.fullName ? (
                        <p className="mt-1.5 text-xs font-medium text-[#1D4ED8]" role="alert">
                          {errors.fullName}
                        </p>
                      ) : null}
                    </div>

                    <div>
                      <label htmlFor="email" className="block text-xs font-semibold text-[#090A0D] mb-1.5">
                        Business Email *
                      </label>
                      <input
                        id="email"
                        name="email"
                        type="email"
                        required
                        value={form.email}
                        onChange={(e) => updateField('email', e.target.value)}
                        placeholder="name@company.com"
                        aria-invalid={Boolean(errors.email)}
                        className="w-full px-4 py-3 rounded-lg bg-[#F6F8FB] border border-black/15 text-sm text-[#090A0D] placeholder:text-[#94A3B8] focus:outline-none focus:border-[#090A0D]"
                      />
                      {errors.email ? (
                        <p className="mt-1.5 text-xs font-medium text-[#1D4ED8]" role="alert">
                          {errors.email}
                        </p>
                      ) : null}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="phone" className="block text-xs font-semibold text-[#090A0D] mb-1.5">
                        Phone / WhatsApp Number *
                      </label>
                      <input
                        id="phone"
                        name="phone"
                        type="tel"
                        required
                        value={form.phone}
                        onChange={(e) => updateField('phone', e.target.value)}
                        placeholder="+91 98300 00000"
                        aria-invalid={Boolean(errors.phone)}
                        className="w-full px-4 py-3 rounded-lg bg-[#F6F8FB] border border-black/15 text-sm text-[#090A0D] placeholder:text-[#94A3B8] focus:outline-none focus:border-[#090A0D]"
                      />
                      {errors.phone ? (
                        <p className="mt-1.5 text-xs font-medium text-[#1D4ED8]" role="alert">
                          {errors.phone}
                        </p>
                      ) : null}
                    </div>

                    <div>
                      <label htmlFor="company" className="block text-xs font-semibold text-[#090A0D] mb-1.5">
                        Company / Organization
                      </label>
                      <input
                        id="company"
                        name="company"
                        type="text"
                        value={form.company}
                        onChange={(e) => updateField('company', e.target.value)}
                        placeholder="Organization name"
                        className="w-full px-4 py-3 rounded-lg bg-[#F6F8FB] border border-black/15 text-sm text-[#090A0D] placeholder:text-[#94A3B8] focus:outline-none focus:border-[#090A0D]"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="cityAddress" className="block text-xs font-semibold text-[#090A0D] mb-1.5">
                        City / Office Address
                      </label>
                      <input
                        id="cityAddress"
                        name="cityAddress"
                        type="text"
                        value={cityAddress}
                        onChange={(e) => setCityAddress(e.target.value)}
                        placeholder="City, State or Full Address"
                        className="w-full px-4 py-3 rounded-lg bg-[#F6F8FB] border border-black/15 text-sm text-[#090A0D] placeholder:text-[#94A3B8] focus:outline-none focus:border-[#090A0D]"
                      />
                    </div>

                    <div>
                      <label htmlFor="timeline" className="block text-xs font-semibold text-[#090A0D] mb-1.5">
                        Target Timeline
                      </label>
                      <select
                        id="timeline"
                        name="timeline"
                        value={timeline}
                        onChange={(e) => setTimeline(e.target.value)}
                        className="w-full px-4 py-3 rounded-lg bg-[#F6F8FB] border border-black/15 text-sm text-[#090A0D] focus:outline-none focus:border-[#090A0D]"
                      >
                        {TIMELINE_OPTIONS.map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label htmlFor="requiredService" className="block text-xs font-semibold text-[#090A0D] mb-1.5">
                      Required Service *
                    </label>
                    <select
                      id="requiredService"
                      name="requiredService"
                      required
                      value={form.requiredService}
                      onChange={(e) => updateField('requiredService', e.target.value)}
                      aria-invalid={Boolean(errors.requiredService)}
                      className="w-full px-4 py-3 rounded-lg bg-[#F6F8FB] border border-black/15 text-sm text-[#090A0D] focus:outline-none focus:border-[#090A0D]"
                    >
                      <option value="">Select a service...</option>
                      {ALL_SERVICES.map((service) => (
                        <option key={service.id} value={service.name}>
                          {service.name} ({service.categoryLabel})
                        </option>
                      ))}
                      <option value="General Technology Consultation">
                        General Technology Consultation
                      </option>
                    </select>
                    {errors.requiredService ? (
                      <p className="mt-1.5 text-xs font-medium text-[#1D4ED8]" role="alert">
                        {errors.requiredService}
                      </p>
                    ) : null}
                  </div>

                  <div>
                    <label htmlFor="projectDetails" className="block text-xs font-semibold text-[#090A0D] mb-1.5">
                      Project Details &amp; Workflows *
                    </label>
                    <textarea
                      id="projectDetails"
                      name="projectDetails"
                      rows={4}
                      required
                      value={form.projectDetails}
                      onChange={(e) => updateField('projectDetails', e.target.value)}
                      placeholder="Goals, workflows, team size, or existing ERP/CRM..."
                      aria-invalid={Boolean(errors.projectDetails)}
                      className="w-full px-4 py-3 rounded-lg bg-[#F6F8FB] border border-black/15 text-sm text-[#090A0D] placeholder:text-[#94A3B8] focus:outline-none focus:border-[#090A0D]"
                    />
                    {errors.projectDetails ? (
                      <p className="mt-1.5 text-xs font-medium text-[#1D4ED8]" role="alert">
                        {errors.projectDetails}
                      </p>
                    ) : null}
                  </div>

                  {serverError ? (
                    <div
                      role="alert"
                      className="rounded-lg bg-[#EFF4FF] border border-[#1D4ED8]/30 px-4 py-3 text-xs font-medium text-[#1E3A8A]"
                    >
                      {serverError}
                    </div>
                  ) : null}

                  <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <motion.button
                      type="submit"
                      disabled={submitting}
                      whileHover={{ scale: 1.01 }}
                      whileTap={{ scale: 0.98 }}
                      className="group inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-lg glossy-black text-sm font-semibold disabled:opacity-60 transition-all whitespace-nowrap cursor-pointer"
                    >
                      <span>{submitting ? 'Submitting...' : "Let's Start Your Project"}</span>
                      <ArrowRight
                        className="w-4 h-4 transition-transform group-hover:translate-x-1"
                        aria-hidden="true"
                      />
                    </motion.button>
                    <p className="text-xs text-[#64748B]">
                      Confidential · Never shared.
                    </p>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
