export interface NavDropdownItem {
  label: string;
  href: string;
  description: string;
}

export interface NavItem {
  label: string;
  href: string;
  dropdown?: NavDropdownItem[];
}

export const PRIMARY_NAV_ITEMS: NavItem[] = [
  {
    label: 'Solutions',
    href: '#solutions',
  },
  {
    label: 'Services',
    href: '#services',
    dropdown: [
      {
        label: 'AI & Automation',
        href: '#services',
        description: 'AI agents, workflow automation, ASP, FBP, analytics & data science.',
      },
      {
        label: 'Engineering',
        href: '#services',
        description: 'SaaS platforms, custom software, web, mobile, CRM, ERP & Cloud/DevOps.',
      },
      {
        label: 'Growth & Marketing',
        href: '#services',
        description: 'Digital marketing, social media, SEO/GEO/AEO & performance campaigns.',
      },
      {
        label: 'Planning & Operations',
        href: '#services',
        description: 'Supply chain planning and Integrated Business Planning (IBP).',
      },
      {
        label: 'Advisory & Assurance',
        href: '#services',
        description: 'Cybersecurity posture assessments and automated software testing.',
      },
    ],
  },
  {
    label: 'Industries',
    href: '#industries',
  },
  {
    label: 'Portfolio',
    href: '#portfolio',
  },
  {
    label: 'Contact',
    href: '#contact',
  },
];
