import { useState } from 'react';
import { Building2 } from 'lucide-react';

interface ResilientImageProps {
  src: string | null;
  alt: string;
  fallbackLabel: string;
  className?: string;
  containerClassName?: string;
}

export function ResilientImage({
  src,
  alt,
  fallbackLabel,
  className = 'w-full h-full object-cover',
  containerClassName = 'relative overflow-hidden bg-[#18181B]',
}: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);

  if (!src || hasError) {
    return (
      <div
        className={`${containerClassName} flex flex-col items-center justify-center bg-gradient-to-br from-[#16181D] via-[#242424] to-[#111111] text-white p-6`}
        role="img"
        aria-label={alt}
      >
        <div className="w-12 h-12 rounded-xl border border-white/15 bg-white/5 flex items-center justify-center mb-3">
          <Building2 className="w-6 h-6 text-[#CBD5E1]" aria-hidden="true" />
        </div>
        <span className="font-display text-sm font-semibold tracking-wide text-white/90 text-center">
          {fallbackLabel}
        </span>
      </div>
    );
  }

  return (
    <div className={containerClassName}>
      <img
        src={src}
        alt={alt}
        loading="lazy"
        referrerPolicy="no-referrer"
        onError={() => setHasError(true)}
        className={className}
      />
    </div>
  );
}
