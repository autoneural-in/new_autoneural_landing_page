import { motion } from 'motion/react';
import { Star } from 'lucide-react';
import { ScrollReveal } from '../components/ScrollReveal';

export function PartnersAndPress() {
  return (
    <section
      id="partners"
      className="py-16 sm:py-20 bg-[#F3F7FC] border-b border-black/10 text-[#111111]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#165DFF]">
            Ecosystem &amp; Partner Credentials
          </p>
          <h2 className="mt-2 font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#111111]">
            Trusted Platforms &amp; Verified Partnerships
          </h2>
        </div>

        <ScrollReveal
          staggerSelector="[data-partner-card]"
          stagger={0.08}
          y={20}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5"
        >
          {/* 1. Google Partner */}
          <motion.div
            data-partner-card
            whileHover={{ y: -4 }}
            className="rounded-2xl bg-white border border-black/10 hover:border-[#4285F4]/50 p-6 flex flex-col items-center justify-center text-center shadow-xs transition-colors"
          >
            <div className="flex items-center gap-3" role="img" aria-label="Google Partner logo">
              <svg width="34" height="34" viewBox="0 0 24 24" aria-hidden="true">
                <path
                  d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                  fill="#4285F4"
                />
                <path
                  d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                  fill="#34A853"
                />
                <path
                  d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                  fill="#FBBC05"
                />
                <path
                  d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                  fill="#EA4335"
                />
              </svg>
              <div className="text-left leading-tight">
                <span className="block font-display text-lg font-bold tracking-tight text-[#202124]">
                  Google
                </span>
                <span className="block text-xs font-bold uppercase tracking-[0.12em] text-[#4285F4]">
                  Partner
                </span>
              </div>
            </div>
            <p className="mt-3 text-xs text-[#595959]">Cloud, Search &amp; Performance Ads</p>
          </motion.div>

          {/* 2. Meta Business Partner */}
          <motion.div
            data-partner-card
            whileHover={{ y: -4 }}
            className="rounded-2xl bg-white border border-black/10 hover:border-[#0081FB]/50 p-6 flex flex-col items-center justify-center text-center shadow-xs transition-colors"
          >
            <div className="flex items-center gap-3" role="img" aria-label="Meta Partner logo">
              <svg width="38" height="28" viewBox="0 0 48 32" fill="none" aria-hidden="true">
                <path
                  d="M14.2 6C9.1 6 5 10.5 5 16.5C5 22.1 8.6 26 13.4 26C17.5 26 20.5 22.8 24 17.5C27.5 22.8 30.5 26 34.6 26C39.4 26 43 22.1 43 16.5C43 10.5 38.9 6 33.8 6C29.7 6 26.8 9.2 24 13.5C21.2 9.2 18.3 6 14.2 6Z"
                  stroke="#0081FB"
                  strokeWidth="4.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              <div className="text-left leading-tight">
                <span className="block font-display text-lg font-bold tracking-tight text-[#111111]">
                  Meta
                </span>
                <span className="block text-xs font-bold uppercase tracking-[0.1em] text-[#0081FB]">
                  Business Partner
                </span>
              </div>
            </div>
            <p className="mt-3 text-xs text-[#595959]">WhatsApp Business API &amp; Growth</p>
          </motion.div>

          {/* 3. Clutch Premier Verified */}
          <motion.div
            data-partner-card
            whileHover={{ y: -4 }}
            className="rounded-2xl bg-white border border-black/10 hover:border-[#18F26A]/65 p-6 flex flex-col items-center justify-center text-center shadow-xs transition-colors"
          >
            <div
              className="flex items-center gap-3"
              role="img"
              aria-label="Clutch Premier Verified logo"
            >
              <svg width="34" height="34" viewBox="0 0 36 36" fill="none" aria-hidden="true">
                <circle cx="18" cy="18" r="17" fill="#17313B" />
                <path
                  d="M23.5 13.5C22.2 11.9 20.2 11 18 11C14.1 11 11 14.1 11 18C11 21.9 14.1 25 18 25C20.2 25 22.2 24.1 23.5 22.5"
                  stroke="#FFFFFF"
                  strokeWidth="3.2"
                  strokeLinecap="round"
                />
                <circle cx="24" cy="18" r="2.6" fill="#18F26A" />
              </svg>
              <div className="text-left leading-tight">
                <span className="block font-display text-lg font-extrabold tracking-tight text-[#17313B]">
                  Clutch
                </span>
                <span className="block text-[11px] font-bold uppercase tracking-[0.1em] text-[#04783A]">
                  Premier Verified
                </span>
              </div>
            </div>
            <div className="mt-3 flex items-center justify-center gap-1" aria-label="Verified rating">
              {[1, 2, 3, 4, 5].map((n) => (
                <Star
                  key={n}
                  className="w-3.5 h-3.5 fill-[#F59E0B] text-[#F59E0B]"
                  aria-hidden="true"
                />
              ))}
            </div>
          </motion.div>

          {/* 4. HubSpot Solutions Partner */}
          <motion.div
            data-partner-card
            whileHover={{ y: -4 }}
            className="rounded-2xl bg-white border border-black/10 hover:border-[#FF7A59]/50 p-6 flex flex-col items-center justify-center text-center shadow-xs transition-colors"
          >
            <div className="flex items-center gap-3" role="img" aria-label="HubSpot Partner logo">
              <svg width="34" height="34" viewBox="0 0 36 36" fill="none" aria-hidden="true">
                <circle cx="18" cy="18" r="5" stroke="#FF7A59" strokeWidth="3.2" />
                <circle cx="18" cy="6.5" r="2.6" fill="#FF7A59" />
                <line x1="18" y1="9" x2="18" y2="13" stroke="#FF7A59" strokeWidth="2.8" />
                <circle cx="28" cy="24" r="3.2" fill="#FF7A59" />
                <line x1="22.3" y1="20.6" x2="25.5" y2="22.5" stroke="#FF7A59" strokeWidth="2.8" />
                <circle cx="8" cy="24" r="2.6" fill="#FF7A59" />
                <line x1="13.7" y1="20.6" x2="10.2" y2="22.7" stroke="#FF7A59" strokeWidth="2.8" />
              </svg>
              <div className="text-left leading-tight">
                <span className="block font-display text-lg font-extrabold tracking-tight text-[#2D3E50]">
                  HubSpot
                </span>
                <span className="block text-[11px] font-bold uppercase tracking-[0.1em] text-[#FF7A59]">
                  Solutions Partner
                </span>
              </div>
            </div>
            <p className="mt-3 text-xs text-[#595959]">CRM Integration &amp; RevOps Automation</p>
          </motion.div>
        </ScrollReveal>

        {/* Featured on Dailyhunt */}
        <div className="mt-12 pt-10 border-t border-black/10 flex flex-col items-center justify-center text-center">
          <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#595959]">
            Featured On
          </p>

          <motion.div
            whileHover={{ scale: 1.02 }}
            className="mt-4 inline-flex items-center gap-4 px-7 py-4 rounded-2xl bg-white border border-black/10 shadow-sm"
            role="img"
            aria-label="Featured on Dailyhunt logo"
          >
            <svg width="42" height="42" viewBox="0 0 44 44" fill="none" aria-hidden="true">
              <rect width="44" height="44" rx="11" fill="#111111" />
              <rect x="3" y="3" width="38" height="38" rx="9" fill="url(#dhGrad)" opacity="0.16" />
              <defs>
                <linearGradient id="dhGrad" x1="0" y1="0" x2="44" y2="44">
                  <stop offset="0%" stopColor="#FF6B00" />
                  <stop offset="100%" stopColor="#FF9E2C" />
                </linearGradient>
              </defs>
              <text
                x="22"
                y="29"
                textAnchor="middle"
                fill="#FF6B00"
                fontFamily="Sora, system-ui, sans-serif"
                fontWeight="800"
                fontSize="20"
                letterSpacing="-0.5"
              >
                dh
              </text>
            </svg>
            <div className="text-left leading-tight">
              <span className="block font-display text-2xl font-extrabold tracking-tight text-[#111111]">
                daily<span className="text-[#FF6B00]">hunt</span>
              </span>
              <span className="block text-[11px] font-semibold uppercase tracking-[0.1em] text-[#595959]">
                Featured Technology Coverage
              </span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
