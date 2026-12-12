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
    label: 'AI Agents, Automation & Analytics',
    items: [
      {
        id: 't-seafood',
        metric: '68%',
        metricLabel: 'Fewer routine dealer queries',
        quote:
          'Our WhatsApp bot checks live ERP stock and sends high-value export orders straight to sales.',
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
          'One live operations screen replaced four morning spreadsheets for shipments, delays, and drivers.',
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
          'Emailed invoice PDFs extract and match purchase orders automatically—only exceptions reach finance.',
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
          'A fast architectural portfolio with conversational intake and 98 Lighthouse speed doubled quality leads.',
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
    label: 'CRM Routing, Software & Cloud',
    items: [
      {
        id: 't-realestate',
        metric: '<60s',
        metricLabel: 'First response per lead',
        quote:
          'Web, portal, and Instagram enquiries score automatically and route to advisors in under a minute.',
        clientRole: 'Sales & CRM Lead',
        sector: 'Real Estate',
        service: 'CRM Development',
        initials: 'RE',
        accent: 'red',
      },
      {
        id: 't-manufacturing',
        metric: '0',
        metricLabel: 'Paperwork inspections left',
        quote:
          'Inspectors log shop-floor checks on offline tablets with photos and instant defect alerts.',
        clientRole: 'Plant Quality Assurance',
        sector: 'Manufacturing',
        service: 'Custom Software & Web Apps',
        initials: 'MF',
        accent: 'blue',
      },
      {
        id: 't-voice-ai',
        metric: '24/7',
        metricLabel: 'Voice & calendar intake',
        quote:
          'Voice qualification captures caller scope from approved docs and books meetings directly in CRM.',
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
          'Architecture-first consulting ensured our ERP, IBP planning, and cloud rollout fit from day one.',
        clientRole: 'Operations Leadership',
        sector: 'Supply Chain & SaaS',
        service: 'Consultancy & ERP',
        initials: 'SC',
        accent: 'blue',
      },
    ],
  },
];
