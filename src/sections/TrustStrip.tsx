import { EnterpriseLogo, type EnterpriseOrgId } from '../components/EnterpriseLogo';
import { ScrollReveal } from '../components/ScrollReveal';
import { SectionHeader } from '../components/SectionHeader';

const CORE_PILLARS = [
  {
    code: '01',
    name: 'Consultancy',
    title: 'Architecture & Roadmap',
    description:
      'Audit workflows and lock in the right system architecture before writing a line of code.',
  },
  {
    code: '02',
    name: 'Analytics',
    title: 'Data & Live BI',
    description:
      'Connect siloed reports into automated KPI dashboards built for instant clarity.',
  },
  {
    code: '03',
    name: 'Solutions',
    title: 'AI & Custom Software',
    description:
      'Build SaaS platforms, AI agents, CRM/ERP cores, and workflows around your operations.',
  },
];

const ESTABLISHED_ORGANISATIONS: {
  id: EnterpriseOrgId;
  name: string;
  roleContext: string;
}[] = [
  { id: 'jio', name: 'Jio', roleContext: 'Telecom & digital scale leadership' },
  { id: 'reliance', name: 'Reliance', roleContext: 'Enterprise ops & commercial scale' },
  { id: 'mckinsey', name: 'McKinsey & Company', roleContext: 'Strategy & transformation rigor' },
  { id: 'tcs', name: 'TCS', roleContext: 'Enterprise software delivery' },
  { id: 'google', name: 'Google', roleContext: 'Cloud, search & AI systems' },
  { id: 'microsoft', name: 'Microsoft', roleContext: 'Enterprise cloud & Azure build' },
  { id: 'hul', name: 'Hindustan Unilever', roleContext: 'FMCG & commercial operations' },
  { id: 'emami', name: 'Emami Limited', roleContext: 'Regional distribution leadership' },
];

export function TrustStrip() {
  return (
    <section className="py-16 sm:py-20 bg-white border-b border-black/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-10 border-b border-black/10">
          <SectionHeader
            eyebrow="Consultancy · Analytics · Solutions"
            eyebrowAccent="red"
            title="Built on Technology. Driven by Experience."
            highlightWord="Driven by Experience."
          />
          <p className="text-sm sm:text-base text-[#475569] max-w-md">
            Technology shaped cleanly around your workflows—never the reverse.
          </p>
        </div>

        <ScrollReveal
          staggerSelector="[data-pillar-card]"
          stagger={0.09}
          y={28}
          className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-10"
        >
          {CORE_PILLARS.map((pillar) => (
            <div
              key={pillar.code}
              data-pillar-card
              className="rounded-xl bg-[#F6F8FB] border border-black/10 hover:border-[#090A0D] hover:-translate-y-1 transition-all duration-200 p-6 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between text-xs font-semibold">
                  <span className="px-2.5 py-0.5 rounded glossy-black text-white font-bold tabular-nums">
                    {pillar.code}
                  </span>
                  <span className="text-[#475569] uppercase tracking-[0.12em]">{pillar.name}</span>
                </div>
                <h3 className="mt-3 font-display text-lg font-bold text-[#090A0D]">
                  {pillar.title}
                </h3>
                <p className="mt-2 text-sm text-[#475569] leading-relaxed">{pillar.description}</p>
              </div>
            </div>
          ))}
        </ScrollReveal>

        <div className="mt-10 rounded-2xl bg-[#F6F8FB] border border-black/10 p-6 sm:p-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-black/10">
            <div>
              <h3 className="font-display text-lg sm:text-xl font-bold text-[#090A0D]">
                Professional Experience Across Established Organisations
              </h3>
              <p className="text-xs sm:text-sm text-[#475569] mt-1">
                Leadership pedigree from global tech, strategy, and enterprise teams (individual career backgrounds).
              </p>
            </div>
            <a
              href="#contact"
              className="text-xs font-semibold text-[#1D4ED8] hover:text-[#090A0D] hover:underline whitespace-nowrap shrink-0"
            >
              Discuss Your Project →
            </a>
          </div>

          <ScrollReveal
            staggerSelector="[data-org-card]"
            stagger={0.05}
            y={20}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 pt-6"
          >
            {ESTABLISHED_ORGANISATIONS.map((org) => (
              <div
                key={org.id}
                data-org-card
                className="group rounded-xl bg-white border border-black/10 hover:border-[#090A0D]/50 hover:-translate-y-0.5 transition-all duration-200 p-4 flex flex-col justify-between gap-3"
              >
                <div className="flex items-center min-h-[38px]">
                  <EnterpriseLogo id={org.id} />
                </div>
                <p className="text-xs text-[#64748B] leading-snug">{org.roleContext}</p>
              </div>
            ))}
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
