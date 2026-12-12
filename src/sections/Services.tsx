import { useMemo, useState } from 'react';
import { ArrowUpRight, ChevronDown, Search, Sparkles } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { ALL_SERVICES, SERVICE_CATEGORIES } from '../data/services';
import { filterServices, type ServiceCategoryId } from '../utils/serviceFilter';
import { ServiceIcon } from '../components/ServiceIcon';

interface ServicesProps {
  activeCategory: ServiceCategoryId;
  onCategoryChange: (category: ServiceCategoryId) => void;
  onSelectServiceForEnquiry: (serviceName: string) => void;
}

const PILLAR_PALETTES: Record<
  string,
  { codeText: string; hoverBorder: string; topBar: string; tint: string }
> = {
  'ai-automation': {
    codeText: 'text-[#090A0D]',
    hoverBorder: 'hover:border-[#090A0D]',
    topBar: 'bg-[#090A0D]',
    tint: 'bg-[#EEF2F6]',
  },
  engineering: {
    codeText: 'text-[#1D4ED8]',
    hoverBorder: 'hover:border-[#1D4ED8]',
    topBar: 'bg-[#1D4ED8]',
    tint: 'bg-[#EFF4FF]',
  },
  'growth-marketing': {
    codeText: 'text-[#334155]',
    hoverBorder: 'hover:border-[#334155]',
    topBar: 'bg-[#334155]',
    tint: 'bg-[#F1F5F9]',
  },
  'planning-operations': {
    codeText: 'text-[#1E3A8A]',
    hoverBorder: 'hover:border-[#1E3A8A]',
    topBar: 'bg-[#1E3A8A]',
    tint: 'bg-[#EFF4FF]',
  },
  'advisory-assurance': {
    codeText: 'text-[#7C6238]',
    hoverBorder: 'hover:border-[#9A7B4F]',
    topBar: 'bg-[#9A7B4F]',
    tint: 'bg-[#FBF8F3]',
  },
};

export function Services({
  activeCategory,
  onCategoryChange,
  onSelectServiceForEnquiry,
}: ServicesProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [expandedServiceId, setExpandedServiceId] = useState<string | null>(null);

  const visibleServices = useMemo(
    () => filterServices(ALL_SERVICES, activeCategory, searchQuery),
    [activeCategory, searchQuery]
  );

  const categoriesToRender = useMemo(() => {
    if (activeCategory !== 'all') {
      return SERVICE_CATEGORIES.filter((cat) => cat.id === activeCategory);
    }
    return SERVICE_CATEGORIES;
  }, [activeCategory]);

  const toggleExpand = (id: string) => {
    setExpandedServiceId((prev) => (prev === id ? null : id));
  };

  return (
    <section id="services" className="py-20 sm:py-24 bg-[#F6F8FB] border-b border-black/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, ease: [0.2, 0.8, 0.2, 1] }}
            className="max-w-3xl"
          >
            <p className="text-xs font-semibold tracking-[0.16em] uppercase text-[#475569]">
              Service Catalogue · 21 Specialised Capabilities
            </p>
            <h2 className="mt-3 font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-extrabold tracking-[-0.025em] leading-[1.18] text-[#090A0D] text-balance">
              Everything Your Business Needs,{' '}
              <span className="glossy-black text-white px-3 py-0.5 rounded-lg inline-block">
                Engineered
              </span>{' '}
              Under{' '}
              <span className="bg-gradient-to-r from-[#090A0D] via-[#1E3A8A] to-[#1D4ED8] bg-clip-text text-transparent">
                One Roof.
              </span>
            </h2>
            <p className="mt-4 text-base sm:text-lg text-[#475569] leading-relaxed">
              Pick a practice below to view outcomes and deliverables across all{' '}
              <span className="font-semibold text-white glossy-black px-2 py-0.5 rounded text-sm">
                21 services
              </span>
              .
            </p>
          </motion.div>

          <div className="w-full lg:w-72 shrink-0">
            <label htmlFor="service-search" className="sr-only">
              Search services
            </label>
            <div className="relative">
              <Search
                className="w-4 h-4 text-[#64748B] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                id="service-search"
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Find a service (e.g. CRM, ERP, SEO)..."
                className="w-full pl-10 pr-4 py-2.5 rounded-lg bg-white border border-black/15 text-sm text-[#090A0D] placeholder:text-[#94A3B8] focus:outline-none focus:border-[#090A0D]"
              />
            </div>
          </div>
        </div>

        <div className="mt-9 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
          {SERVICE_CATEGORIES.map((category, idx) => {
            const count = ALL_SERVICES.filter((s) => s.categoryId === category.id).length;
            const selected = activeCategory === category.id;
            const palette = PILLAR_PALETTES[category.id] ?? PILLAR_PALETTES.engineering;

            return (
              <motion.button
                key={category.id}
                type="button"
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
                whileHover={{ y: -3 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => onCategoryChange(selected ? 'all' : category.id)}
                className={`relative overflow-hidden text-left rounded-xl p-4 border transition-colors flex flex-col justify-between cursor-pointer ${
                  selected
                    ? 'glossy-black text-white border-[#090A0D]'
                    : `bg-white text-[#090A0D] border-black/10 ${palette.hoverBorder}`
                }`}
              >
                <span
                  aria-hidden="true"
                  className={`absolute top-0 inset-x-0 h-[2px] ${
                    selected ? 'bg-white/40' : palette.topBar
                  }`}
                />
                <div className="flex items-center justify-between gap-2 pt-1">
                  <span
                    className={`text-[11px] font-bold uppercase tracking-[0.12em] ${
                      selected ? 'text-[#CBD5E1]' : palette.codeText
                    }`}
                  >
                    {category.code}
                  </span>
                  <span
                    className={`font-display text-sm font-extrabold tabular-nums px-2 py-0.5 rounded-md ${
                      selected ? 'bg-white text-[#090A0D]' : `${palette.tint} text-[#090A0D]`
                    }`}
                  >
                    {count}
                  </span>
                </div>
                <div className="mt-2.5">
                  <p className="font-display text-sm font-bold">{category.title}</p>
                  <p
                    className={`mt-1 text-xs leading-snug ${
                      selected ? 'text-neutral-300' : 'text-[#64748B]'
                    }`}
                  >
                    {category.quickSummary}
                  </p>
                </div>
              </motion.button>
            );
          })}
        </div>

        <div
          role="tablist"
          aria-label="Service categories"
          className="mt-6 flex flex-wrap items-center gap-2 border-b border-black/10 pb-5"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeCategory === 'all'}
            onClick={() => onCategoryChange('all')}
            className={`px-4 py-2 rounded-lg text-sm font-semibold transition-all whitespace-nowrap shrink-0 cursor-pointer ${
              activeCategory === 'all'
                ? 'glossy-black text-white'
                : 'bg-white border border-black/10 text-[#334155] hover:border-[#090A0D] hover:text-[#090A0D]'
            }`}
          >
            All Services ({ALL_SERVICES.length})
          </button>

          {SERVICE_CATEGORIES.map((category) => {
            const count = ALL_SERVICES.filter((s) => s.categoryId === category.id).length;
            const selected = activeCategory === category.id;
            return (
              <button
                key={category.id}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => onCategoryChange(category.id)}
                className={`px-4 py-2 rounded-lg text-sm font-semibold transition-all whitespace-nowrap shrink-0 cursor-pointer ${
                  selected
                    ? 'glossy-black text-white'
                    : 'bg-white border border-black/10 text-[#334155] hover:border-[#090A0D] hover:text-[#090A0D]'
                }`}
              >
                {category.title} ({count})
              </button>
            );
          })}
        </div>

        {visibleServices.length === 0 ? (
          <div className="mt-12 rounded-2xl bg-white border border-black/10 p-10 text-center">
            <p className="font-display text-lg font-bold text-[#090A0D]">
              No matching services found for &ldquo;{searchQuery}&rdquo;
            </p>
            <p className="mt-2 text-sm text-[#64748B]">
              Reset filters to inspect all 21 capabilities.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                onCategoryChange('all');
              }}
              className="mt-5 px-5 py-2.5 rounded-lg glossy-black text-sm font-semibold transition-all cursor-pointer"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="mt-12 space-y-14">
            {categoriesToRender.map((category) => {
              const items = visibleServices.filter((s) => s.categoryId === category.id);
              if (items.length === 0) return null;

              const palette = PILLAR_PALETTES[category.id] ?? PILLAR_PALETTES.engineering;

              return (
                <div key={category.id}>
                  <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-black/10">
                    <div>
                      <p className={`text-xs font-semibold uppercase tracking-[0.14em] ${palette.codeText}`}>
                        {category.code} · {category.title}
                      </p>
                      <h3 className="mt-1.5 font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#090A0D]">
                        {category.headline}
                      </h3>
                    </div>
                    <p className="text-sm sm:text-base text-[#475569] max-w-xl">
                      {category.description}
                    </p>
                  </div>

                  <div className="mt-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                    {items.map((service, idx) => {
                      const isExpanded = expandedServiceId === service.id;
                      const isPrimaryTone = service.accent === 'red';
                      const iconBoxClass = isPrimaryTone
                        ? 'glossy-black text-white'
                        : 'bg-[#EFF4FF] text-[#1D4ED8] border border-[#1D4ED8]/15';
                      const cardSurface = service.featured
                        ? 'bg-white border-black/20 shadow-xs'
                        : 'bg-white border-black/10';
                      const highlightBox = isPrimaryTone
                        ? 'bg-[#F6F8FB] border border-black/8 text-[#090A0D]'
                        : 'bg-[#EFF4FF] border border-[#1D4ED8]/12 text-[#1E3A8A]';

                      return (
                        <motion.article
                          key={service.id}
                          initial={{ opacity: 0, y: 20 }}
                          whileInView={{ opacity: 1, y: 0 }}
                          viewport={{ once: true, amount: 0.12 }}
                          transition={{ duration: 0.42, delay: Math.min(idx * 0.04, 0.2) }}
                          whileHover={{ y: -4 }}
                          className={`group rounded-xl border hover:border-[#090A0D] hover:shadow-md transition-all p-6 flex flex-col justify-between ${cardSurface}`}
                        >
                          <div>
                            <div className="flex items-start justify-between gap-4">
                              <div
                                className={`w-11 h-11 rounded-lg flex items-center justify-center shrink-0 transition-transform duration-200 group-hover:scale-105 ${iconBoxClass}`}
                              >
                                <ServiceIcon name={service.iconName} className="w-5 h-5" />
                              </div>
                              <div className="text-right">
                                <span className="text-xs font-semibold text-[#64748B] tabular-nums block">
                                  {service.number} / {service.categoryLabel}
                                </span>
                                {service.featured ? (
                                  <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-white glossy-black px-2 py-0.5 rounded mt-1">
                                    <Sparkles className="w-3 h-3 text-[#D6BE96]" aria-hidden="true" />
                                    Flagship
                                  </span>
                                ) : null}
                              </div>
                            </div>

                            <h4 className="mt-5 font-display text-xl font-bold text-[#090A0D] group-hover:text-[#1D4ED8] transition-colors">
                              {service.name}
                            </h4>

                            <div className={`mt-2.5 rounded-lg px-3 py-2 text-xs font-semibold ${highlightBox}`}>
                              Best for: {service.bestFor}
                            </div>

                            <p className="mt-3 text-sm text-[#475569] leading-relaxed">
                              {service.description}
                            </p>

                            <button
                              type="button"
                              onClick={() => toggleExpand(service.id)}
                              aria-expanded={isExpanded}
                              className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-[#1D4ED8] hover:text-[#090A0D] transition-colors cursor-pointer"
                            >
                              <span>{isExpanded ? 'Hide scope' : 'Key deliverables'}</span>
                              <ChevronDown
                                className={`w-3.5 h-3.5 transition-transform duration-200 ${
                                  isExpanded ? 'rotate-180' : ''
                                }`}
                                aria-hidden="true"
                              />
                            </button>

                            <AnimatePresence initial={false}>
                              {isExpanded ? (
                                <motion.ul
                                  initial={{ opacity: 0, height: 0 }}
                                  animate={{ opacity: 1, height: 'auto' }}
                                  exit={{ opacity: 0, height: 0 }}
                                  transition={{ duration: 0.22, ease: 'easeOut' }}
                                  className="overflow-hidden mt-3 pt-3 border-t border-black/10 space-y-1.5 text-xs text-[#334155]"
                                >
                                  {service.deliverables.map((item) => (
                                    <li key={item} className="flex items-center gap-2">
                                      <span className="text-[#090A0D] font-bold">·</span>
                                      <span>{item}</span>
                                    </li>
                                  ))}
                                </motion.ul>
                              ) : null}
                            </AnimatePresence>
                          </div>

                          <div className="mt-6 pt-4 border-t border-black/10 flex items-center justify-between gap-3">
                            <a
                              href={service.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#090A0D] hover:text-[#1D4ED8] transition-colors"
                            >
                              <span>Explore Service</span>
                              <ArrowUpRight
                                className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                                aria-hidden="true"
                              />
                            </a>

                            <button
                              type="button"
                              onClick={() => onSelectServiceForEnquiry(service.name)}
                              className="px-3.5 py-1.5 rounded-md bg-[#F6F8FB] border border-black/10 text-xs font-semibold text-[#090A0D] hover:bg-[#090A0D] hover:text-white hover:border-[#090A0D] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                            >
                              Enquire
                            </button>
                          </div>
                        </motion.article>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
