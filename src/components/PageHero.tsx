import React, { type ReactNode } from 'react';
import { HERO_OFFICER_VIDEO_URL } from '../data/securityData';

interface PageHeroProps {
  children: ReactNode;
  className?: string;
}

export const PageHero: React.FC<PageHeroProps> = ({
  children,
  className = 'py-14 md:py-20',
}) => (
  <section className={`relative overflow-hidden bg-[#F6F8F6] border-b border-zinc-200 ${className}`}>
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative min-h-[220px] md:min-h-[260px] flex items-center">
      <div className="relative z-10 ml-auto w-full max-w-[72%] md:max-w-[66%]">{children}</div>
      <video
        autoPlay
        loop
        muted
        playsInline
        preload="auto"
        aria-hidden="true"
        className="absolute left-0 bottom-0 h-[92%] w-[25%] md:w-[32%] object-contain object-bottom pointer-events-none"
      >
        <source src={HERO_OFFICER_VIDEO_URL} type="video/webm" />
      </video>
    </div>
  </section>
);
