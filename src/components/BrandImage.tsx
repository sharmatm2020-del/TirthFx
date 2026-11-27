import { useState } from 'react';

interface BrandImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackLabel?: string;
  fallbackIcon?: string;
}

export function BrandImage({
  src,
  alt,
  className = '',
  fallbackLabel = 'Tirth FX',
  fallbackIcon = 'candlestick_chart',
}: BrandImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-light-surface-container to-light-surface-variant text-light-primary ${className}`}
      >
        <span className="material-symbols-outlined text-headline-lg mb-2" aria-hidden="true">
          {fallbackIcon}
        </span>
        <span className="font-label text-label-sm text-light-on-surface-variant px-3 text-center">
          {fallbackLabel}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
