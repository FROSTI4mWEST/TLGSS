import React from 'react';
import { Home, ArrowRight, ShieldAlert } from 'lucide-react';
import { PageHero } from '../components/PageHero';

interface NotFoundPageProps {
  missingPath: string;
  onNavigate: (path: string) => void;
}

export const NotFoundPage: React.FC<NotFoundPageProps> = ({ missingPath, onNavigate }) => {
  const go = (e: React.MouseEvent, path: string) => {
    e.preventDefault();
    onNavigate(path);
  };

  return (
    <PageHero className="py-14 md:py-20">
      <div
        aria-labelledby="not-found-title"
        className="w-full bg-white border-2 border-[#0D4423] border-t-4 border-t-[#B58B2A] rounded-none p-6 sm:p-8 text-center shadow-sm"
      >
        <div className="w-16 h-16 rounded-none bg-[#0D4423] text-[#E2BC58] mx-auto mb-6 flex items-center justify-center">
          <ShieldAlert className="w-8 h-8" aria-hidden="true" />
        </div>

        <p className="font-display text-6xl sm:text-7xl font-extrabold text-[#0D4423] tracking-tight tabular-nums">
          404
        </p>

        <h1
          id="not-found-title"
          className="font-display text-2xl sm:text-3xl font-bold text-[#1B241E] mt-3 text-balance"
        >
          Sector Not Found
        </h1>

        <p className="text-zinc-600 text-sm sm:text-base mt-3 leading-relaxed">
          The requested route <span className="font-semibold text-[#1B241E]">{missingPath}</span>{' '}
          could not be located on TLG Security Service. Return to our operations command
          home or select a security unit below.
        </p>

        <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3">
          <a
            href="/"
            onClick={(e) => go(e, '/')}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-none bg-[#0D4423] hover:bg-[#082F18] text-white font-semibold text-sm px-7 py-3.5 transition-colors border-b-4 border-[#B58B2A] min-h-[44px]"
          >
            <Home className="w-4 h-4" aria-hidden="true" />
            <span>Return Home</span>
          </a>

          <a
            href="/services"
            onClick={(e) => go(e, '/services')}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-none border-2 border-[#0D4423] hover:bg-[#0D4423] text-[#0D4423] hover:text-white font-semibold text-sm px-6 py-3.5 transition-colors min-h-[44px]"
          >
            <span>Browse Services</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </a>
        </div>

        <div className="mt-8 pt-6 border-t border-zinc-200 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-xs sm:text-sm text-zinc-600">
          <a href="/about" onClick={(e) => go(e, '/about')} className="hover:text-[#0D4423]">
            About TLG SS
          </a>
          <span aria-hidden="true">·</span>
          <a href="/faqs" onClick={(e) => go(e, '/faqs')} className="hover:text-[#0D4423]">
            FAQs
          </a>
          <span aria-hidden="true">·</span>
          <a href="/contact" onClick={(e) => go(e, '/contact')} className="hover:text-[#0D4423]">
            24/7 Operations Desk
          </a>
        </div>
      </div>
    </PageHero>
  );
};
