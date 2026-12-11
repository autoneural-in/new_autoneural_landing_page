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
  'Exploring Architecture & Scope',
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
        'Network error reaching the consultation endpoint. You can also reach us directly via email or WhatsApp.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-20 sm:py-24 bg-[#141519] text-white border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-12 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <SectionHeader
            eyebrow="Start Your Project"
            eyebrowAccent="blue"
            dark
            title="Have an Idea? Let's Engineer It."
            highlightWord="Engineer It."
            description="Whether you're planning an AI solution, building a SaaS product, or transforming business operations, share your workflows and reach our Kolkata engineering desk directly."
          />
          <div className="flex flex-wrap items-center gap-4 text-xs text-neutral-300 shrink-0">
            <span className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-white/5 border border-white/10">
              <Clock className="w-3.5 h-3.5 text-[#34D399]" aria-hidden="true" />
              <span>Discovery call within 24h</span>
            </span>
            <span className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-white/5 border border-white/10">
              <Building2 className="w-3.5 h-3.5 text-[#6EA8FF]" aria-hidden="true" />
              <span>Kolkata HQ · Global Delivery</span>
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          <div className="lg:col-span-5 flex flex-col justify-between gap-5">
            <div className="space-y-4">
              <div className="rounded-2xl bg-[#1C1E24] border border-white/15 p-5 hover:border-[#A78BFA]/50 transition-colors">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-start gap-3.5">
                    <span className="w-10 h-10 rounded-xl bg-[#A78BFA]/15 text-[#A78BFA] flex items-center justify-center shrink-0">
                      <MapPin className="w-5 h-5" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-neutral-400">
                        Registered Office Address
                      </p>
                      <p className="mt-1 text-sm text-white font-medium leading-relaxed">
                        {COMPANY_INFO.address}
                      </p>
                    </div>
                  </div>
                </div>
                <div className="mt-3 pt-3 border-t border-white/10 flex items-center justify-between text-xs">
                  <span className="text-neutral-400">{COMPANY_INFO.legalName}</span>
                  <button
                    type="button"
                    onClick={handleCopyAddress}
                    className="inline-flex items-center gap-1.5 font-semibold text-[#A78BFA] hover:text-white transition-colors"
                  >
                    {copiedAddress ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-[#34D399]" aria-hidden="true" />
                        <span className="text-[#34D399]">Copied</span>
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

              <div className="rounded-2xl bg-[#1C1E24] border border-white/15 p-5 hover:border-[#18F26A]/50 transition-colors">
                <div className="flex items-start gap-3.5">
                  <span className="w-10 h-10 rounded-xl bg-[#18F26A]/15 text-[#18F26A] flex items-center justify-center shrink-0">
                    <Mail className="w-5 h-5" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-neutral-400">
                      Direct Business Email
                    </p>
                    <a
                      href={`mailto:${COMPANY_INFO.email}`}
                      className="mt-1 block font-display text-base sm:text-lg font-bold text-white hover:text-[#6EA8FF] transition-colors truncate"
                    >
                      {COMPANY_INFO.email}
                    </a>
                    <p className="mt-1 text-xs text-neutral-400">
                      Send RFPs, system briefs, or architecture questions directly.
                    </p>
                  </div>
                </div>
              </div>

              <div className="rounded-2xl bg-[#1C1E24] border border-white/15 p-5 hover:border-[#34D399]/50 transition-colors">
                <div className="flex items-start gap-3.5">
                  <span className="w-10 h-10 rounded-xl bg-[#059669]/20 text-[#34D399] flex items-center justify-center shrink-0">
                    <Phone className="w-5 h-5" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-neutral-400">
                      Phone Number &amp; WhatsApp Desk
                    </p>
                    <a
                      href={COMPANY_INFO.phoneHref}
                      className="mt-1 block font-display text-base sm:text-lg font-bold text-white hover:text-[#6EA8FF] transition-colors tabular-nums"
                    >
                      {COMPANY_INFO.phoneDisplay}
                    </a>
                    <div className="mt-3 flex flex-wrap items-center gap-3">
                      <a
                        href={COMPANY_INFO.whatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#059669] hover:bg-[#047857] text-white text-xs font-bold transition-colors"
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

            <div className="rounded-2xl bg-gradient-to-br from-[#1C1E24] to-[#171B26] border border-[#2878FF]/30 p-5">
              <p className="text-xs font-bold uppercase tracking-[0.12em] text-[#6EA8FF]">
                {COMPANY_INFO.tagline}
              </p>
              <p className="mt-2 text-xs sm:text-sm text-neutral-300 leading-relaxed">
                Every enquiry is reviewed around your business objectives, existing tools, and
                operational bottlenecks—so your discovery call focuses straight on practical
                architecture.
              </p>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="h-full rounded-2xl bg-[#1C1E24] border border-white/15 p-6 sm:p-8 shadow-2xl">
              {receipt ? (
                <div className="py-10 space-y-5" role="status" aria-live="polite">
                  <div className="w-14 h-14 rounded-2xl bg-[#059669]/20 text-[#34D399] flex items-center justify-center">
                    <CheckCircle2 className="w-7 h-7" aria-hidden="true" />
                  </div>
                  <h3 className="font-display text-2xl sm:text-3xl font-bold text-white">
                    Consultation Request Confirmed
                  </h3>
                  <p className="text-sm sm:text-base text-neutral-300 leading-relaxed max-w-xl">
                    {receipt.message}
                  </p>
                  <div className="rounded-xl bg-black/35 border border-white/10 p-4 text-xs sm:text-sm text-neutral-300 space-y-1.5">
                    <p>
                      Reference ID:{' '}
                      <span className="font-bold text-white tabular-nums">
                        {receipt.referenceId}
                      </span>
                    </p>
                    <p>
                      Recorded at:{' '}
                      <span className="text-white tabular-nums">
                        {new Date(receipt.submittedAt).toLocaleString()}
                      </span>
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setReceipt(null)}
                    className="px-5 py-3 rounded-lg bg-[#18F26A] text-[#0A0E12] text-sm font-bold hover:bg-[#E2FF1A] transition-colors"
                  >
                    Submit Another Enquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 border-b border-white/10">
                    <div>
                      <h3 className="font-display text-xl font-bold text-white">
                        Project Consultation &amp; Scope Form
                      </h3>
                      <p className="text-xs text-neutral-400 mt-0.5">
                        Complete the form below or tap a quick capability to pre-fill your scope.
                      </p>
                    </div>
                    <span className="text-xs font-semibold text-[#34D399] inline-flex items-center gap-1.5 shrink-0">
                      <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>No obligation</span>
                    </span>
                  </div>

                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.1em] text-neutral-400 mb-2">
                      Quick Scope Selection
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
                            className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors ${
                              active
                                ? 'bg-[#165DFF] border-[#165DFF] text-white'
                                : 'bg-[#141519] border-white/15 text-neutral-300 hover:border-white/40 hover:text-white'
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
                      <label htmlFor="fullName" className="block text-xs font-semibold text-neutral-200 mb-1.5">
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
                        className="w-full px-4 py-3 rounded-lg bg-[#141519] border border-white/15 text-sm text-white placeholder:text-neutral-500 focus:outline-none focus:border-[#2878FF]"
                      />
                      {errors.fullName ? (
                        <p className="mt-1.5 text-xs text-[#E2FF1A]" role="alert">
                          {errors.fullName}
                        </p>
                      ) : null}
                    </div>

                    <div>
                      <label htmlFor="email" className="block text-xs font-semibold text-neutral-200 mb-1.5">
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
                        className="w-full px-4 py-3 rounded-lg bg-[#141519] border border-white/15 text-sm text-white placeholder:text-neutral-500 focus:outline-none focus:border-[#2878FF]"
                      />
                      {errors.email ? (
                        <p className="mt-1.5 text-xs text-[#E2FF1A]" role="alert">
                          {errors.email}
                        </p>
                      ) : null}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="phone" className="block text-xs font-semibold text-neutral-200 mb-1.5">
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
                        className="w-full px-4 py-3 rounded-lg bg-[#141519] border border-white/15 text-sm text-white placeholder:text-neutral-500 focus:outline-none focus:border-[#2878FF]"
                      />
                      {errors.phone ? (
                        <p className="mt-1.5 text-xs text-[#E2FF1A]" role="alert">
                          {errors.phone}
                        </p>
                      ) : null}
                    </div>

                    <div>
                      <label htmlFor="company" className="block text-xs font-semibold text-neutral-200 mb-1.5">
                        Company / Organization
                      </label>
                      <input
                        id="company"
                        name="company"
                        type="text"
                        value={form.company}
                        onChange={(e) => updateField('company', e.target.value)}
                        placeholder="Organization name"
                        className="w-full px-4 py-3 rounded-lg bg-[#141519] border border-white/15 text-sm text-white placeholder:text-neutral-500 focus:outline-none focus:border-[#2878FF]"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="cityAddress" className="block text-xs font-semibold text-neutral-200 mb-1.5">
                        City / Office Address
                      </label>
                      <input
                        id="cityAddress"
                        name="cityAddress"
                        type="text"
                        value={cityAddress}
                        onChange={(e) => setCityAddress(e.target.value)}
                        placeholder="City, State or Full Address"
                        className="w-full px-4 py-3 rounded-lg bg-[#141519] border border-white/15 text-sm text-white placeholder:text-neutral-500 focus:outline-none focus:border-[#2878FF]"
                      />
                    </div>

                    <div>
                      <label htmlFor="timeline" className="block text-xs font-semibold text-neutral-200 mb-1.5">
                        Target Timeline
                      </label>
                      <select
                        id="timeline"
                        name="timeline"
                        value={timeline}
                        onChange={(e) => setTimeline(e.target.value)}
                        className="w-full px-4 py-3 rounded-lg bg-[#141519] border border-white/15 text-sm text-white focus:outline-none focus:border-[#2878FF]"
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
                    <label htmlFor="requiredService" className="block text-xs font-semibold text-neutral-200 mb-1.5">
                      Required Service *
                    </label>
                    <select
                      id="requiredService"
                      name="requiredService"
                      required
                      value={form.requiredService}
                      onChange={(e) => updateField('requiredService', e.target.value)}
                      aria-invalid={Boolean(errors.requiredService)}
                      className="w-full px-4 py-3 rounded-lg bg-[#141519] border border-white/15 text-sm text-white focus:outline-none focus:border-[#2878FF]"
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
                      <p className="mt-1.5 text-xs text-[#E2FF1A]" role="alert">
                        {errors.requiredService}
                      </p>
                    ) : null}
                  </div>

                  <div>
                    <label htmlFor="projectDetails" className="block text-xs font-semibold text-neutral-200 mb-1.5">
                      Project Details &amp; Workflows *
                    </label>
                    <textarea
                      id="projectDetails"
                      name="projectDetails"
                      rows={5}
                      required
                      value={form.projectDetails}
                      onChange={(e) => updateField('projectDetails', e.target.value)}
                      placeholder="Share your business workflows, key goals, team size, existing ERP/CRM systems, or desired timeline..."
                      aria-invalid={Boolean(errors.projectDetails)}
                      className="w-full px-4 py-3 rounded-lg bg-[#141519] border border-white/15 text-sm text-white placeholder:text-neutral-500 focus:outline-none focus:border-[#2878FF]"
                    />
                    {errors.projectDetails ? (
                      <p className="mt-1.5 text-xs text-[#E2FF1A]" role="alert">
                        {errors.projectDetails}
                      </p>
                    ) : null}
                  </div>

                  {serverError ? (
                    <div
                      role="alert"
                      className="rounded-lg bg-[#E2FF1A]/15 border border-[#E2FF1A]/45 px-4 py-3 text-xs text-[#E2FF1A]"
                    >
                      {serverError}
                    </div>
                  ) : null}

                  <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <motion.button
                      type="submit"
                      disabled={submitting}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      className="group inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-lg bg-[#18F26A] text-[#0A0E12] text-sm font-bold hover:bg-[#E2FF1A] disabled:opacity-60 transition-colors whitespace-nowrap cursor-pointer"
                    >
                      <span>{submitting ? 'Submitting Request...' : "Let's Start Your Project"}</span>
                      <ArrowRight
                        className="w-4 h-4 transition-transform group-hover:translate-x-1"
                        aria-hidden="true"
                      />
                    </motion.button>
                    <p className="text-xs text-neutral-400">
                      Your details are never shared or sold.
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
