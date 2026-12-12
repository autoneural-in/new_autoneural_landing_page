export const COMPANY_INFO = {
  legalName: 'AutoNeural Solutions Private Limited',
  shortName: 'AutoNeural',
  tagline: 'Consultancy. Analytics. Solutions.',
  email: 'info@autoneural.in',
  phoneDisplay: '+91 62979 27642',
  phoneHref: 'tel:+916297927642',
  whatsappUrl: 'https://wa.me/916297927642',
  websiteUrl: 'https://autoneural.in',
  address:
    '5th Floor, Yamuna Building, 86 Golaghata Road, Dakshindari, South Dum Dum, Kolkata, West Bengal 700048, India',
  cityCountry: 'Kolkata, India',
  logoSrc: '/assets/aistudio/Screenshot_2026-12-11_at_13.41.55_8e632cad.png',
  socials: [
    { name: 'LinkedIn', url: 'https://www.linkedin.com/company/autoneural/' },
    { name: 'Instagram', url: 'https://www.instagram.com/autoneural.in/' },
    { name: 'Facebook', url: 'https://www.facebook.com/autoneural/' },
    { name: 'YouTube', url: 'https://www.youtube.com/@AUTONEURAL_in' },
  ],
  legalLinks: [
    { name: 'Privacy', url: 'https://autoneural.in/privacy' },
    { name: 'Terms', url: 'https://autoneural.in/terms' },
    { name: 'Cookies', url: 'https://autoneural.in/cookies' },
    { name: 'Security', url: 'https://autoneural.in/security' },
    { name: 'Accessibility', url: 'https://autoneural.in/accessibility' },
    { name: 'Sitemap', url: 'https://autoneural.in/sitemap' },
  ],
  homepageAssets: {
    office: '/src/assets/images/hero_ai_command_deck_1796993551000.jpg',
    building: '/src/assets/images/hero_ai_command_deck_1796993551000.jpg',
    developers: '/src/assets/images/case_manufacturing_erp_1796993553981.jpg',
    planning: '/src/assets/images/case_logistics_analytics_1796993551975.jpg',
    onboarding: '/src/assets/images/case_healthcare_automation_1796993552798.jpg',
    teamWorkshop: '/src/assets/images/hero_ai_command_deck_1796993551000.jpg',
    aiAgent: '/src/assets/images/hero_ai_command_deck_1796993551000.jpg',
    saas: '/src/assets/images/case_healthcare_automation_1796993552798.jpg',
  },
};

export interface VerifiedStat {
  id: string;
  targetNumber: number;
  suffix: string;
  label: string;
  detail: string;
  accent: 'red' | 'blue';
}

export const VERIFIED_STATS: VerifiedStat[] = [
  {
    id: 'services',
    targetNumber: 21,
    suffix: '',
    label: 'Specialised Services',
    detail: 'AI, engineering, cloud, data & growth',
    accent: 'red',
  },
  {
    id: 'industries',
    targetNumber: 11,
    suffix: '',
    label: 'Industries Served',
    detail: 'Manufacturing to healthcare operations',
    accent: 'blue',
  },
  {
    id: 'pillars',
    targetNumber: 3,
    suffix: '',
    label: 'Core Pillars',
    detail: 'Consultancy, analytics & build',
    accent: 'red',
  },
  {
    id: 'partners',
    targetNumber: 100,
    suffix: '+',
    label: 'Partners Supported',
    detail: 'Discovery through live deployment',
    accent: 'blue',
  },
];

export interface CaseStudyItem {
  id: string;
  sector: string;
  service: string;
  metricValue: string;
  metricLabel: string;
  title: string;
  description: string;
  technologies: string[];
  url: string;
  imageUrl: string;
  accent: 'red' | 'blue';
}

export const VERIFIED_CASE_STUDIES: CaseStudyItem[] = [
  {
    id: 'seafood-export',
    sector: 'Seafood export',
    service: 'AI Agent Development',
    metricValue: '68%',
    metricLabel: 'fewer routine queries',
    title: 'WhatsApp Dealer AI Assistant',
    description:
      'Answers stock and pricing questions live from ERP and routes high-value export orders to sales.',
    technologies: ['WhatsApp Business', 'LLMs & RAG', 'Live ERP API'],
    url: 'https://autoneural.in/insights/case-studies/seafood-export-whatsapp-assistant',
    imageUrl: '/src/assets/images/case_seafood_whatsapp_1796993551117.jpg',
    accent: 'red',
  },
  {
    id: 'logistics',
    sector: 'Logistics',
    service: 'Data & Analytics',
    metricValue: '6 hrs',
    metricLabel: 'reporting saved daily',
    title: 'Unified Fleet & Shipment Screen',
    description:
      'Live dispatch, delays, and driver metrics in one view—replacing four manual morning spreadsheets.',
    technologies: ['Data Pipelines', 'KPI Dashboards', 'Automated BI'],
    url: 'https://autoneural.in/insights/case-studies/logistics-operations-dashboard',
    imageUrl: '/src/assets/images/case_logistics_analytics_1796993551975.jpg',
    accent: 'blue',
  },
  {
    id: 'interior-design',
    sector: 'Interior design',
    service: 'Website Development',
    metricValue: '2.4x',
    metricLabel: 'more qualified enquiries',
    title: 'High-Speed Architectural Portfolio',
    description:
      'Visual portfolio with conversational intake, structured schema, and a 98 Lighthouse score.',
    technologies: ['React & Next.js', 'Structured Data', 'Smart Intake'],
    url: 'https://autoneural.in/insights/case-studies/interior-design-website',
    imageUrl: '/src/assets/images/case_interior_web_1796993553014.jpg',
    accent: 'red',
  },
  {
    id: 'healthcare',
    sector: 'Healthcare',
    service: 'AI Automation',
    metricValue: '92%',
    metricLabel: 'invoices auto-processed',
    title: 'Automated Invoice & PO Matcher',
    description:
      'Extracts emailed supplier PDFs, matches purchase orders, and flags only true exceptions.',
    technologies: ['Document AI', 'Workflow AI', 'ERP Matching'],
    url: 'https://autoneural.in/insights/case-studies/healthcare-invoice-processing',
    imageUrl: '/src/assets/images/case_healthcare_automation_1796993552798.jpg',
    accent: 'blue',
  },
  {
    id: 'real-estate',
    sector: 'Real estate',
    service: 'CRM Development',
    metricValue: '<60s',
    metricLabel: 'first response per lead',
    title: 'Omnichannel Lead Scoring & Router',
    description:
      'Captures website, portal, and Instagram enquiries—scoring and routing to advisors under 60 seconds.',
    technologies: ['Custom CRM', 'Lead Scoring', 'Webhook Sync'],
    url: 'https://autoneural.in/insights/case-studies/real-estate-lead-router',
    imageUrl: '/src/assets/images/hero_ai_command_deck_1796993551000.jpg',
    accent: 'red',
  },
  {
    id: 'manufacturing',
    sector: 'Manufacturing',
    service: 'Custom Software & Web Apps',
    metricValue: '0',
    metricLabel: 'paperwork inspections left',
    title: 'Shop-Floor Tablet Inspection App',
    description:
      'Offline-ready tablet checklists with photo capture and instant ERP defect escalation.',
    technologies: ['Offline Web App', 'Photo Capture', 'Defect Sync'],
    url: 'https://autoneural.in/insights/case-studies/manufacturing-inspection-portal',
    imageUrl: '/src/assets/images/case_manufacturing_erp_1796993553981.jpg',
    accent: 'blue',
  },
];

export interface IndustrySolutionItem {
  id: string;
  name: string;
  challenge: string;
  solution: string;
  benefitLabel: 'Verified Case Outcome' | 'Illustrative Solution Benefit';
  benefitText: string;
  recommendedService: string;
  caseStudyUrl?: string;
}

export const INDUSTRY_SOLUTIONS: IndustrySolutionItem[] = [
  {
    id: 'manufacturing',
    name: 'Manufacturing',
    challenge: 'Paper shop-floor checks and disconnected stock and defect logs.',
    solution: 'Offline tablet inspection portals synced directly with ERP defect queues.',
    benefitLabel: 'Verified Case Outcome',
    benefitText: '0 inspection paperwork left in live shop-floor rollout.',
    recommendedService: 'Custom Software & Web Apps',
    caseStudyUrl: 'https://autoneural.in/insights/case-studies/manufacturing-inspection-portal',
  },
  {
    id: 'healthcare',
    name: 'Healthcare',
    challenge: 'Heavy invoice volume, manual PO checks, and intake bottlenecks.',
    solution: 'Document extraction pipelines with automated PO matching and exception queues.',
    benefitLabel: 'Verified Case Outcome',
    benefitText: '92% of supplier invoices processed automatically.',
    recommendedService: 'AI Automation',
    caseStudyUrl: 'https://autoneural.in/insights/case-studies/healthcare-invoice-processing',
  },
  {
    id: 'logistics',
    name: 'Logistics',
    challenge: 'Shipment and fleet metrics trapped in daily manual spreadsheets.',
    solution: 'One live dashboard unifying dispatch, route delays, and driver KPIs.',
    benefitLabel: 'Verified Case Outcome',
    benefitText: '6 hours of daily manual reporting eliminated.',
    recommendedService: 'Data & Analytics',
    caseStudyUrl: 'https://autoneural.in/insights/case-studies/logistics-operations-dashboard',
  },
  {
    id: 'real-estate',
    name: 'Real Estate',
    challenge: 'Slow manual follow-ups across property portals, web, and Instagram.',
    solution: 'Custom CRM capture, instant lead scoring, and automated advisor routing.',
    benefitLabel: 'Verified Case Outcome',
    benefitText: '<60s first response across every inbound lead channel.',
    recommendedService: 'CRM Development',
    caseStudyUrl: 'https://autoneural.in/insights/case-studies/real-estate-lead-router',
  },
  {
    id: 'seafood-export',
    name: 'Seafood & Export Trade',
    challenge: 'Repeated dealer requests for live stock, rates, and order status.',
    solution: 'Bilingual WhatsApp AI wired straight into live ERP inventory.',
    benefitLabel: 'Verified Case Outcome',
    benefitText: '68% fewer routine dealer queries reaching sales.',
    recommendedService: 'AI Agent Development',
    caseStudyUrl: 'https://autoneural.in/insights/case-studies/seafood-export-whatsapp-assistant',
  },
  {
    id: 'supply-chain',
    name: 'Supply Chain',
    challenge: 'Disconnected demand signals and multi-warehouse planning cycles.',
    solution: 'Integrated Business Planning connecting procurement, stock, and finance.',
    benefitLabel: 'Illustrative Solution Benefit',
    benefitText: 'Illustrative: Real-time stock visibility from procurement to dispatch.',
    recommendedService: 'Supply Chain & Planning',
  },
  {
    id: 'retail-ecommerce',
    name: 'Retail & E-commerce',
    challenge: 'Split storefront data, order support queues, and ad attribution.',
    solution: 'WhatsApp order bots, ERP inventory sync, and tracked ad funnels.',
    benefitLabel: 'Illustrative Solution Benefit',
    benefitText: 'Illustrative: Instant order support and unified sales attribution.',
    recommendedService: 'Website Development',
  },
  {
    id: 'professional-services',
    name: 'Professional Services',
    challenge: 'Slow onboarding, buried documentation, and manual proposal prep.',
    solution: 'Private RAG knowledge assistants and automated client intake portals.',
    benefitLabel: 'Illustrative Solution Benefit',
    benefitText: 'Illustrative: Faster onboarding with instant document retrieval.',
    recommendedService: 'AI Agent Development',
  },
  {
    id: 'education',
    name: 'Education',
    challenge: 'High admissions inquiry peaks and manual counselor tracking.',
    solution: '24/7 admissions qualification bots, learning portals, and CRM pipelines.',
    benefitLabel: 'Illustrative Solution Benefit',
    benefitText: 'Illustrative: Instant student answers and structured counselor handoffs.',
    recommendedService: 'CRM Development',
  },
  {
    id: 'local-services',
    name: 'Local Service Businesses',
    challenge: 'Missed calls, lost enquiries, and weak local search visibility.',
    solution: 'AI voice booking agents, conversion websites, and SEO/GEO setup.',
    benefitLabel: 'Illustrative Solution Benefit',
    benefitText: 'Illustrative: Every call answered, qualified, and booked automatically.',
    recommendedService: 'SEO, GEO & AEO',
  },
  {
    id: 'startups',
    name: 'Startups',
    challenge: 'Shipping a secure, scalable SaaS MVP without technical debt.',
    solution: 'Focused discovery, multi-tenant architecture, and rapid delivery sprints.',
    benefitLabel: 'Illustrative Solution Benefit',
    benefitText: 'Illustrative: Production-grade SaaS foundations built to scale.',
    recommendedService: 'SaaS Product Development',
  },
];

export interface ProcessStep {
  number: string;
  title: string;
  summary: string;
  deliverable: string;
}

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: '01',
    title: 'Discover',
    summary: 'Map workflows, bottlenecks, users, and clear success targets.',
    deliverable: 'Process audit & brief',
  },
  {
    number: '02',
    title: 'Strategise',
    summary: 'Lock architecture, priorities, milestones, and integration scope.',
    deliverable: 'Architecture roadmap',
  },
  {
    number: '03',
    title: 'Design',
    summary: 'Craft user journeys, data schemas, and API blueprints.',
    deliverable: 'UX flows & specs',
  },
  {
    number: '04',
    title: 'Engineer',
    summary: 'Ship software, AI agents, and workflows in reviewable sprints.',
    deliverable: 'Production build',
  },
  {
    number: '05',
    title: 'Deploy',
    summary: 'Validate QA, security, and speed before going live.',
    deliverable: 'QA & live launch',
  },
  {
    number: '06',
    title: 'Support & Optimise',
    summary: 'Monitor uptime and refine systems from real usage.',
    deliverable: 'Managed ops & growth',
  },
];

export interface FaqItem {
  question: string;
  answer: string;
}

export const HOMEPAGE_FAQS: FaqItem[] = [
  {
    question: 'What does AutoNeural build?',
    answer:
      'Custom software, AI voice/WhatsApp agents, workflow automation, SaaS platforms, CRM/ERP systems, analytics, cloud DevOps, and growth marketing.',
  },
  {
    question: 'How do AI agents impact operations?',
    answer:
      'They qualify leads, answer queries from approved docs, sync live ERP/CRM data, and route complex cases cleanly to your team.',
  },
  {
    question: 'Do you automate existing workflows?',
    answer:
      'Yes. We connect your email, ERP, CRM, and billing tools to eliminate repetitive manual entry while keeping human approvals where needed.',
  },
  {
    question: 'Can you ship a SaaS MVP?',
    answer:
      'Yes—from architecture and UX design to multi-tenant engineering, billing, security, and cloud launch.',
  },
  {
    question: 'How do we kick off a project?',
    answer:
      'Share your goals and current bottlenecks via our form or WhatsApp. We review your setup before our discovery call within 24 hours.',
  },
  {
    question: 'Do you handle ongoing support?',
    answer:
      'Yes. Managed plans cover uptime monitoring, updates, cloud operations, and continuous optimization post-launch.',
  },
];
