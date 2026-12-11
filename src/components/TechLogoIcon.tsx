interface TechLogoIconProps {
  id: string;
  shortLabel: string;
  color: string;
}

export function TechLogoIcon({ id, shortLabel, color }: TechLogoIconProps) {
  switch (id) {
    case 'react':
      return (
        <svg viewBox="0 0 24 24" className="w-6 h-6 shrink-0" fill="none" aria-hidden="true">
          <circle cx="12" cy="12" r="2.2" fill="#00D8FF" />
          <ellipse cx="12" cy="12" rx="10" ry="4" stroke="#00D8FF" strokeWidth="1.6" />
          <ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(60 12 12)" stroke="#00D8FF" strokeWidth="1.6" />
          <ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(120 12 12)" stroke="#00D8FF" strokeWidth="1.6" />
        </svg>
      );
    case 'nextjs':
      return (
        <svg viewBox="0 0 24 24" className="w-6 h-6 shrink-0" fill="none" aria-hidden="true">
          <defs>
            <linearGradient id="nextGrad" x1="2" y1="2" x2="22" y2="22" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#0070F3" />
              <stop offset="100%" stopColor="#00DFD8" />
            </linearGradient>
          </defs>
          <circle cx="12" cy="12" r="10.5" fill="url(#nextGrad)" />
          <path d="M8.5 16.5V7.8L16.8 18.6M15.8 7.8V13.4" stroke="#FFFFFF" strokeWidth="1.85" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'typescript':
      return (
        <svg viewBox="0 0 24 24" className="w-6 h-6 shrink-0" fill="none" aria-hidden="true">
          <rect x="2" y="2" width="20" height="20" rx="3.5" fill="#3178C6" />
          <path d="M6.5 11.2H12M9.25 11.2V18.2" stroke="#FFFFFF" strokeWidth="1.9" strokeLinecap="round" />
          <path
            d="M17.5 12.2c-.6-.5-1.4-.7-2.2-.6-.9.1-1.6.7-1.6 1.5 0 .9.7 1.3 1.9 1.7 1.2.4 2.1.8 2.1 2 0 1.2-1 2-2.4 2-1.1 0-2.1-.4-2.8-1"
            stroke="#FFFFFF"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
        </svg>
      );
    case 'javascript':
      return (
        <svg viewBox="0 0 24 24" className="w-6 h-6 shrink-0" fill="none" aria-hidden="true">
          <rect x="2" y="2" width="20" height="20" rx="3.5" fill="#F7DF1E" />
          <path d="M11 11.5V16.8c0 1.3-.7 2-1.9 2-.7 0-1.3-.3-1.7-.7" stroke="#1E293B" strokeWidth="1.9" strokeLinecap="round" />
          <path
            d="M17.8 12.2c-.5-.5-1.3-.7-2.1-.6-.9.1-1.5.7-1.5 1.4 0 .8.6 1.2 1.8 1.6 1.1.3 2 .8 2 1.9 0 1.1-.9 1.9-2.2 1.9-1 0-1.9-.3-2.6-.9"
            stroke="#1E293B"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
        </svg>
      );
    case 'tailwind':
      return (
        <svg viewBox="0 0 24 24" className="w-6 h-6 shrink-0" fill="none" aria-hidden="true">
          <path
            d="M12 6c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.31.74 1.91 1.35C13.39 10.85 14.5 12 17 12c2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.31-.74-1.91-1.35C15.61 7.15 14.5 6 12 6zm-5 6c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.31.74 1.91 1.35C8.39 16.85 9.5 18 12 18c2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.31-.74-1.91-1.35C10.61 13.15 9.5 12 7 12z"
            fill="#06B6D4"
          />
        </svg>
      );
    case 'html5':
      return (
        <svg viewBox="0 0 24 24" className="w-6 h-6 shrink-0" fill="none" aria-hidden="true">
          <path d="M4 3h16l-1.5 16.2L12 21.5l-6.5-2.3L4 3z" fill="#E34F26" />
          <path d="M12 4.4v15.6l5.2-1.8L18.4 4.4H12z" fill="#EF652A" />
          <path d="M7.8 7.5h8.4l-.3 2.4H10.4l.2 2.3h5.1l-.5 5-3.2 1-3.2-1-.2-2.4h2.2l.1 1.1 1.1.3 1.1-.3.2-1.8H8.5L7.8 7.5z" fill="#FFFFFF" />
        </svg>
      );
    case 'css3':
      return (
        <svg viewBox="0 0 24 24" className="w-6 h-6 shrink-0" fill="none" aria-hidden="true">
          <path d="M4 3h16l-1.5 16.2L12 21.5l-6.5-2.3L4 3z" fill="#1572B6" />
          <path d="M12 4.4v15.6l5.2-1.8L18.4 4.4H12z" fill="#33A9DC" />
          <path d="M7.8 7.5h8.4l-.4 2.4h-5.6l.2 2.1h5.1l-.5 5.2-3 .9-3-.9-.2-2.2h2.2l.1 1 1 .3 1-.3.2-2H8.4l-.2-2.1h5.3l.2-2H8l-.2-2.4z" fill="#FFFFFF" />
        </svg>
      );
    case 'vite':
      return (
        <svg viewBox="0 0 24 24" className="w-6 h-6 shrink-0" fill="none" aria-hidden="true">
          <defs>
            <linearGradient id="viteBg" x1="3" y1="3" x2="21" y2="21" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#41D1FF" />
              <stop offset="100%" stopColor="#BD34FE" />
            </linearGradient>
          </defs>
          <path d="M21 5.2L12.5 20.8c-.3.5-1 .5-1.3 0L3 5.2c-.3-.6.2-1.3.8-1.1l8.2 1.8c.2 0 .4 0 .6 0l7.6-1.8c.7-.2 1.1.5.8 1.1z" fill="url(#viteBg)" />
          <path d="M15.4 3.5l-4.9 1-.4 6.2 2.2-.5-.6 4.7 1.8-.9-.8 4.4 4.2-7-2.2.6.7-8.5z" fill="#FFEA83" />
        </svg>
      );
    case 'nodejs':
      return (
        <svg viewBox="0 0 24 24" className="w-6 h-6 shrink-0" fill="none" aria-hidden="true">
          <path d="M12 2.2l8.5 4.9v9.8L12 21.8l-8.5-4.9V7.1L12 2.2z" fill="#5FA04E" />
          <path d="M12 5.2l5.8 3.3v6.7L12 18.5l-5.8-3.3V8.5L12 5.2z" stroke="#FFFFFF" strokeOpacity="0.45" strokeWidth="1.2" />
          <text x="12" y="14.5" textAnchor="middle" fill="#FFFFFF" fontSize="6.8" fontWeight="800" fontFamily="sans-serif">
            JS
          </text>
        </svg>
      );
    case 'nestjs':
      return (
        <svg viewBox="0 0 24 24" className="w-6 h-6 shrink-0" fill="none" aria-hidden="true">
          <rect x="2.5" y="2.5" width="19" height="19" rx="5" fill="#C026D3" />
          <path d="M7.5 16.5L12 6.5l4.5 10-4.5-2.6-4.5 2.6z" fill="#FFFFFF" />
          <circle cx="12" cy="9.5" r="1.4" fill="#F0ABFC" />
        </svg>
      );
    case 'python':
      return (
        <svg viewBox="0 0 24 24" className="w-6 h-6 shrink-0" fill="none" aria-hidden="true">
          <path d="M11.9 2.5c-4.4 0-4.1 1.9-4.1 1.9v2h4.2v.6H6.1S3.5 6.7 3.5 11.1c0 4.4 2.3 4.2 2.3 4.2h1.4v-2s-.1-2.3 2.2-2.3h4.1s2.1 0 2.1-2V4.7s.3-2.2-3.7-2.2z" fill="#3776AB" />
          <circle cx="9.6" cy="4.7" r="0.9" fill="#FFFFFF" />
          <path d="M12.1 21.5c4.4 0 4.1-1.9 4.1-1.9v-2H12v-.6h5.9s2.6.3 2.6-4.1c0-4.4-2.3-4.2-2.3-4.2h-1.4v2s.1 2.3-2.2 2.3h-4.1s-2.1 0-2.1 2v4.3s-.3 2.2 3.7 2.2z" fill="#FFD43B" />
          <circle cx="14.4" cy="19.3" r="0.9" fill="#FFFFFF" />
        </svg>
      );
    case 'django':
      return (
        <svg viewBox="0 0 24 24" className="w-6 h-6 shrink-0" fill="none" aria-hidden="true">
          <rect x="2.5" y="2.5" width="19" height="19" rx="4.5" fill="#0C4B33" />
          <text x="12" y="15.8" textAnchor="middle" fill="#44B78B" fontSize="11" fontWeight="800" fontFamily="sans-serif">
            dj
          </text>
        </svg>
      );
    case 'postgresql':
      return (
        <svg viewBox="0 0 24 24" className="w-6 h-6 shrink-0" fill="none" aria-hidden="true">
          <path d="M12 3.5c-4.2 0-7.2 2.8-7.2 6.8 0 2.8 1.5 5 3.6 6v3.7c0 .8.7 1.4 1.5 1.2l2.1-.6 2.1.6c.8.2 1.5-.4 1.5-1.2v-3.7c2.1-1 3.6-3.2 3.6-6 0-4-3-6.8-7.2-6.8z" fill="#336791" />
          <circle cx="9.5" cy="9.5" r="1.1" fill="#FFFFFF" />
          <circle cx="14.5" cy="9.5" r="1.1" fill="#FFFFFF" />
          <path d="M12 12.2v5.4" stroke="#93C5FD" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );
    case 'redis':
      return (
        <svg viewBox="0 0 24 24" className="w-6 h-6 shrink-0" fill="none" aria-hidden="true">
          <path d="M12 15.5l8.5-3.4L12 8.7 3.5 12.1 12 15.5z" fill="#EA580C" />
          <path d="M12 18.8l8.5-3.4-2.5-1-6 2.4-6-2.4-2.5 1 8.5 3.4z" fill="#C2410C" />
          <path d="M12 12.2l8.5-3.4L12 5.4 3.5 8.8 12 12.2z" fill="#FB923C" />
          <circle cx="12" cy="8.8" r="1.2" fill="#FFFFFF" />
        </svg>
      );
    case 'docker':
      return (
        <svg viewBox="0 0 24 24" className="w-6 h-6 shrink-0" fill="none" aria-hidden="true">
          <rect x="4" y="10" width="3" height="2.5" fill="#2496ED" rx="0.4" />
          <rect x="8" y="10" width="3" height="2.5" fill="#2496ED" rx="0.4" />
          <rect x="12" y="10" width="3" height="2.5" fill="#2496ED" rx="0.4" />
          <rect x="8" y="6.8" width="3" height="2.5" fill="#0EA5E9" rx="0.4" />
          <rect x="12" y="6.8" width="3" height="2.5" fill="#0EA5E9" rx="0.4" />
          <path d="M2.5 13.5h15.5c1.5 0 2.8-.6 3.5-1.5-.5 4-3.4 7-8.5 7-5.5 0-9.5-2.3-10.5-5.5z" fill="#2496ED" />
        </svg>
      );
    case 'aws':
      return (
        <svg viewBox="0 0 24 24" className="w-6 h-6 shrink-0" fill="none" aria-hidden="true">
          <path d="M4 15.5c4.5 3 11.5 3 16 0" stroke="#FF9900" strokeWidth="2.1" strokeLinecap="round" />
          <path d="M18 14l2.5 1.2-.8 2.6" stroke="#FF9900" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          <text x="4.5" y="12.4" fill="#232F3E" fontSize="7.5" fontWeight="800" fontFamily="sans-serif">
            AWS
          </text>
        </svg>
      );
    case 'azure':
      return (
        <svg viewBox="0 0 24 24" className="w-6 h-6 shrink-0" fill="none" aria-hidden="true">
          <path d="M10.4 4L4.2 19h5.3l4.5-11-3.6-4z" fill="#0078D4" />
          <path d="M13.6 7.4l-2.8 7.5 4.9 4.1h4.1L13.6 7.4z" fill="#50E6FF" />
        </svg>
      );
    case 'openai':
      return (
        <svg viewBox="0 0 24 24" className="w-6 h-6 shrink-0" fill="none" aria-hidden="true">
          <circle cx="12" cy="12" r="9.5" fill="#10A37F" />
          <circle cx="12" cy="12" r="5.5" stroke="#FFFFFF" strokeWidth="1.5" />
          <path d="M12 6.5v11M7.2 9.2l9.6 5.6M16.8 9.2l-9.6 5.6" stroke="#FFFFFF" strokeWidth="1.35" strokeLinecap="round" />
        </svg>
      );
    case 'llms':
      return (
        <svg viewBox="0 0 24 24" className="w-6 h-6 shrink-0" fill="none" aria-hidden="true">
          <defs>
            <linearGradient id="llmGrad" x1="3" y1="3" x2="21" y2="21" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#0EA5E9" />
              <stop offset="100%" stopColor="#6366F1" />
            </linearGradient>
          </defs>
          <rect x="2.5" y="2.5" width="19" height="19" rx="5" fill="url(#llmGrad)" />
          <circle cx="8" cy="9" r="1.6" fill="#FFFFFF" />
          <circle cx="16" cy="9" r="1.6" fill="#FFFFFF" />
          <circle cx="12" cy="15.5" r="1.8" fill="#E2FF1A" />
          <path d="M8 9h8M8 9l4 6.5M16 9l-4 6.5" stroke="#FFFFFF" strokeWidth="1.4" />
        </svg>
      );
    case 'rag':
      return (
        <svg viewBox="0 0 24 24" className="w-6 h-6 shrink-0" fill="none" aria-hidden="true">
          <rect x="3" y="4" width="12" height="15" rx="2.5" fill="#059669" />
          <path d="M6 8.5h6M6 11.5h6M6 14.5h4" stroke="#FFFFFF" strokeWidth="1.5" strokeLinecap="round" />
          <circle cx="17" cy="15" r="4" fill="#06B6D4" stroke="#FFFFFF" strokeWidth="1.4" />
          <path d="M19.8 17.8l1.7 1.7" stroke="#0284C7" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
    case 'n8n':
      return (
        <svg viewBox="0 0 24 24" className="w-6 h-6 shrink-0" fill="none" aria-hidden="true">
          <path d="M6 12h6M12 12l5-4.5M12 12l5 4.5" stroke="#FF6D5A" strokeWidth="2.1" strokeLinecap="round" />
          <circle cx="5.5" cy="12" r="2.6" fill="#FF6D5A" />
          <circle cx="12" cy="12" r="2.6" fill="#FB923C" />
          <circle cx="18" cy="7.2" r="2.5" fill="#FF6D5A" />
          <circle cx="18" cy="16.8" r="2.5" fill="#FF6D5A" />
        </svg>
      );
    case 'rest-apis':
      return (
        <svg viewBox="0 0 24 24" className="w-6 h-6 shrink-0" fill="none" aria-hidden="true">
          <rect x="2.5" y="4" width="19" height="16" rx="4" fill="#165DFF" />
          <path d="M9 8.5L5.8 12 9 15.5M15 8.5L18.2 12 15 15.5M13 8l-2 8" stroke="#18F26A" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'webhooks':
      return (
        <svg viewBox="0 0 24 24" className="w-6 h-6 shrink-0" fill="none" aria-hidden="true">
          <circle cx="12" cy="6.5" r="2.6" stroke="#7C3AED" strokeWidth="2" />
          <circle cx="6.8" cy="16.2" r="2.6" stroke="#06B6D4" strokeWidth="2" />
          <circle cx="17.2" cy="16.2" r="2.6" stroke="#7C3AED" strokeWidth="2" />
          <path d="M10.8 8.8l-3 5.2M13.2 8.8l3 5.2M9.5 16.2h5" stroke="#0EA5E9" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );
    case 'speech-ai':
      return (
        <svg viewBox="0 0 24 24" className="w-6 h-6 shrink-0" fill="none" aria-hidden="true">
          <rect x="3" y="9" width="2.6" height="6" rx="1.3" fill="#059669" />
          <rect x="7.5" y="5.5" width="2.6" height="13" rx="1.3" fill="#0EA5E9" />
          <rect x="12" y="3.5" width="2.6" height="17" rx="1.3" fill="#18F26A" />
          <rect x="16.5" y="6.5" width="2.6" height="11" rx="1.3" fill="#165DFF" />
          <rect x="20.5" y="9.5" width="2" height="5" rx="1" fill="#06B6D4" />
        </svg>
      );
    case 'whatsapp':
      return (
        <svg viewBox="0 0 24 24" className="w-6 h-6 shrink-0" fill="none" aria-hidden="true">
          <path
            d="M12 2.8a9.2 9.2 0 0 0-7.95 13.8L3 21.2l4.74-1.22A9.2 9.2 0 1 0 12 2.8z"
            fill="#25D366"
          />
          <path
            d="M9.1 8.6c.2-.4.4-.4.7-.4h.5c.2 0 .4.1.5.4l.7 1.6c.1.2.1.4-.1.6l-.5.6c.6 1 1.4 1.8 2.4 2.4l.6-.5c.2-.2.4-.2.6-.1l1.6.7c.3.1.4.3.4.5v.5c0 .3-.1.6-.4.7-.6.4-1.5.5-2.6.1-1.9-.7-4-2.8-4.7-4.7-.4-1.1-.3-2 .1-2.6z"
            fill="#FFFFFF"
          />
        </svg>
      );
    case 'twilio':
      return (
        <svg viewBox="0 0 24 24" className="w-6 h-6 shrink-0" fill="none" aria-hidden="true">
          <circle cx="12" cy="12" r="9.5" fill="#0263E0" />
          <circle cx="12" cy="12" r="6.8" stroke="#FFFFFF" strokeWidth="1.5" />
          <circle cx="9.6" cy="9.6" r="1.4" fill="#38BDF8" />
          <circle cx="14.4" cy="9.6" r="1.4" fill="#FFFFFF" />
          <circle cx="9.6" cy="14.4" r="1.4" fill="#FFFFFF" />
          <circle cx="14.4" cy="14.4" r="1.4" fill="#38BDF8" />
        </svg>
      );
    case 'razorpay':
      return (
        <svg viewBox="0 0 24 24" className="w-6 h-6 shrink-0" fill="none" aria-hidden="true">
          <rect x="2.5" y="2.5" width="19" height="19" rx="4.5" fill="#0C2451" />
          <path d="M13.5 5.5L9.2 13.8l3.5-1-1.8 5.7 5.6-9.5-3.4.9 1.9-4.4z" fill="#3395FF" />
        </svg>
      );
    default:
      return (
        <span
          className="inline-flex items-center justify-center w-6 h-6 rounded-md text-[10px] font-bold tracking-tight text-white shrink-0"
          style={{ backgroundColor: color }}
          aria-hidden="true"
        >
          {shortLabel}
        </span>
      );
  }
}
