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
    title: 'AI Agents & Automation',
    description:
      'Voice and WhatsApp agents grounded in your docs—automating support, orders, and invoice workflows.',
    imageUrl: COMPANY_INFO.homepageAssets.aiAgent,
    imageAlt: 'AI agent workflow and conversational automation visualization',
    serviceTarget: 'AI Agent Development',
    capabilities: [
      '24/7 AI voice qualification & booking',
      'Bilingual WhatsApp dealer bots synced to ERP',
      'Automated invoice OCR & PO matching',
    ],
    workflowDemo: {
      heading: 'Operational Blueprint',
      rows: [
        { label: 'Channel', value: 'Voice · WhatsApp Business · Email' },
        { label: 'Knowledge', value: 'Approved Docs · Live ERP · CRM' },
        { label: 'Escalation', value: 'High-value deals routed to your team' },
      ],
    },
  },
  {
    id: 'saas-software',
    label: 'Custom Software & SaaS',
    title: 'Custom Software & SaaS',
    description:
      'Multi-tenant SaaS products, client portals, and offline field apps built from discovery to launch.',
    imageUrl: COMPANY_INFO.homepageAssets.saas,
    imageAlt: 'SaaS product interface and engineering workspace',
    serviceTarget: 'SaaS Product Development',
    capabilities: [
      'MVP validation & scalable architecture',
      'Tenant-aware SaaS & billing workflows',
      'Offline-first shop-floor & field portals',
    ],
    workflowDemo: {
      heading: 'Product Blueprint',
      rows: [
        { label: 'Frontend', value: 'React / Next.js · TypeScript' },
        { label: 'Security', value: 'Role access · Audit trails · APIs' },
        { label: 'Delivery', value: 'CI/CD pipelines · Automated QA' },
      ],
    },
  },
  {
    id: 'crm-erp',
    label: 'CRM, ERP & Systems',
    title: 'CRM, ERP & Connected Systems',
    description:
      'Replace fragmented spreadsheets with unified CRM lead routing and custom ERP inventory cores.',
    imageUrl: COMPANY_INFO.homepageAssets.developers,
    imageAlt: 'Software engineers building connected CRM and ERP platforms',
    serviceTarget: 'CRM Development',
    capabilities: [
      'Omnichannel lead capture across web & social',
      'Automated scoring & sub-minute routing',
      'Unified stock, purchase, GST & billing',
    ],
    workflowDemo: {
      heading: 'System Blueprint',
      rows: [
        { label: 'Intake', value: 'Website · Portals · Instagram' },
        { label: 'ERP Core', value: 'Inventory · Orders · Billing · Staff' },
        { label: 'Outcome', value: 'Faster responses & zero data silos' },
      ],
    },
  },
  {
    id: 'data-growth',
    label: 'Data & Digital Growth',
    title: 'Data, BI & Digital Growth',
    description:
      'Live executive KPI dashboards paired with technical SEO, AI search (GEO/AEO), and paid growth.',
    imageUrl: COMPANY_INFO.homepageAssets.planning,
    imageAlt: 'Analytics and growth planning session',
    serviceTarget: 'Data & Analytics',
    capabilities: [
      'Automated data pipelines replacing manual reports',
      'Live shipment, finance & sales KPI screens',
      'Technical SEO, GEO/AEO & tracked campaigns',
    ],
    workflowDemo: {
      heading: 'Growth Blueprint',
      rows: [
        { label: 'Data', value: 'Automated ETL · PostgreSQL · BI' },
        { label: 'Search', value: 'Technical SEO · GEO & AEO Schema' },
        { label: 'Decision', value: 'Single operational truth for leaders' },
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
          description="Auto-cycles across our four core systems—or click any tab to inspect."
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
                      ? 'glossy-black text-white border-[#090A0D]'
                      : 'bg-[#F6F8FB] text-[#090A0D] border-black/10 hover:border-[#090A0D] hover:-translate-y-0.5'
                  }`}
                >
                  <span className={active ? 'text-[#D6BE96]' : 'text-[#1D4ED8]'}>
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
                      className="absolute bottom-0 inset-x-0 h-[3px] bg-gradient-to-r from-[#D6BE96] via-white to-[#93C5FD]"
                    />
                  ) : null}
                </button>
              );
            })}
          </div>
        </ScrollReveal>

        <div className="mt-8 rounded-2xl bg-[#F6F8FB] border border-black/10 overflow-hidden">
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
                  <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#090A0D]">
                    {current.title}
                  </h3>
                  <p className="mt-3 text-sm sm:text-base text-[#475569] leading-relaxed">
                    {current.description}
                  </p>

                  <ul className="mt-6 space-y-2.5">
                    {current.capabilities.map((cap) => (
                      <li key={cap} className="flex items-start gap-2.5 text-sm text-[#1E293B]">
                        <span className="text-[#090A0D] font-bold mt-0.5">·</span>
                        <span>{cap}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-6 rounded-xl bg-white border border-black/10 p-4">
                    <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#1D4ED8]">
                      {current.workflowDemo.heading}
                    </p>
                    <dl className="mt-3 space-y-2">
                      {current.workflowDemo.rows.map((row) => (
                        <div
                          key={row.label}
                          className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 text-xs border-t border-black/5 pt-2 first:border-t-0 first:pt-0"
                        >
                          <dt className="font-semibold text-[#64748B]">{row.label}</dt>
                          <dd className="font-medium text-[#090A0D]">{row.value}</dd>
                        </div>
                      ))}
                    </dl>
                  </div>
                </div>

                <div>
                  <button
                    type="button"
                    onClick={() => onEnquireService(current.serviceTarget)}
                    className="group inline-flex items-center gap-2 px-5 py-3 rounded-lg glossy-black text-sm font-semibold transition-all cursor-pointer"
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
