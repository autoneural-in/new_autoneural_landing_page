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
    codeText: 'text-[#04783A]',
    hoverBorder: 'hover:border-[#18F26A]',
    topBar: 'bg-[#18F26A]',
    tint: 'bg-[#E7FFF0]',
  },
  engineering: {
    codeText: 'text-[#165DFF]',
    hoverBorder: 'hover:border-[#165DFF]',
    topBar: 'bg-[#165DFF]',
    tint: 'bg-[#EEF3FF]',
  },
  'growth-marketing': {
    codeText: 'text-[#6D28D9]',
    hoverBorder: 'hover:border-[#6D28D9]',
    topBar: 'bg-[#6D28D9]',
    tint: 'bg-[#F3EEFF]',
  },
  'planning-operations': {
    codeText: 'text-[#0284C7]',
    hoverBorder: 'hover:border-[#06B6D4]',
    topBar: 'bg-[#06B6D4]',
    tint: 'bg-[#E6FAFF]',
  },
  'advisory-assurance': {
    codeText: 'text-[#526600]',
    hoverBorder: 'hover:border-[#C6E600]',
    topBar: 'bg-[#E2FF1A]',
    tint: 'bg-[#FCFFE0]',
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
    <section id="services" className="py-20 sm:py-24 bg-[#F3F7FC] border-b border-black/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, ease: [0.2, 0.8, 0.2, 1] }}
            className="max-w-3xl"
          >
            <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#04783A]">
              Complete Service Catalogue · 21 Specialised Capabilities
            </p>
            <h2 className="mt-3 font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-extrabold tracking-[-0.025em] leading-[1.15] text-[#111111] text-balance">
              Everything Your Business Needs,{' '}
              <span className="bg-gradient-to-r from-[#E7FFF0] via-[#E0F9FF] to-[#FCFFE0] text-[#04783A] px-2.5 py-0.5 rounded-md border border-[#18F26A]/50">
                Engineered
              </span>{' '}
              Under{' '}
              <span className="bg-gradient-to-r from-[#059669] via-[#06B6D4] to-[#165DFF] bg-clip-text text-transparent">
                One Roof.
              </span>
            </h2>
            <p className="mt-4 text-base sm:text-lg text-[#4A4A4A] leading-relaxed">
              Pick a business area below to explore plain-English outcomes, key deliverables, and
              dedicated capability pages across all{' '}
              <span className="font-bold text-[#0A0E12] bg-gradient-to-r from-[#18F26A]/35 via-[#06B6D4]/25 to-[#E2FF1A]/45 px-2 py-0.5 rounded">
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
                className="w-4 h-4 text-[#595959] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                id="service-search"
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Find a service (e.g. CRM, ERP, SEO)..."
                className="w-full pl-10 pr-4 py-2.5 rounded-lg bg-white border border-black/15 text-sm text-[#111111] placeholder:text-[#666666] focus:outline-none focus:border-[#165DFF]"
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
                    ? 'bg-[#111111] text-white border-[#111111] shadow-md'
                    : `bg-white text-[#111111] border-black/10 ${palette.hoverBorder}`
                }`}
              >
                <span
                  aria-hidden="true"
                  className={`absolute top-0 inset-x-0 h-[3px] ${palette.topBar}`}
                />
                <div className="flex items-center justify-between gap-2 pt-1">
                  <span
                    className={`text-[11px] font-bold uppercase tracking-[0.12em] ${
                      selected ? 'text-[#E2FF1A]' : palette.codeText
                    }`}
                  >
                    {category.code}
                  </span>
                  <span
                    className={`font-display text-sm font-extrabold tabular-nums px-2 py-0.5 rounded-md ${
                      selected ? 'bg-[#18F26A] text-[#0A0E12]' : `${palette.tint} text-[#111111]`
                    }`}
                  >
                    {count}
                  </span>
                </div>
                <div className="mt-2.5">
                  <p className="font-display text-sm font-bold">{category.title}</p>
                  <p
                    className={`mt-1 text-xs leading-snug ${
                      selected ? 'text-neutral-300' : 'text-[#555555]'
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
            className={`px-4 py-2 rounded-lg text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              activeCategory === 'all'
                ? 'bg-[#111111] text-white'
                : 'bg-white border border-black/10 text-[#333333] hover:border-[#18F26A] hover:text-[#04783A]'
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
                className={`px-4 py-2 rounded-lg text-sm font-bold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  selected
                    ? 'bg-[#18F26A] text-[#0A0E12]'
                    : 'bg-white border border-black/10 text-[#333333] hover:border-[#165DFF] hover:text-[#165DFF]'
                }`}
              >
                {category.title} ({count})
              </button>
            );
          })}
        </div>

        {visibleServices.length === 0 ? (
          <div className="mt-12 rounded-2xl bg-white border border-black/10 p-10 text-center">
            <p className="font-display text-lg font-bold text-[#111111]">
              No matching services found for &ldquo;{searchQuery}&rdquo;
            </p>
            <p className="mt-2 text-sm text-[#555555]">
              Clear the search filter or switch categories to inspect all 21 capabilities.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                onCategoryChange('all');
              }}
              className="mt-5 px-5 py-2.5 rounded-lg bg-[#18F26A] text-[#0A0E12] text-sm font-bold hover:bg-[#E2FF1A] transition-colors cursor-pointer"
            >
              Reset Service Filters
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
                      <h3 className="mt-1.5 font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#111111]">
                        {category.headline}
                      </h3>
                    </div>
                    <p className="text-sm sm:text-base text-[#555555] max-w-xl">
                      {category.description}
                    </p>
                  </div>

                  <div className="mt-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                    {items.map((service, idx) => {
                      const isExpanded = expandedServiceId === service.id;
                      const isNeonAccent = service.accent === 'red';
                      const iconBoxClass = isNeonAccent
                        ? 'bg-[#E7FFF0] text-[#04783A]'
                        : 'bg-[#EEF3FF] text-[#165DFF]';
                      const cardSurface = service.featured
                        ? isNeonAccent
                          ? 'bg-white border-[#18F26A]/55'
                          : 'bg-white border-[#165DFF]/35'
                        : 'bg-white border-black/10';
                      const highlightBox =
                        category.id === 'growth-marketing'
                          ? 'bg-gradient-to-r from-[#EEF3FF] via-[#F3EEFF] to-[#E6FAFF] text-[#4338CA]'
                          : category.id === 'planning-operations'
                            ? 'bg-gradient-to-r from-[#E6FAFF] via-[#E7FFF0] to-[#EEF3FF] text-[#065F46]'
                            : category.id === 'advisory-assurance'
                              ? 'bg-gradient-to-r from-[#FCFFE0] via-[#E7FFF0] to-[#E6FAFF] text-[#3F4D00]'
                              : isNeonAccent
                                ? 'bg-gradient-to-r from-[#E7FFF0] via-[#E6FAFF] to-[#FCFFE0] text-[#045E2C]'
                                : 'bg-gradient-to-r from-[#EEF3FF] via-[#E6FAFF] to-[#E7FFF0] text-[#0F43B8]';

                      return (
                        <motion.article
                          key={service.id}
                          initial={{ opacity: 0, y: 20 }}
                          whileInView={{ opacity: 1, y: 0 }}
                          viewport={{ once: true, amount: 0.12 }}
                          transition={{ duration: 0.42, delay: Math.min(idx * 0.04, 0.2) }}
                          whileHover={{ y: -4 }}
                          className={`group rounded-xl border hover:border-[#18F26A] hover:shadow-md transition-all p-6 flex flex-col justify-between ${cardSurface}`}
                        >
                          <div>
                            <div className="flex items-start justify-between gap-4">
                              <div
                                className={`w-11 h-11 rounded-lg flex items-center justify-center shrink-0 transition-transform duration-200 group-hover:scale-105 ${iconBoxClass}`}
                              >
                                <ServiceIcon name={service.iconName} className="w-5 h-5" />
                              </div>
                              <div className="text-right">
                                <span className="text-xs font-semibold text-[#595959] tabular-nums block">
                                  {service.number} / {service.categoryLabel}
                                </span>
                                {service.featured ? (
                                  <span className="inline-flex items-center gap-1 text-[11px] font-bold text-[#04783A] bg-[#E7FFF0] px-2 py-0.5 rounded mt-1">
                                    <Sparkles className="w-3 h-3" aria-hidden="true" />
                                    Flagship Capability
                                  </span>
                                ) : null}
                              </div>
                            </div>

                            <h4 className="mt-5 font-display text-xl font-bold text-[#111111] group-hover:text-[#04783A] transition-colors">
                              {service.name}
                            </h4>

                            <div className={`mt-2.5 rounded-lg px-3 py-2 text-xs font-semibold ${highlightBox}`}>
                              Best for: {service.bestFor}
                            </div>

                            <p className="mt-3 text-sm text-[#4A4A4A] leading-relaxed">
                              {service.description}
                            </p>

                            <button
                              type="button"
                              onClick={() => toggleExpand(service.id)}
                              aria-expanded={isExpanded}
                              className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-[#165DFF] hover:text-[#111111] transition-colors cursor-pointer"
                            >
                              <span>{isExpanded ? 'Hide scope details' : 'View key scope'}</span>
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
                                  className="overflow-hidden mt-3 pt-3 border-t border-black/10 space-y-1.5 text-xs text-[#444444]"
                                >
                                  {service.deliverables.map((item) => (
                                    <li key={item} className="flex items-center gap-2">
                                      <span className="text-[#04783A] font-bold">·</span>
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
                              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#111111] hover:text-[#04783A] transition-colors"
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
                              className="px-3.5 py-1.5 rounded-md bg-[#F3F7FC] border border-black/10 text-xs font-bold text-[#111111] hover:bg-[#18F26A] hover:text-[#0A0E12] hover:border-[#18F26A] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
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
