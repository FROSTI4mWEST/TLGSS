import React from 'react';
import { Phone, Mail, MapPin } from 'lucide-react';
import { COMPANY_INFO } from '../data/securityData';

interface FooterProps {
  onNavigate: (path: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const go = (e: React.MouseEvent, path: string) => {
    e.preventDefault();
    onNavigate(path);
  };

  return (
    <footer className="bg-[#0D4423] text-white border-t-4 border-[#B58B2A]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-8">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6 pb-8 border-b border-white/20">
          {/* Left links */}
          <nav aria-label="Footer navigation" className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm font-medium">
            <a href="/privacy" onClick={(e) => go(e, '/privacy')} className="hover:text-[#E2BC58] transition-colors">
              Privacy
            </a>
            <a href="/terms" onClick={(e) => go(e, '/terms')} className="hover:text-[#E2BC58] transition-colors">
              Terms of Use
            </a>
            <a href="/services" onClick={(e) => go(e, '/services')} className="hover:text-[#E2BC58] transition-colors">
              Services
            </a>
            <a href="/news" onClick={(e) => go(e, '/news')} className="hover:text-[#E2BC58] transition-colors">
              News
            </a>
            <a href="/faqs" onClick={(e) => go(e, '/faqs')} className="hover:text-[#E2BC58] transition-colors">
              FAQs
            </a>
            <a href="/contact" onClick={(e) => go(e, '/contact')} className="hover:text-[#E2BC58] transition-colors">
              Dispatch &amp; Site Audits
            </a>
          </nav>

          {/* Right operational contacts */}
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm">
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="w-4 h-4 text-[#D9B14A] shrink-0" aria-hidden="true" />
              <span>Kumasi &amp; Nationwide Operations</span>
            </span>
            <a
              href={`tel:${COMPANY_INFO.dispatch.replace(/\s+/g, '')}`}
              className="inline-flex items-center gap-1.5 hover:text-[#E2BC58] transition-colors"
            >
              <Phone className="w-4 h-4 text-[#D9B14A] shrink-0" aria-hidden="true" />
              <span>{COMPANY_INFO.dispatch}</span>
            </a>
            <a
              href={`mailto:${COMPANY_INFO.email}`}
              className="inline-flex items-center gap-1.5 hover:text-[#E2BC58] transition-colors"
            >
              <Mail className="w-4 h-4 text-[#D9B14A] shrink-0" aria-hidden="true" />
              <span>Operations Desk</span>
            </a>
          </div>
        </div>

        <div className="pt-6 text-center text-sm text-white/90">
          &copy; {new Date().getFullYear()} {COMPANY_INFO.name} (TLG SS). All Rights Reserved.
        </div>
      </div>
    </footer>
  );
};
