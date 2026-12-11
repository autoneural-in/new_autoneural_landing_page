export interface HeroSlideData {
  id: string;
  eyebrow: string;
  headlineLines: string[];
  accentLineIndex: number;
  accentColor: 'red' | 'blue';
  description: string;
  primaryCtaLabel: string;
  primaryCtaHref: string;
  secondaryCtaLabel: string;
  secondaryCtaHref: string;
  highlights: string[];
  visualVariant: 'ai-core' | 'fanned-cases' | 'erp-stack' | 'voice-intake';
}

export const HERO_SLIDES: HeroSlideData[] = [
  {
    id: 'ai-engineering',
    eyebrow: 'AI Engineering · Software · Automation · Growth',
    headlineLines: ['Build Smarter.', 'Automate More.', 'Grow Faster.'],
    accentLineIndex: 1,
    accentColor: 'blue',
    description:
      'We engineer intelligent AI agents, custom software and business automation systems that help businesses eliminate repetitive work, capture more opportunities and scale with confidence.',
    primaryCtaLabel: "Let's Build Your Solution",
    primaryCtaHref: '#contact',
    secondaryCtaLabel: 'Explore Our Work',
    secondaryCtaHref: '#portfolio',
    highlights: [
      'Custom-built around your business requirements',
      'AI agents, voice workflows & WhatsApp automation',
      'End-to-end strategy, engineering & support',
      'Kolkata, India · Consultancy. Analytics. Solutions.',
    ],
    visualVariant: 'ai-core',
  },
  {
    id: 'verified-outcomes',
    eyebrow: 'Production AI & Automation Deployments',
    headlineLines: ['Deploy AI Agents', 'That Connect To', 'Live Operations.'],
    accentLineIndex: 0,
    accentColor: 'red',
    description:
      'From bilingual WhatsApp dealer assistants synced to ERP stock to automated supplier invoice matching—our systems turn repetitive operational queues into measurable efficiency.',
    primaryCtaLabel: 'Plan Your AI Deployment',
    primaryCtaHref: '#contact',
    secondaryCtaLabel: 'Inspect Case Studies',
    secondaryCtaHref: '#portfolio',
    highlights: [
      '68% fewer routine dealer queries (Seafood Export)',
      '92% invoices auto-matched to POs (Healthcare)',
      '<60s omnichannel lead routing (Real Estate)',
      '0 shop-floor inspection paperwork (Manufacturing)',
    ],
    visualVariant: 'fanned-cases',
  },
  {
    id: 'custom-platforms',
    eyebrow: 'SaaS · Custom CRM & ERP · Cloud Engineering',
    headlineLines: ['Connected Systems', 'Shaped Around', 'Your Workflow.'],
    accentLineIndex: 0,
    accentColor: 'blue',
    description:
      'Replace fragmented spreadsheets with purpose-built CRM lead pipelines, unified ERP inventory and finance cores, and offline-capable portals built for daily operational speed.',
    primaryCtaLabel: 'Architect Your Platform',
    primaryCtaHref: '#contact',
    secondaryCtaLabel: 'View 21 Capabilities',
    secondaryCtaHref: '#services',
    highlights: [
      'Multi-tenant SaaS MVP & full product engineering',
      'Unified inventory, procurement, GST & orders',
      'Sub-minute lead capture & sales team assignment',
      'Managed cloud architecture & automated QA',
    ],
    visualVariant: 'erp-stack',
  },
  {
    id: 'voice-and-analytics',
    eyebrow: 'Voice AI · Data & BI · Consultative Delivery',
    headlineLines: ['Capture Every', 'Inbound Lead.', 'Act On Live Data.'],
    accentLineIndex: 1,
    accentColor: 'red',
    description:
      'Pair 24/7 conversational voice and WhatsApp qualification with consolidated KPI dashboards so leadership teams respond faster and operate from one source of truth.',
    primaryCtaLabel: 'Book a Strategy Call',
    primaryCtaHref: '#contact',
    secondaryCtaLabel: 'Explore 21 Services',
    secondaryCtaHref: '#services',
    highlights: [
      '24/7 conversational voice qualification & booking',
      '6 hrs/day manual logistics reporting removed',
      'RAG retrieval grounded in approved documents',
      'Six-phase delivery from Discover to Optimise',
    ],
    visualVariant: 'voice-intake',
  },
];
