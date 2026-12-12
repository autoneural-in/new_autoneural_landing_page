import { Quote } from 'lucide-react';
import { TESTIMONIAL_ROWS } from '../data/testimonials';
import { SectionHeader } from '../components/SectionHeader';

const CARD_HIGHLIGHTS = [
  { metric: 'text-[#090A0D]', avatar: 'glossy-black text-white', bar: 'bg-[#090A0D]' },
  { metric: 'text-[#1D4ED8]', avatar: 'bg-[#EFF4FF] text-[#1D4ED8]', bar: 'bg-[#1D4ED8]' },
  { metric: 'text-[#090A0D]', avatar: 'bg-[#F1F5F9] text-[#090A0D]', bar: 'bg-[#334155]' },
  { metric: 'text-[#7C6238]', avatar: 'bg-[#FBF8F3] text-[#7C6238]', bar: 'bg-[#9A7B4F]' },
];

export function TestimonialsMarquee() {
  return (
    <section
      id="testimonials"
      className="py-20 sm:py-24 bg-white border-b border-black/10 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <SectionHeader
            eyebrow="Testimonials"
            eyebrowAccent="blue"
            title="What Our Clients Say About Us."
            highlightWord="Say About Us."
            description="Verified operational outcomes from production AI and software deployments."
          />
          <p className="text-xs text-[#64748B] max-w-xs leading-relaxed">
            Published client results on{' '}
            <span className="font-semibold text-[#090A0D]">autoneural.in</span>. Hover any card to
            pause.
          </p>
        </div>
      </div>

      <div className="space-y-6">
        {TESTIMONIAL_ROWS.map((row) => {
          const animClass =
            row.direction === 'left'
              ? 'animate-marquee-slow-left'
              : 'animate-marquee-slow-right';

          return (
            <div key={row.id} className="marquee-track">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-2.5">
                <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#64748B]">
                  {row.label}
                </p>
              </div>

              <div className="relative overflow-hidden py-1.5">
                <div className={`flex w-max gap-4 ${animClass}`}>
                  {[...row.items, ...row.items].map((item, idx) => {
                    const palette = CARD_HIGHLIGHTS[idx % CARD_HIGHLIGHTS.length];
                    return (
                      <article
                        key={`${row.id}-${item.id}-${idx}`}
                        tabIndex={0}
                        className="group relative w-[330px] sm:w-[400px] shrink-0 rounded-2xl bg-[#F6F8FB] border border-black/10 hover:border-[#090A0D] hover:bg-white transition-all duration-200 p-6 flex flex-col justify-between overflow-hidden focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8]"
                      >
                        <span
                          aria-hidden="true"
                          className={`absolute top-0 inset-x-0 h-[2px] ${palette.bar}`}
                        />

                        <div>
                          <div className="flex items-start justify-between gap-3 pt-1">
                            <div>
                              <span
                                className={`font-display text-2xl sm:text-3xl font-extrabold tracking-tight tabular-nums ${palette.metric}`}
                              >
                                {item.metric}
                              </span>
                              <p className="text-xs font-semibold text-[#090A0D] mt-0.5">
                                {item.metricLabel}
                              </p>
                            </div>
                            <Quote
                              className="w-5 h-5 text-black/15 group-hover:text-[#090A0D] transition-colors shrink-0"
                              aria-hidden="true"
                            />
                          </div>

                          <p className="mt-4 text-sm text-[#1E293B] leading-relaxed">
                            &ldquo;{item.quote}&rdquo;
                          </p>
                        </div>

                        <div className="mt-5 pt-4 border-t border-black/10 flex items-center gap-3">
                          <div
                            aria-hidden="true"
                            className={`w-9 h-9 rounded-full font-display text-xs font-bold flex items-center justify-center shrink-0 ${palette.avatar}`}
                          >
                            {item.initials}
                          </div>
                          <div className="min-w-0">
                            <p className="font-display text-xs font-bold text-[#090A0D] truncate">
                              {item.clientRole}
                            </p>
                            <p className="text-[11px] text-[#64748B] truncate">
                              {item.sector} · {item.service}
                            </p>
                          </div>
                        </div>
                      </article>
                    );
                  })}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
