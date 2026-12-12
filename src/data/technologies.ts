export interface TechItem {
  id: string;
  name: string;
  shortLabel: string;
  color: string;
  confirmedOnHomepage?: boolean;
}

export interface TechRow {
  id: string;
  label: string;
  direction: 'left' | 'right';
  items: TechItem[];
}

export const TECHNOLOGY_ROWS: TechRow[] = [
  {
    id: 'frontend',
    label: 'Row 1 · Frontend & Application Engineering',
    direction: 'left',
    items: [
      { id: 'react', name: 'React', shortLabel: 'Re', color: '#00D8FF', confirmedOnHomepage: true },
      { id: 'nextjs', name: 'Next.js', shortLabel: 'Nx', color: '#0070F3', confirmedOnHomepage: true },
      { id: 'typescript', name: 'TypeScript', shortLabel: 'TS', color: '#3178C6' },
      { id: 'javascript', name: 'JavaScript', shortLabel: 'JS', color: '#F7DF1E' },
      { id: 'tailwind', name: 'Tailwind CSS', shortLabel: 'TW', color: '#06B6D4' },
      { id: 'html5', name: 'HTML5', shortLabel: 'H5', color: '#E34F26' },
      { id: 'css3', name: 'CSS3', shortLabel: 'C3', color: '#1572B6' },
      { id: 'vite', name: 'Vite', shortLabel: 'Vi', color: '#646CFF' },
    ],
  },
  {
    id: 'backend',
    label: 'Row 2 · Backend, Data & Infrastructure',
    direction: 'right',
    items: [
      { id: 'nodejs', name: 'Node.js', shortLabel: 'Nd', color: '#5FA04E' },
      { id: 'nestjs', name: 'NestJS', shortLabel: 'Nj', color: '#C026D3' },
      { id: 'python', name: 'Python', shortLabel: 'Py', color: '#3776AB' },
      { id: 'django', name: 'Django', shortLabel: 'Dj', color: '#0C4B33' },
      { id: 'postgresql', name: 'PostgreSQL', shortLabel: 'PG', color: '#336791' },
      { id: 'redis', name: 'Redis', shortLabel: 'Rd', color: '#EA580C' },
      { id: 'docker', name: 'Docker', shortLabel: 'Dk', color: '#2496ED' },
      { id: 'aws', name: 'AWS', shortLabel: 'AW', color: '#FF9900' },
      { id: 'azure', name: 'Microsoft Azure', shortLabel: 'Az', color: '#0078D4' },
    ],
  },
  {
    id: 'ai-automation',
    label: 'Row 3 · AI, Communication & Automation',
    direction: 'left',
    items: [
      { id: 'openai', name: 'OpenAI', shortLabel: 'OA', color: '#10A37F' },
      { id: 'llms', name: 'LLMs', shortLabel: 'LM', color: '#0EA5E9', confirmedOnHomepage: true },
      { id: 'rag', name: 'RAG', shortLabel: 'RG', color: '#059669', confirmedOnHomepage: true },
      { id: 'n8n', name: 'n8n', shortLabel: 'n8', color: '#FF6D5A' },
      { id: 'rest-apis', name: 'REST APIs', shortLabel: 'API', color: '#165DFF', confirmedOnHomepage: true },
      { id: 'webhooks', name: 'Webhooks', shortLabel: 'WH', color: '#7C3AED' },
      { id: 'speech-ai', name: 'Speech AI', shortLabel: 'SP', color: '#059669', confirmedOnHomepage: true },
      { id: 'whatsapp', name: 'WhatsApp Business Platform', shortLabel: 'WA', color: '#25D366', confirmedOnHomepage: true },
      { id: 'twilio', name: 'Twilio', shortLabel: 'Tw', color: '#0263E0' },
      { id: 'razorpay', name: 'Razorpay', shortLabel: 'Rz', color: '#3395FF' },
    ],
  },
];
