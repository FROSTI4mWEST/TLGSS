import React, { useState } from 'react';
import { Shield } from 'lucide-react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
  sizes?: string;
}

const getResponsiveSrcSet = (src: string) => {
  if (!src.startsWith('https://images.unsplash.com/')) return undefined;

  const imageUrl = new URL(src);
  return [480, 800, 1200]
    .map((width) => {
      const candidate = new URL(imageUrl);
      candidate.searchParams.set('w', String(width));
      candidate.searchParams.set('q', '75');
      return `${candidate.toString()} ${width}w`;
    })
    .join(', ');
};

export const ResilientImage: React.FC<ResilientImageProps> = ({
  src,
  alt,
  className = '',
  fallbackTitle = 'TLG Security Service',
  sizes = '(min-width: 1024px) 40vw, 100vw',
}) => {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-[#F4F6F4] text-[#1B241E] p-4 text-center ${className}`}
      >
        <Shield className="w-8 h-8 text-[#0D4423] mb-2" aria-hidden="true" />
        <span className="text-xs font-semibold">{fallbackTitle}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      srcSet={getResponsiveSrcSet(src)}
      sizes={sizes}
      alt={alt}
      referrerPolicy="no-referrer"
      loading="lazy"
      decoding="async"
      onError={() => setHasError(true)}
      className={className}
    />
  );
};
