export type EnterpriseOrgId =
  | 'jio'
  | 'reliance'
  | 'mckinsey'
  | 'tcs'
  | 'google'
  | 'microsoft'
  | 'hul'
  | 'emami';

interface EnterpriseLogoProps {
  id: EnterpriseOrgId;
}

export function EnterpriseLogo({ id }: EnterpriseLogoProps) {
  switch (id) {
    case 'jio':
      return (
        <svg viewBox="0 0 110 40" className="h-9 w-auto" aria-label="Jio logo" role="img">
          <circle cx="20" cy="20" r="16" fill="#0F3CC9" />
          <text
            x="20"
            y="25"
            textAnchor="middle"
            fill="#FFFFFF"
            fontSize="14"
            fontWeight="800"
            fontFamily="Sora, sans-serif"
          >
            Jio
          </text>
          <text x="44" y="25" fill="#111111" fontSize="14" fontWeight="700" fontFamily="Sora, sans-serif">
            Jio
          </text>
        </svg>
      );

    case 'reliance':
      return (
        <svg viewBox="0 0 156 40" className="h-9 w-auto" aria-label="Reliance logo" role="img">
          <rect x="2" y="6" width="28" height="28" rx="6" fill="#00338D" />
          <path d="M10 26V14h6.5a4 4 0 0 1 0 8H10m5 0 4.5 4" stroke="#E4A93C" strokeWidth="2.4" fill="none" strokeLinecap="round" strokeLinejoin="round" />
          <text x="38" y="25" fill="#00338D" fontSize="14" fontWeight="800" fontFamily="Sora, sans-serif">
            Reliance
          </text>
        </svg>
      );

    case 'mckinsey':
      return (
        <svg viewBox="0 0 175 40" className="h-9 w-auto" aria-label="McKinsey & Company logo" role="img">
          <rect x="2" y="7" width="4" height="26" fill="#051C2C" />
          <text x="12" y="19" fill="#051C2C" fontSize="12.5" fontWeight="700" fontFamily="Georgia, serif">
            McKinsey
          </text>
          <text x="12" y="32" fill="#051C2C" fontSize="10.5" fontWeight="400" fontFamily="Georgia, serif">
            &amp; Company
          </text>
        </svg>
      );

    case 'tcs':
      return (
        <svg viewBox="0 0 135 40" className="h-9 w-auto" aria-label="TCS logo" role="img">
          <defs>
            <linearGradient id="tcsGrad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#E11D48" />
              <stop offset="50%" stopColor="#9333EA" />
              <stop offset="100%" stopColor="#2563EB" />
            </linearGradient>
          </defs>
          <text x="2" y="28" fill="url(#tcsGrad)" fontSize="22" fontWeight="800" fontFamily="Sora, sans-serif" letterSpacing="-0.5">
            tcs
          </text>
          <text x="46" y="18" fill="#111111" fontSize="8.5" fontWeight="700" fontFamily="sans-serif">
            TATA
          </text>
          <text x="46" y="28" fill="#555555" fontSize="8" fontWeight="600" fontFamily="sans-serif">
            CONSULTANCY
          </text>
        </svg>
      );

    case 'google':
      return (
        <svg viewBox="0 0 130 40" className="h-9 w-auto" aria-label="Google logo" role="img">
          <path d="M22.8 20.2c0-.7-.1-1.3-.2-2H14v3.8h5c-.2 1.2-.9 2.2-1.9 2.9v2.4h3c1.8-1.6 2.7-4 2.7-7.1z" fill="#4285F4" />
          <path d="M14 29c2.5 0 4.6-.8 6.1-2.2l-3-2.4c-.8.6-1.9.9-3.1.9-2.4 0-4.4-1.6-5.1-3.8H5.8v2.5C7.3 27 10.4 29 14 29z" fill="#34A853" />
          <path d="M8.9 21.5c-.2-.6-.3-1.2-.3-1.9s.1-1.3.3-1.9v-2.5H5.8C5.2 16.5 4.8 18 4.8 19.6s.4 3.1 1 4.4l3.1-2.5z" fill="#FBBC05" />
          <path d="M14 14c1.4 0 2.6.5 3.6 1.4l2.7-2.7C18.6 11.1 16.5 10.2 14 10.2c-3.6 0-6.7 2-8.2 5l3.1 2.5C9.6 15.6 11.6 14 14 14z" fill="#EA4335" />
          <text x="32" y="25" fill="#111111" fontSize="15" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">
            Google
          </text>
        </svg>
      );

    case 'microsoft':
      return (
        <svg viewBox="0 0 148 40" className="h-9 w-auto" aria-label="Microsoft logo" role="img">
          <rect x="2" y="9" width="10" height="10" fill="#F25022" />
          <rect x="13.5" y="9" width="10" height="10" fill="#7FBA00" />
          <rect x="2" y="20.5" width="10" height="10" fill="#00A4EF" />
          <rect x="13.5" y="20.5" width="10" height="10" fill="#FFB900" />
          <text x="31" y="25.5" fill="#111111" fontSize="15" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">
            Microsoft
          </text>
        </svg>
      );

    case 'hul':
      return (
        <svg viewBox="0 0 175 40" className="h-9 w-auto" aria-label="Hindustan Unilever logo" role="img">
          <rect x="2" y="7" width="26" height="26" rx="5" fill="#1F36C7" />
          <text
            x="15"
            y="25.5"
            textAnchor="middle"
            fill="#FFFFFF"
            fontSize="16"
            fontWeight="800"
            fontFamily="Georgia, serif"
          >
            U
          </text>
          <text x="35" y="18.5" fill="#111111" fontSize="11.5" fontWeight="700" fontFamily="Sora, sans-serif">
            Hindustan
          </text>
          <text x="35" y="30.5" fill="#1F36C7" fontSize="11.5" fontWeight="700" fontFamily="Sora, sans-serif">
            Unilever
          </text>
        </svg>
      );

    case 'emami':
      return (
        <svg viewBox="0 0 145 40" className="h-9 w-auto" aria-label="Emami Limited logo" role="img">
          <circle cx="16" cy="20" r="13" fill="#C8102E" />
          <text
            x="16"
            y="25"
            textAnchor="middle"
            fill="#FFFFFF"
            fontSize="15"
            fontWeight="800"
            fontFamily="Georgia, serif"
          >
            e
          </text>
          <text x="35" y="21" fill="#111111" fontSize="14.5" fontWeight="700" fontFamily="Sora, sans-serif">
            emami
          </text>
          <text x="35" y="31" fill="#595959" fontSize="8.5" fontWeight="600" fontFamily="sans-serif" letterSpacing="0.8">
            LIMITED
          </text>
        </svg>
      );
  }
}
