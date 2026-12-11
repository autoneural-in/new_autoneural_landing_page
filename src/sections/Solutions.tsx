import { useEffect, useState } from 'react';
import { ArrowRight, Bot, Boxes, Database, LineChart } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { COMPANY_INFO } from '../data/company';
import { SectionHeader } from '../components/SectionHeader';
import { ResilientImage } from '../components/ResilientImage';
import { ScrollReveal } from '../components/ScrollReveal';
import { prefersReducedMotion } from '../utils/gsapSetup';

interface SolutionPillar {
  id: string;
  label: string;
  title: string;
  description: string;
  imageUrl: string;
  imageAlt: string;
  serviceTarget: string;
  capabilities: string[];
  workflowDemo: {
    heading: string;
    rows: { label: string; value: string }[];
  };
}

const SOLUTION_PILLARS: SolutionPillar[] = [
  {
    id: 'ai-agents',
    label: 'AI Agents & Automation',
    title: 'AI Agents & Intelligent Automation',
    description:
      'Conversational voice and WhatsApp agents grounded in your approved knowledge sources, paired with document extraction and multi-step business workflows.',
    imageUrl: COMPANY_INFO.homepageAssets.aiAgent,
    imageAlt: 'AI agent workflow and conversational automation visualization',
    serviceTarget: 'AI Agent Development',
    capabilities: [
      'Inbound AI voice qualification & appointment booking',
      'Bilingual WhatsApp Business dealer & support assistants',
      'Automated invoice OCR & purchase-order reconciliation',
    ],
    workflowDemo: {
      heading: 'Operational Workflow Blueprint',
      rows: [
        { label: 'Channel', value: 'Voice Call · WhatsApp Business · Email' },
        { label: 'Knowledge Source', value: 'Approved Docs · Live ERP Stock · CRM' },
        { label: 'Escalation Rule', value: 'High-value orders & exceptions routed to team' },
      ],
    },
  },
  {
    id: 'saas-software',
    label: 'Custom Software & SaaS',
    title: 'Custom Software & SaaS Products',
    description:
      'Multi-tenant SaaS platforms, customer portals, and offline-capable operational applications built from product discovery through production launch.',
    imageUrl: COMPANY_INFO.homepageAssets.saas,
    imageAlt: 'SaaS product interface and engineering workspace',
    serviceTarget: 'SaaS Product Development',
    capabilities: [
      'POC & MVP validation with scalable clean architecture',
      'Tenant-aware SaaS foundations & subscription billing',
      'Shop-floor & field inspection portals with offline sync',
    ],
    workflowDemo: {
      heading: 'Product Architecture Blueprint',
      rows: [
        { label: 'Application Tier', value: 'React / Next.js · TypeScript · Mobile Web' },
        { label: 'Platform Controls', value: 'Role-based access · Audit trails · REST APIs' },
        { label: 'Release Cadence', value: 'CI/CD pipelines · Automated QA validation' },
      ],
    },
  },
  {
    id: 'crm-erp',
    label: 'CRM, ERP & Systems',
    title: 'CRM, ERP & Connected Business Systems',
    description:
      'Replace disconnected spreadsheets with unified CRM lead pipelines and custom ERP modules connecting inventory, procurement, orders, and accounts.',
    imageUrl: COMPANY_INFO.homepageAssets.developers,
    imageAlt: 'Software engineers building connected CRM and ERP platforms',
    serviceTarget: 'CRM Development',
    capabilities: [
      'Omnichannel lead capture across site, portals & Instagram',
      'Automated scoring & sub-minute sales advisor assignment',
      'Unified stock, purchase, order & accounting synchronization',
    ],
    workflowDemo: {
      heading: 'Connected System Blueprint',
      rows: [
        { label: 'Lead Intake', value: 'Website Forms · Property Portals · Social' },
        { label: 'ERP Core', value: 'Inventory · Purchase Orders · Billing · Staff' },
        { label: 'Outcome Focus', value: 'Faster lead response & clean operational handoffs' },
      ],
    },
  },
  {
    id: 'data-growth',
    label: 'Data & Digital Growth',
    title: 'Data, Intelligence & Digital Growth',
    description:
      'Consolidate operational metrics into real-time KPI screens while strengthening search, generative-engine visibility (GEO/AEO), and lead acquisition.',
    imageUrl: COMPANY_INFO.homepageAssets.planning,
    imageAlt: 'Analytics and growth planning session',
    serviceTarget: 'Data & Analytics',
    capabilities: [
      'Automated data pipelines replacing manual morning reports',
      'Executive shipment, finance & sales KPI dashboards',
      'Technical SEO, structured schema & performance marketing',
    ],
    workflowDemo: {
      heading: 'Intelligence & Growth Blueprint',
      rows: [
        { label: 'Data Layer', value: 'Automated ETL · PostgreSQL · BI Dashboards' },
        { label: 'Visibility Engine', value: 'Technical SEO · GEO & AEO Structured Data' },
        { label: 'Decision Loop', value: 'Single operational screen for leadership teams' },
      ],
    },
  },
];

const AUTO_CYCLE_MS = 4600;

interface SolutionsProps {
  onEnquireService: (serviceName: string) => void;
}

export function Solutions({ onEnquireService }: SolutionsProps) {
  const [selectedId, setSelectedId] = useState<string>(SOLUTION_PILLARS[0].id);
  const [isPaused, setIsPaused] = useState<boolean>(() => prefersReducedMotion());
  const current = SOLUTION_PILLARS.find((item) => item.id === selectedId) ?? SOLUTION_PILLARS[0];

  useEffect(() => {
    if (isPaused || prefersReducedMotion()) return;

    const timer = window.setInterval(() => {
      setSelectedId((prevId) => {
        const idx = SOLUTION_PILLARS.findIndex((p) => p.id === prevId);
        const nextIdx = (idx + 1) % SOLUTION_PILLARS.length;
        return SOLUTION_PILLARS[nextIdx].id;
      });
    }, AUTO_CYCLE_MS);

    return () => window.clearInterval(timer);
  }, [isPaused]);

  const renderIcon = (id: string) => {
    switch (id) {
      case 'ai-agents':
        return <Bot className="w-4 h-4 shrink-0" aria-hidden="true" />;
      case 'saas-software':
        return <Boxes className="w-4 h-4 shrink-0" aria-hidden="true" />;
      case 'crm-erp':
        return <Database className="w-4 h-4 shrink-0" aria-hidden="true" />;
      default:
        return <LineChart className="w-4 h-4 shrink-0" aria-hidden="true" />;
    }
  };

  return (
    <section
      id="solutions"
      className="py-20 sm:py-24 bg-white border-b border-black/10"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(prefersReducedMotion())}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Production Systems"
          eyebrowAccent="blue"
          title="Beyond Services. Real Business Systems."
          highlightWord="Real Business Systems."
          description="Automatically cycles through our four core capability pillars—or click any pillar to inspect how AutoNeural combines engineering, automation, and analytics."
        />

        <ScrollReveal
          staggerSelector="[role=tab]"
          stagger={0.07}
          y={20}
          className="mt-10"
        >
          <div
            role="tablist"
            aria-label="Core solution pillars"
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3"
          >
            {SOLUTION_PILLARS.map((pillar) => {
              const active = pillar.id === selectedId;
              return (
                <button
                  key={pillar.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedId(pillar.id)}
                  className={`relative overflow-hidden flex items-center gap-3 px-4 py-3.5 rounded-xl border text-left transition-all duration-200 cursor-pointer ${
                    active
                      ? 'bg-[#111111] text-white border-[#111111] shadow-sm'
                      : 'bg-[#F3F7FC] text-[#111111] border-black/10 hover:border-[#18F26A] hover:-translate-y-0.5'
                  }`}
                >
                  <span className={active ? 'text-[#18F26A]' : 'text-[#165DFF]'}>
                    {renderIcon(pillar.id)}
                  </span>
                  <span className="text-sm font-semibold whitespace-nowrap truncate">
                    {pillar.label}
                  </span>
                  {active ? (
                    <motion.span
                      key={`${pillar.id}-${isPaused ? 'paused' : 'running'}`}
                      aria-hidden="true"
                      initial={{ scaleX: 0 }}
                      animate={{ scaleX: isPaused ? 1 : 1 }}
                      transition={{
                        duration: isPaused ? 0.2 : AUTO_CYCLE_MS / 1000,
                        ease: 'linear',
                      }}
                      style={{ transformOrigin: 'left' }}
                      className="absolute bottom-0 inset-x-0 h-[3px] bg-gradient-to-r from-[#18F26A] via-[#06B6D4] to-[#E2FF1A]"
                    />
                  ) : null}
                </button>
              );
            })}
          </div>
        </ScrollReveal>

        <div className="mt-8 rounded-2xl bg-[#F3F7FC] border border-black/10 overflow-hidden">
          <AnimatePresence mode="wait">
            <motion.div
              key={current.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.28, ease: [0.2, 0.8, 0.2, 1] }}
              className="grid grid-cols-1 lg:grid-cols-12 items-stretch"
            >
              <div className="lg:col-span-6 relative min-h-[280px] lg:min-h-[420px] overflow-hidden group">
                <ResilientImage
                  src={current.imageUrl}
                  alt={current.imageAlt}
                  fallbackLabel={current.title}
                  containerClassName="w-full h-full"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
              </div>

              <div className="lg:col-span-6 p-7 sm:p-10 flex flex-col justify-between gap-6">
                <div>
                  <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#111111]">
                    {current.title}
                  </h3>
                  <p className="mt-3 text-sm sm:text-base text-[#4A4A4A] leading-relaxed">
                    {current.description}
                  </p>

                  <ul className="mt-6 space-y-2.5">
                    {current.capabilities.map((cap) => (
                      <li key={cap} className="flex items-start gap-2.5 text-sm text-[#242424]">
                        <span className="text-[#04783A] font-bold mt-0.5">·</span>
                        <span>{cap}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-6 rounded-xl bg-white border border-black/10 p-4">
                    <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#0284C7]">
                      {current.workflowDemo.heading}
                    </p>
                    <dl className="mt-3 space-y-2">
                      {current.workflowDemo.rows.map((row) => (
                        <div
                          key={row.label}
                          className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 text-xs border-t border-black/5 pt-2 first:border-t-0 first:pt-0"
                        >
                          <dt className="font-semibold text-[#595959]">{row.label}</dt>
                          <dd className="font-medium text-[#111111]">{row.value}</dd>
                        </div>
                      ))}
                    </dl>
                  </div>
                </div>

                <div>
                  <button
                    type="button"
                    onClick={() => onEnquireService(current.serviceTarget)}
                    className="group inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-[#18F26A] text-[#0A0E12] text-sm font-bold hover:bg-[#E2FF1A] transition-colors cursor-pointer shadow-xs"
                  >
                    <span>Discuss {current.label}</span>
                    <ArrowRight
                      className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </button>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
