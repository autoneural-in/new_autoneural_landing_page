import { Bot, Cpu, Database, MessageSquareText, PhoneCall, Workflow } from 'lucide-react';

interface FloatingElementsProps {
  variant: 'ai-core' | 'fanned-cases';
}

export function FloatingElements({ variant }: FloatingElementsProps) {
  if (variant === 'fanned-cases') {
    return (
      <div className="pointer-events-none select-none" aria-hidden="true">
        <div className="hidden sm:flex items-center gap-2 px-3 py-2 rounded-xl bg-white border border-black/12 shadow-md text-xs font-semibold text-[#090A0D] absolute top-4 left-4 z-20 hb-drift">
          <Bot className="w-3.5 h-3.5 text-[#090A0D]" />
          <span>RAG Grounded</span>
        </div>
        <div className="hidden sm:flex items-center gap-2 px-3 py-2 rounded-xl bg-white border border-black/12 shadow-md text-xs font-semibold text-[#090A0D] absolute top-5 right-5 z-20 hb-drift-delayed">
          <Database className="w-3.5 h-3.5 text-[#1D4ED8]" />
          <span>Live ERP API</span>
        </div>
        <div className="hidden sm:flex items-center gap-2 px-3 py-2 rounded-xl bg-white border border-black/12 shadow-md text-xs font-semibold text-[#090A0D] absolute bottom-5 left-5 z-20 hb-drift-slow">
          <MessageSquareText className="w-3.5 h-3.5 text-[#1D4ED8]" />
          <span>WhatsApp Ready</span>
        </div>
        <div className="hidden sm:flex items-center gap-2 px-3 py-2 rounded-xl glossy-black border border-white/10 shadow-md text-xs font-semibold text-white absolute bottom-4 right-5 z-20 hb-drift">
          <Workflow className="w-3.5 h-3.5 text-[#CBD5E1]" />
          <span>98 Lighthouse</span>
        </div>
      </div>
    );
  }

  const orbitNodes = [
    {
      label: 'AI Voice',
      sub: '24/7 Intake',
      icon: PhoneCall,
      color: 'text-white',
      iconBg: 'bg-[#090A0D]',
      pos: 'top-5 left-5',
      drift: 'hb-drift',
    },
    {
      label: 'WhatsApp AI',
      sub: 'Bilingual Bot',
      icon: MessageSquareText,
      color: 'text-[#1D4ED8]',
      iconBg: 'bg-[#EFF4FF]',
      pos: 'top-5 right-5',
      drift: 'hb-drift-delayed',
    },
    {
      label: 'LLMs & RAG',
      sub: 'Verified Docs',
      icon: Cpu,
      color: 'text-[#090A0D]',
      iconBg: 'bg-[#F1F5F9]',
      pos: 'top-1/2 -translate-y-1/2 left-4 hidden sm:flex',
      drift: 'hb-drift-slow',
    },
    {
      label: 'CRM Router',
      sub: '<60s Assign',
      icon: Workflow,
      color: 'text-white',
      iconBg: 'bg-[#090A0D]',
      pos: 'top-1/2 -translate-y-1/2 right-4 hidden sm:flex',
      drift: 'hb-drift',
    },
    {
      label: 'Live ERP Sync',
      sub: 'Orders & Stock',
      icon: Database,
      color: 'text-[#1D4ED8]',
      iconBg: 'bg-[#EFF4FF]',
      pos: 'bottom-5 left-5',
      drift: 'hb-drift-delayed',
    },
    {
      label: 'AI Agents',
      sub: 'Tool Calling',
      icon: Bot,
      color: 'text-[#090A0D]',
      iconBg: 'bg-[#F1F5F9]',
      pos: 'bottom-5 right-5',
      drift: 'hb-drift-slow',
    },
  ];

  return (
    <div className="pointer-events-none select-none" aria-hidden="true">
      {orbitNodes.map((node) => {
        const Icon = node.icon;
        return (
          <div
            key={node.label}
            className={`absolute ${node.pos} z-20 flex items-center gap-2.5 px-3 py-2 rounded-xl bg-white border border-black/10 shadow-md ${node.drift}`}
          >
            <span className={`w-7 h-7 rounded-lg ${node.iconBg} border border-black/10 flex items-center justify-center shrink-0`}>
              <Icon className={`w-3.5 h-3.5 ${node.color}`} />
            </span>
            <span className="leading-tight">
              <span className="block font-display text-xs font-bold text-[#090A0D]">
                {node.label}
              </span>
              <span className="block text-[10px] font-medium text-[#64748B]">{node.sub}</span>
            </span>
          </div>
        );
      })}
    </div>
  );
}
