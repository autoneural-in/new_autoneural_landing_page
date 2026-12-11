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
    detail: 'Across AI, engineering, cloud, data, marketing, planning & assurance',
    accent: 'red',
  },
  {
    id: 'industries',
    targetNumber: 11,
    suffix: '',
    label: 'Industries Served',
    detail: 'Tailored operational solutions from manufacturing to healthcare',
    accent: 'blue',
  },
  {
    id: 'pillars',
    targetNumber: 3,
    suffix: '',
    label: 'Core Pillars',
    detail: 'Consultancy, analytics and custom solutions working in unison',
    accent: 'red',
  },
  {
    id: 'partners',
    targetNumber: 100,
    suffix: '+',
    label: 'Partners Supported',
    detail: 'Engagements guided from discovery through deployment and ongoing support',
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
    metricLabel: 'fewer routine queries reaching the team',
    title: 'Bilingual WhatsApp Dealer Assistant',
    description:
      'A bilingual WhatsApp agent that answers dealer stock and pricing questions, checks the ERP live and escalates high-value orders to sales.',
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
    metricLabel: 'of manual reporting removed each day',
    title: 'Unified Shipment & Fleet Operations Screen',
    description:
      'One screen for shipments, delays and driver performance, replacing four spreadsheets updated by hand every morning.',
    technologies: ['Data Pipelines', 'KPI Dashboards', 'Automated Reporting'],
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
    title: 'High-Speed Architectural Portfolio Platform',
    description:
      'A fast, image-heavy portfolio site with a conversational enquiry form, structured data and a 98 Lighthouse performance score.',
    technologies: ['React & Next.js', 'Structured Data', 'Conversational Intake'],
    url: 'https://autoneural.in/insights/case-studies/interior-design-website',
    imageUrl: '/src/assets/images/case_interior_web_1796993553014.jpg',
    accent: 'red',
  },
  {
    id: 'healthcare',
    sector: 'Healthcare',
    service: 'AI Automation',
    metricValue: '92%',
    metricLabel: 'of invoices processed without a person',
    title: 'Automated Supplier Invoice & PO Matcher',
    description:
      'Reads supplier invoices from email, extracts line items, matches them to purchase orders and files exceptions for a human to review.',
    technologies: ['Document AI', 'Workflow Automation', 'ERP Matching'],
    url: 'https://autoneural.in/insights/case-studies/healthcare-invoice-processing',
    imageUrl: '/src/assets/images/case_healthcare_automation_1796993552798.jpg',
    accent: 'blue',
  },
  {
    id: 'real-estate',
    sector: 'Real estate',
    service: 'CRM Development',
    metricValue: '<60s',
    metricLabel: 'first response to every lead',
    title: 'Omnichannel Lead Scoring & Agent Router',
    description:
      'Captures leads from the site, portals and Instagram, scores them and assigns each one to the right agent within a minute.',
    technologies: ['Custom CRM', 'Lead Scoring', 'Webhook Routing'],
    url: 'https://autoneural.in/insights/case-studies/real-estate-lead-router',
    imageUrl: '/src/assets/images/hero_ai_command_deck_1796993551000.jpg',
    accent: 'red',
  },
  {
    id: 'manufacturing',
    sector: 'Manufacturing',
    service: 'Custom Software & Web Apps',
    metricValue: '0',
    metricLabel: 'inspection paperwork left',
    title: 'Shop-Floor Tablet Inspection Portal',
    description:
      'A tablet-friendly portal for shop-floor inspections with photo capture, offline support and automatic defect reporting.',
    technologies: ['Offline-First Web App', 'Photo Capture', 'Defect Workflows'],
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
    challenge: 'Paper-based shop-floor quality checks and disconnected production, stock, and defect records.',
    solution: 'Offline-capable tablet inspection portals connected directly to ERP inventory and defect queues.',
    benefitLabel: 'Verified Case Outcome',
    benefitText: '0 inspection paperwork left in documented manufacturing shop-floor deployment.',
    recommendedService: 'Custom Software & Web Apps',
    caseStudyUrl: 'https://autoneural.in/insights/case-studies/manufacturing-inspection-portal',
  },
  {
    id: 'healthcare',
    name: 'Healthcare',
    challenge: 'High volumes of supplier invoices, manual purchase-order checks, and repetitive enquiry intake.',
    solution: 'Automated document extraction pipelines paired with human exception review and appointment agents.',
    benefitLabel: 'Verified Case Outcome',
    benefitText: '92% of supplier invoices processed automatically with exception routing.',
    recommendedService: 'AI Automation',
    caseStudyUrl: 'https://autoneural.in/insights/case-studies/healthcare-invoice-processing',
  },
  {
    id: 'logistics',
    name: 'Logistics',
    challenge: 'Shipment, delay, and fleet data scattered across manual morning spreadsheets.',
    solution: 'Unified operational intelligence screens consolidating dispatch, route delays, and driver metrics.',
    benefitLabel: 'Verified Case Outcome',
    benefitText: '6 hours of manual daily reporting removed through one consolidated operations dashboard.',
    recommendedService: 'Data & Analytics',
    caseStudyUrl: 'https://autoneural.in/insights/case-studies/logistics-operations-dashboard',
  },
  {
    id: 'real-estate',
    name: 'Real Estate',
    challenge: 'Slow manual follow-up on enquiries arriving from property portals, websites, and social channels.',
    solution: 'Custom CRM lead capture, automated scoring, and under-60-second assignment to sales advisors.',
    benefitLabel: 'Verified Case Outcome',
    benefitText: '<60s first response time achieved across website, portal, and Instagram leads.',
    recommendedService: 'CRM Development',
    caseStudyUrl: 'https://autoneural.in/insights/case-studies/real-estate-lead-router',
  },
  {
    id: 'seafood-export',
    name: 'Seafood & Export Trade',
    challenge: 'High-frequency dealer questions on live stock, pricing, and international order status.',
    solution: 'Bilingual WhatsApp AI assistants integrated live with ERP stock and sales escalation paths.',
    benefitLabel: 'Verified Case Outcome',
    benefitText: '68% fewer routine dealer queries reaching internal sales teams.',
    recommendedService: 'AI Agent Development',
    caseStudyUrl: 'https://autoneural.in/insights/case-studies/seafood-export-whatsapp-assistant',
  },
  {
    id: 'supply-chain',
    name: 'Supply Chain',
    challenge: 'Fragmented demand signals, vendor updates, and multi-warehouse planning cycles.',
    solution: 'Integrated Business Planning (IBP) workflows connecting procurement, stock, and finance.',
    benefitLabel: 'Illustrative Solution Benefit',
    benefitText: 'Illustrative: Clearer stock visibility and synchronized procurement-to-dispatch planning.',
    recommendedService: 'Supply Chain & Planning',
  },
  {
    id: 'retail-ecommerce',
    name: 'Retail & E-commerce',
    challenge: 'Disconnected storefront, order support queues, and repeat buyer engagement.',
    solution: 'WhatsApp commerce support agents, ERP inventory sync, and performance marketing attribution.',
    benefitLabel: 'Illustrative Solution Benefit',
    benefitText: 'Illustrative: Faster customer order answers and unified stock-to-marketing visibility.',
    recommendedService: 'Website Development',
  },
  {
    id: 'professional-services',
    name: 'Professional Services',
    challenge: 'Manual client onboarding, fragmented knowledge retrieval, and slow proposal turnaround.',
    solution: 'Internal RAG knowledge assistants, client portals, and automated intake workflows.',
    benefitLabel: 'Illustrative Solution Benefit',
    benefitText: 'Illustrative: Shorter intake cycles and instant access to approved internal documentation.',
    recommendedService: 'AI Agent Development',
  },
  {
    id: 'education',
    name: 'Education',
    challenge: 'High admissions enquiry volumes and manual student administration across teams.',
    solution: '24/7 admissions qualification assistants, custom learning portals, and CRM pipelines.',
    benefitLabel: 'Illustrative Solution Benefit',
    benefitText: 'Illustrative: Consistent prospective student responses and organized counsellor handoffs.',
    recommendedService: 'CRM Development',
  },
  {
    id: 'local-services',
    name: 'Local Service Businesses',
    challenge: 'Missed inbound calls, uncaptured enquiries, and weak local search visibility.',
    solution: 'AI voice booking agents, conversion-focused websites, and technical SEO/GEO optimization.',
    benefitLabel: 'Illustrative Solution Benefit',
    benefitText: 'Illustrative: Every inbound enquiry captured, qualified, and scheduled automatically.',
    recommendedService: 'SEO, GEO & AEO',
  },
  {
    id: 'startups',
    name: 'Startups',
    challenge: 'Translating a validated product concept into a scalable, secure SaaS MVP quickly.',
    solution: 'Focused product discovery, tenant-aware SaaS architecture, and iterative engineering sprints.',
    benefitLabel: 'Illustrative Solution Benefit',
    benefitText: 'Illustrative: Production-ready SaaS foundations built without technical debt shortcuts.',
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
    summary: 'Understand the business, challenges, workflows, users, constraints and success criteria.',
    deliverable: 'Process audit & discovery brief',
  },
  {
    number: '02',
    title: 'Strategise',
    summary: 'Define the scope, priorities, solution architecture, development roadmap and delivery milestones.',
    deliverable: 'Solution architecture & roadmap',
  },
  {
    number: '03',
    title: 'Design',
    summary: 'Create the user experience, interface architecture, data models and integration blueprints.',
    deliverable: 'UX flows & system specifications',
  },
  {
    number: '04',
    title: 'Engineer',
    summary: 'Build the software, AI agents, workflows and API integrations in focused reviewable iterations.',
    deliverable: 'Production codebase & integrations',
  },
  {
    number: '05',
    title: 'Deploy',
    summary: 'Validate quality, security and performance before launching the working solution into operations.',
    deliverable: 'QA sign-off & live deployment',
  },
  {
    number: '06',
    title: 'Support & Optimise',
    summary: 'Continuously monitor, maintain and refine the solution based on real operational usage.',
    deliverable: 'Managed support & optimization',
  },
];

export interface FaqItem {
  question: string;
  answer: string;
}

export const HOMEPAGE_FAQS: FaqItem[] = [
  {
    question: 'What services does AutoNeural Solutions Private Limited provide?',
    answer:
      "AutoNeural provides custom software development, AI agent development, business automation, web and mobile app development, SaaS and product development, cloud and DevOps, data analytics, CRM and ERP solutions, digital marketing and technology consulting. Services are scoped around each client's requirements.",
  },
  {
    question: 'How can AI agents help my business?',
    answer:
      'AI agents can assist with tasks such as answering questions from approved knowledge sources, qualifying leads, supporting customer service, retrieving information, coordinating workflows and using connected tools. The best use case depends on your processes, data and oversight requirements.',
  },
  {
    question: 'Does AutoNeural develop AI automation solutions?',
    answer:
      'Yes. AutoNeural designs AI and workflow automation solutions to reduce repetitive work, connect business systems and support more consistent operations. Automation scope, integrations and approval steps are defined during discovery.',
  },
  {
    question: 'Can AutoNeural build a SaaS product or MVP?',
    answer:
      'AutoNeural can support product discovery, proof of concept, MVP development and SaaS engineering. The project plan depends on product complexity, required integrations, user experience, security and launch goals.',
  },
  {
    question: 'How do I start a project with AutoNeural?',
    answer:
      'Start by booking a consultation or sending a project enquiry. Share your business goals, current challenges, expected users, essential features, timeline and any existing systems. We can then discuss scope and next steps.',
  },
  {
    question: 'Do you provide ongoing maintenance and managed services?',
    answer:
      'Support and maintenance can be included based on the agreed engagement. The scope may cover monitoring, issue resolution, updates, cloud operations, optimization and technical assistance.',
  },
];
