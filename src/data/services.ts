import { ServiceCategoryId, ServiceItem } from '../utils/serviceFilter';

export interface ServiceCategoryMeta {
  id: Exclude<ServiceCategoryId, 'all'>;
  code: string;
  title: string;
  quickSummary: string;
  headline: string;
  description: string;
  accent: 'red' | 'blue';
}

export const SERVICE_CATEGORIES: ServiceCategoryMeta[] = [
  {
    id: 'ai-automation',
    code: 'Category A',
    title: 'AI & Automation',
    quickSummary: 'Voice bots, WhatsApp AI & BI dashboards',
    headline: 'Intelligence that gets work done.',
    description:
      'From AI-powered customer interactions to intelligent business workflows, we bring artificial intelligence into the way businesses operate.',
    accent: 'red',
  },
  {
    id: 'engineering',
    code: 'Category B',
    title: 'Engineering',
    quickSummary: 'SaaS, custom apps, CRM, ERP & Cloud',
    headline: 'Ideas engineered into real products.',
    description:
      'Build scalable digital products, powerful applications and business software designed around your requirements.',
    accent: 'blue',
  },
  {
    id: 'growth-marketing',
    code: 'Category C',
    title: 'Growth & Marketing',
    quickSummary: 'SEO, AI search (GEO/AEO) & campaigns',
    headline: 'Turn visibility into business growth.',
    description:
      'Build your digital presence, reach the right audience and turn qualified attention into measurable business opportunities.',
    accent: 'red',
  },
  {
    id: 'planning-operations',
    code: 'Category D',
    title: 'Planning & Operations',
    quickSummary: 'Supply chain visibility & IBP alignment',
    headline: 'Make complex operations work smarter.',
    description:
      'Improve planning, visibility and coordination across your supply chain and business operations.',
    accent: 'blue',
  },
  {
    id: 'advisory-assurance',
    code: 'Category E',
    title: 'Advisory & Assurance',
    quickSummary: 'Cybersecurity posture & automated QA',
    headline: 'Build with confidence. Operate with control.',
    description:
      'Strengthen technology decisions, software quality and business security with specialised advisory and assurance capabilities.',
    accent: 'red',
  },
];

export const ALL_SERVICES: ServiceItem[] = [
  // Category A — AI & Automation (6)
  {
    id: 'ai-agent-development',
    number: '01',
    name: 'AI Agent Development',
    url: 'https://autoneural.in/ai-agent-development',
    categoryId: 'ai-automation',
    categoryLabel: 'AI & Automation',
    bestFor: '24/7 customer queries, WhatsApp & voice triage',
    description:
      'Custom AI agents that understand instructions, retrieve approved knowledge, call connected tools, and execute multi-step support, sales, and internal workflows.',
    deliverables: ['Knowledge-grounded RAG', 'Tool & API orchestration', 'Human-in-the-loop escalation'],
    accent: 'red',
    featured: true,
    iconName: 'Bot',
  },
  {
    id: 'ai-automation',
    number: '02',
    name: 'AI Automation',
    url: 'https://autoneural.in/ai-automation',
    categoryId: 'ai-automation',
    categoryLabel: 'AI & Automation',
    bestFor: 'Cutting manual invoice, email & data entry',
    description:
      'Workflow automation that connects applications, teams, and data sources to eliminate repetitive tasks, extract documents, and route approvals reliably.',
    deliverables: ['Document & invoice extraction', 'Cross-app workflow routing', 'Exception review queues'],
    accent: 'blue',
    featured: true,
    iconName: 'Workflow',
  },
  {
    id: 'ai-powered-services',
    number: '03',
    name: 'AI-Powered Services (ASP)',
    url: 'https://autoneural.in/asp',
    categoryId: 'ai-automation',
    categoryLabel: 'AI & Automation',
    bestFor: 'Bringing generative AI into daily workflows',
    description:
      'Custom generative AI capabilities, conversational voice and messaging assistants, and practical automation tailored around your live operational processes.',
    deliverables: ['Custom LLM & RAG apps', 'Conversational voice workflows', 'Managed AI operations'],
    accent: 'red',
    iconName: 'Cpu',
  },
  {
    id: 'fbp-services',
    number: '04',
    name: 'FBP Services',
    url: 'https://autoneural.in/fbp',
    categoryId: 'ai-automation',
    categoryLabel: 'AI & Automation',
    bestFor: 'Streamlining recurring back-office work',
    description:
      'AI-powered functional business process services that streamline recurring back-office operations, improve accuracy, and support scalable team productivity.',
    deliverables: ['Process streamlining', 'Automated verification steps', 'Operational SLA reporting'],
    accent: 'blue',
    iconName: 'Layers',
  },
  {
    id: 'data-analytics',
    number: '05',
    name: 'Data & Analytics',
    url: 'https://autoneural.in/data-analytics',
    categoryId: 'ai-automation',
    categoryLabel: 'AI & Automation',
    bestFor: 'Replacing manual spreadsheets with live KPIs',
    description:
      'Organize, integrate, and visualize business data into unified KPI dashboards and automated reporting screens so leaders replace manual spreadsheets.',
    deliverables: ['Executive KPI dashboards', 'Automated data pipelines', 'Cross-system reporting'],
    accent: 'red',
    iconName: 'BarChart3',
  },
  {
    id: 'data-science',
    number: '06',
    name: 'Data Science',
    url: 'https://autoneural.in/data-science',
    categoryId: 'ai-automation',
    categoryLabel: 'AI & Automation',
    bestFor: 'Forecasting demand & operational patterns',
    description:
      'Applied statistical modeling, feasibility consulting, and predictive analytics built to answer concrete forecasting, classification, and operational questions.',
    deliverables: ['Predictive modeling', 'Feasibility & data audits', 'Decision-support models'],
    accent: 'blue',
    iconName: 'BrainCircuit',
  },

  // Category B — Engineering (7)
  {
    id: 'saas-product-development',
    number: '07',
    name: 'SaaS Product Development',
    url: 'https://autoneural.in/saas-product-development',
    categoryId: 'engineering',
    categoryLabel: 'Engineering',
    bestFor: 'Launching scalable multi-tenant products',
    description:
      'Cloud-ready SaaS platforms engineered with tenant-aware architecture, subscription billing workflows, role-based access controls, and maintainable codebases.',
    deliverables: ['Multi-tenant architecture', 'MVP to scale delivery', 'Subscription & auth systems'],
    accent: 'blue',
    featured: true,
    iconName: 'Boxes',
  },
  {
    id: 'custom-software',
    number: '08',
    name: 'Custom Software & Web Apps',
    url: 'https://autoneural.in/custom-software',
    categoryId: 'engineering',
    categoryLabel: 'Engineering',
    bestFor: 'Bespoke portals, field apps & internal tools',
    description:
      'Bespoke web applications, customer portals, and internal operational tools engineered around your organization’s exact workflows and system integrations.',
    deliverables: ['Internal ops portals', 'Offline-capable field apps', 'Legacy modernization'],
    accent: 'red',
    iconName: 'Code2',
  },
  {
    id: 'website-development',
    number: '09',
    name: 'Website Development',
    url: 'https://autoneural.in/website-development',
    categoryId: 'engineering',
    categoryLabel: 'Engineering',
    bestFor: 'High-speed, conversion-ready brand sites',
    description:
      'Fast, accessible, conversion-focused websites built with clean architecture, structured data, and responsive interfaces that turn visitors into qualified enquiries.',
    deliverables: ['High-speed web architecture', 'Conversion-led UX', 'Structured SEO foundations'],
    accent: 'blue',
    iconName: 'Globe',
  },
  {
    id: 'mobile-app-development',
    number: '10',
    name: 'Mobile App Development',
    url: 'https://autoneural.in/app-development',
    categoryId: 'engineering',
    categoryLabel: 'Engineering',
    bestFor: 'Customer & field-team iOS/Android apps',
    description:
      'User-focused mobile applications built for dependable performance, seamless backend synchronization, and practical field or customer usability.',
    deliverables: ['iOS & Android workflows', 'API & device integration', 'App release & support'],
    accent: 'red',
    iconName: 'Smartphone',
  },
  {
    id: 'crm-development',
    number: '11',
    name: 'CRM Development',
    url: 'https://autoneural.in/crm-development',
    categoryId: 'engineering',
    categoryLabel: 'Engineering',
    bestFor: 'Fast lead capture, scoring & pipeline control',
    description:
      'Build, customize, or integrate CRM systems for multi-channel lead capture, automated scoring, rapid agent assignment, follow-ups, and pipeline reporting.',
    deliverables: ['Omnichannel lead capture', 'Automated lead routing', 'Sales pipeline analytics'],
    accent: 'blue',
    featured: true,
    iconName: 'Users',
  },
  {
    id: 'erp-development',
    number: '12',
    name: 'ERP Development',
    url: 'https://autoneural.in/erp-development',
    categoryId: 'engineering',
    categoryLabel: 'Engineering',
    bestFor: 'Unifying stock, orders, GST & accounts',
    description:
      'Connect inventory, procurement, orders, accounts, and staff in one unified ERP platform shaped around how your business actually runs.',
    deliverables: ['Inventory & order sync', 'Procurement & billing', 'Role-based permissions'],
    accent: 'red',
    iconName: 'Database',
  },
  {
    id: 'cloud-devops',
    number: '13',
    name: 'Cloud & DevOps',
    url: 'https://autoneural.in/cloud-devops',
    categoryId: 'engineering',
    categoryLabel: 'Engineering',
    bestFor: 'Reliable releases, migrations & uptime',
    description:
      'Architect and operate dependable cloud environments, CI/CD release pipelines, migrations, and system monitoring built for uptime and continuity.',
    deliverables: ['CI/CD automation', 'Cloud migration & integration', 'Monitoring & reliability'],
    accent: 'blue',
    iconName: 'Cloud',
  },

  // Category C — Growth & Marketing (4)
  {
    id: 'digital-marketing',
    number: '14',
    name: 'Digital Marketing',
    url: 'https://autoneural.in/digital-marketing',
    categoryId: 'growth-marketing',
    categoryLabel: 'Growth & Marketing',
    bestFor: 'Connecting web, content & lead generation',
    description:
      'Coordinated digital growth strategy connecting your website, content architecture, campaigns, and lead-capture funnels to generate consistent pipeline.',
    deliverables: ['Full-funnel growth strategy', 'Landing page alignment', 'Lead attribution setup'],
    accent: 'red',
    iconName: 'TrendingUp',
  },
  {
    id: 'social-media-marketing',
    number: '15',
    name: 'Social Media Marketing',
    url: 'https://autoneural.in/social-media-marketing',
    categoryId: 'growth-marketing',
    categoryLabel: 'Growth & Marketing',
    bestFor: 'Consistent brand visibility & social leads',
    description:
      'Strategic social media planning and campaign execution designed to build brand authority, engage target decision-makers, and convert social enquiries.',
    deliverables: ['Editorial content systems', 'Brand presence & creatives', 'Social lead capture'],
    accent: 'blue',
    iconName: 'Share2',
  },
  {
    id: 'seo-geo-aeo',
    number: '16',
    name: 'SEO, GEO & AEO',
    url: 'https://autoneural.in/seo',
    categoryId: 'growth-marketing',
    categoryLabel: 'Growth & Marketing',
    bestFor: 'Ranking on Google & AI answer engines',
    description:
      'Technical search optimization, structured schema markup, and answer-focused content engineered for Google Search as well as AI answer and generative engines.',
    deliverables: ['Technical SEO & Core Web Vitals', 'Generative Engine Optimization', 'Schema & answer architecture'],
    accent: 'red',
    featured: true,
    iconName: 'Search',
  },
  {
    id: 'performance-marketing',
    number: '17',
    name: 'Performance Marketing',
    url: 'https://autoneural.in/performance-marketing',
    categoryId: 'growth-marketing',
    categoryLabel: 'Growth & Marketing',
    bestFor: 'ROI-tracked paid acquisition campaigns',
    description:
      'Data-tracked paid acquisition campaigns engineered around qualified lead economics, conversion tracking, and disciplined budget optimization.',
    deliverables: ['Paid search & social funnels', 'Conversion API tracking', 'ROI & CPA reporting'],
    accent: 'blue',
    iconName: 'Target',
  },

  // Category D — Planning & Operations (2)
  {
    id: 'supply-chain',
    number: '18',
    name: 'Supply Chain & Planning',
    url: 'https://autoneural.in/supply-chain',
    categoryId: 'planning-operations',
    categoryLabel: 'Planning & Operations',
    bestFor: 'End-to-end supplier & dispatch visibility',
    description:
      'Improve end-to-end supply chain visibility, demand planning workflows, operational data integration, and coordination across suppliers and distribution.',
    deliverables: ['Shipment & stock visibility', 'Planning workflow automation', 'Operational data sync'],
    accent: 'blue',
    iconName: 'Truck',
  },
  {
    id: 'ibp',
    number: '19',
    name: 'IBP',
    url: 'https://autoneural.in/ibp',
    categoryId: 'planning-operations',
    categoryLabel: 'Planning & Operations',
    bestFor: 'Aligning finance, sales & ops planning',
    description:
      'Integrated Business Planning solutions that align strategic, financial, and operational planning cycles through unified data models and executive reporting.',
    deliverables: ['Cross-functional plan alignment', 'Financial & ops modeling', 'Unified planning reporting'],
    accent: 'red',
    iconName: 'Compass',
  },

  // Category E — Advisory & Assurance (2)
  {
    id: 'cybersecurity',
    number: '20',
    name: 'Cybersecurity',
    url: 'https://autoneural.in/cybersecurity',
    categoryId: 'advisory-assurance',
    categoryLabel: 'Advisory & Assurance',
    bestFor: 'Hardening apps, access & security posture',
    description:
      'Strengthen your application and operational security posture through practical risk assessments, access governance, and secure engineering practices.',
    deliverables: ['Security posture assessment', 'Access & auth hardening', 'Secure SDLC guidance'],
    accent: 'red',
    iconName: 'ShieldCheck',
  },
  {
    id: 'software-testing',
    number: '21',
    name: 'Software Testing',
    url: 'https://autoneural.in/software-testing',
    categoryId: 'advisory-assurance',
    categoryLabel: 'Advisory & Assurance',
    bestFor: 'Automated QA & AI system reliability',
    description:
      'Quality engineering combining functional verification, automated test suites, performance validation, and reliability checks for software and AI systems.',
    deliverables: ['Automated QA suites', 'Functional & regression checks', 'AI output & API validation'],
    accent: 'blue',
    iconName: 'CheckSquare',
  },
];
