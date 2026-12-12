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
    eyebrow: 'AI Engineering · Software · Automation',
    headlineLines: ['Build Smarter.', 'Automate More.', 'Scale Faster.'],
    accentLineIndex: 1,
    accentColor: 'blue',
    description:
      'Custom AI agents, software platforms, and automations built to replace manual work at scale.',
    primaryCtaLabel: 'Start Your Project',
    primaryCtaHref: '#contact',
    secondaryCtaLabel: 'See Results',
    secondaryCtaHref: '#portfolio',
    highlights: [
      'Engineered around your exact workflow',
      'Voice AI, WhatsApp & RAG agents',
      'Strategy, build & managed support',
      'Kolkata HQ · Global Delivery',
    ],
    visualVariant: 'ai-core',
  },
  {
    id: 'verified-outcomes',
    eyebrow: 'Verified Client Impact',
    headlineLines: ['AI Agents Built', 'For Live', 'Operations.'],
    accentLineIndex: 0,
    accentColor: 'red',
    description:
      'From live-ERP WhatsApp bots to automated invoice matching—measurable ROI from week one.',
    primaryCtaLabel: 'Plan AI Rollout',
    primaryCtaHref: '#contact',
    secondaryCtaLabel: 'View Case Studies',
    secondaryCtaHref: '#portfolio',
    highlights: [
      '68% fewer dealer queries (Export)',
      '92% invoices auto-matched (Healthcare)',
      '<60s lead routing (Real Estate)',
      '0 inspection paperwork (Manufacturing)',
    ],
    visualVariant: 'fanned-cases',
  },
  {
    id: 'custom-platforms',
    eyebrow: 'SaaS · Custom CRM & ERP · Cloud',
    headlineLines: ['One Unified', 'Platform.', 'Zero Silos.'],
    accentLineIndex: 0,
    accentColor: 'blue',
    description:
      'Replace fragmented spreadsheets with custom CRMs, unified ERPs, and offline-ready portals.',
    primaryCtaLabel: 'Architect Platform',
    primaryCtaHref: '#contact',
    secondaryCtaLabel: 'Explore 21 Services',
    secondaryCtaHref: '#services',
    highlights: [
      'Multi-tenant SaaS MVP to scale',
      'Unified stock, GST & order sync',
      'Sub-minute lead scoring & routing',
      'Managed cloud & automated QA',
    ],
    visualVariant: 'erp-stack',
  },
  {
    id: 'voice-and-analytics',
    eyebrow: 'Voice AI · Live BI · Delivery',
    headlineLines: ['Answer Every', 'Enquiry.', 'Act Instantly.'],
    accentLineIndex: 1,
    accentColor: 'red',
    description:
      'Pair 24/7 Voice & WhatsApp intake with live executive KPI screens in one place.',
    primaryCtaLabel: 'Book Strategy Call',
    primaryCtaHref: '#contact',
    secondaryCtaLabel: 'View 21 Services',
    secondaryCtaHref: '#services',
    highlights: [
      '24/7 voice qualification & booking',
      '6 hrs/day reporting eliminated',
      'Grounded in approved documents',
      'Discover to Live in 6 phases',
    ],
    visualVariant: 'voice-intake',
  },
];
