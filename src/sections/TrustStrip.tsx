import { EnterpriseLogo, type EnterpriseOrgId } from '../components/EnterpriseLogo';
import { ScrollReveal } from '../components/ScrollReveal';
import { SectionHeader } from '../components/SectionHeader';

const CORE_PILLARS = [
  {
    code: '01',
    name: 'Consultancy',
    title: 'Technology Strategy & Business Consultancy',
    description:
      'We begin by understanding business objectives, current systems and growth plans to define the right architecture and roadmap before coding starts.',
  },
  {
    code: '02',
    name: 'Analytics',
    title: 'Data, Analytics & Business Intelligence',
    description:
      'Connect data sources, automate recurring reporting and equip leadership teams with KPI dashboards built for clear operational decisions.',
  },
  {
    code: '03',
    name: 'Solutions',
    title: 'Custom Software & AI-Powered Solutions',
    description:
      'Engineer custom software, SaaS platforms, AI agents, CRM/ERP systems and workflow automations designed around real operational requirements.',
  },
];

const ESTABLISHED_ORGANISATIONS: {
  id: EnterpriseOrgId;
  name: string;
  roleContext: string;
}[] = [
  { id: 'jio', name: 'Jio', roleContext: 'Telecom & digital scale leadership background' },
  { id: 'reliance', name: 'Reliance', roleContext: 'Enterprise operations & commercial background' },
  { id: 'mckinsey', name: 'McKinsey & Company', roleContext: 'Strategy & transformation methodology background' },
  { id: 'tcs', name: 'TCS', roleContext: 'Enterprise software delivery background' },
  { id: 'google', name: 'Google', roleContext: 'Cloud, search & AI ecosystem expertise' },
  { id: 'microsoft', name: 'Microsoft', roleContext: 'Enterprise cloud & Azure engineering background' },
  { id: 'hul', name: 'Hindustan Unilever', roleContext: 'Commercial & FMCG enterprise operations background' },
  { id: 'emami', name: 'Emami Limited', roleContext: 'Commercial & regional distribution leadership background' },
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
          <p className="text-sm sm:text-base text-[#555555] max-w-xl">
            AutoNeural Solutions Private Limited designs and builds technology around your business
            processes—not the other way around.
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
              className="rounded-xl bg-[#F3F7FC] border border-black/10 hover:border-[#18F26A] hover:-translate-y-1 transition-all duration-200 p-6 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between text-xs font-semibold">
                  <span className="px-2 py-0.5 rounded bg-[#E7FFF0] text-[#04783A] font-bold">{pillar.code}</span>
                  <span className="text-[#595959] uppercase tracking-[0.1em]">{pillar.name}</span>
                </div>
                <h3 className="mt-3 font-display text-lg font-bold text-[#111111]">
                  {pillar.title}
                </h3>
                <p className="mt-2 text-sm text-[#555555] leading-relaxed">{pillar.description}</p>
              </div>
            </div>
          ))}
        </ScrollReveal>

        <div className="mt-10 rounded-2xl bg-[#EEF3FF] border border-[#165DFF]/15 p-6 sm:p-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-[#165DFF]/15">
            <div>
              <h3 className="font-display text-lg sm:text-xl font-bold text-[#111111]">
                Professional Experience Across Established Organisations
              </h3>
              <p className="text-xs sm:text-sm text-[#4A4A4A] mt-1">
                Pedigree and enterprise exposure brought across global technology, strategy, and
                commercial operations (reflecting individual career backgrounds rather than
                corporate client endorsements).
              </p>
            </div>
            <a
              href="#contact"
              className="text-xs font-semibold text-[#165DFF] hover:underline whitespace-nowrap shrink-0"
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
                className="group rounded-xl bg-white border border-black/10 hover:border-[#165DFF]/50 hover:-translate-y-0.5 transition-all duration-200 p-4 flex flex-col justify-between gap-3"
              >
                <div className="flex items-center min-h-[38px]">
                  <EnterpriseLogo id={org.id} />
                </div>
                <p className="text-xs text-[#595959] leading-snug">{org.roleContext}</p>
              </div>
            ))}
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
