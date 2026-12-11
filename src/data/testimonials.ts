export interface ClientTestimonialItem {
  id: string;
  metric: string;
  metricLabel: string;
  quote: string;
  clientRole: string;
  sector: string;
  service: string;
  initials: string;
  accent: 'red' | 'blue';
}

export interface TestimonialMarqueeRow {
  id: string;
  direction: 'left' | 'right';
  label: string;
  items: ClientTestimonialItem[];
}

export const TESTIMONIAL_ROWS: TestimonialMarqueeRow[] = [
  {
    id: 'row-deployments-1',
    direction: 'left',
    label: 'AI Agents, Automation & Analytics Deployments',
    items: [
      {
        id: 't-seafood',
        metric: '68%',
        metricLabel: 'Fewer routine dealer queries',
        quote:
          'Our bilingual WhatsApp assistant checks live ERP stock and pricing before escalating high-value export orders straight to our sales team.',
        clientRole: 'Export Operations Team',
        sector: 'Seafood Export',
        service: 'AI Agent Development',
        initials: 'SE',
        accent: 'red',
      },
      {
        id: 't-logistics',
        metric: '6 hrs',
        metricLabel: 'Manual reporting saved daily',
        quote:
          'We replaced four morning spreadsheets with one unified operations screen tracking live shipments, delays, and driver performance.',
        clientRole: 'Fleet & Dispatch Ops',
        sector: 'Logistics',
        service: 'Data & Analytics',
        initials: 'LG',
        accent: 'blue',
      },
      {
        id: 't-healthcare',
        metric: '92%',
        metricLabel: 'Invoices matched automatically',
        quote:
          'Supplier invoice PDFs arrive by email, line items extract cleanly against purchase orders, and only genuine exceptions reach finance.',
        clientRole: 'Finance & Procurement',
        sector: 'Healthcare',
        service: 'AI Automation',
        initials: 'HC',
        accent: 'blue',
      },
      {
        id: 't-interior',
        metric: '2.4x',
        metricLabel: 'More qualified enquiries',
        quote:
          'An image-rich architectural portfolio paired with conversational intake and a 98 Lighthouse score doubled our quality inbound leads.',
        clientRole: 'Studio Principal Team',
        sector: 'Interior Design',
        service: 'Website Development',
        initials: 'ID',
        accent: 'red',
      },
    ],
  },
  {
    id: 'row-deployments-2',
    direction: 'right',
    label: 'CRM Routing, Custom Software & Enterprise Foundations',
    items: [
      {
        id: 't-realestate',
        metric: '<60s',
        metricLabel: 'First response to every lead',
        quote:
          'Leads from our website, property portals, and Instagram now score automatically and route to the right advisor in under one minute.',
        clientRole: 'Sales & CRM Lead',
        sector: 'Real Estate',
        service: 'CRM Development',
        initials: 'RE',
        accent: 'red',
      },
      {
        id: 't-manufacturing',
        metric: '0',
        metricLabel: 'Shop-floor paperwork left',
        quote:
          'Inspectors log checks on tablets right on the shop floor with offline support, photo capture, and instant defect reports.',
        clientRole: 'Plant Quality Assurance',
        sector: 'Manufacturing',
        service: 'Custom Software & Web Apps',
        initials: 'MF',
        accent: 'blue',
      },
      {
        id: 't-voice-ai',
        metric: '24/7',
        metricLabel: 'Inbound call & calendar intake',
        quote:
          'Natural voice qualification captures caller context using approved knowledge sources and syncs transcripts directly into our CRM.',
        clientRole: 'Commercial Intake Ops',
        sector: 'Professional Services',
        service: 'AI Agent Development',
        initials: 'PS',
        accent: 'red',
      },
      {
        id: 't-saas-ibp',
        metric: '100+',
        metricLabel: 'Partners supported end-to-end',
        quote:
          'Consultancy before coding meant our ERP, IBP planning, and cloud releases matched real operational processes from week one.',
        clientRole: 'Operations Leadership',
        sector: 'Supply Chain & SaaS',
        service: 'Consultancy & ERP',
        initials: 'SC',
        accent: 'blue',
      },
    ],
  },
];
