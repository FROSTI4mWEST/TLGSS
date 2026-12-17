import React, { useState } from 'react';
import { ChevronDown, ArrowRight } from 'lucide-react';
import { FAQS } from '../data/securityData';
import { PageHero } from '../components/PageHero';
import { Button } from '@/components/ui/button';

interface FaqsPageProps {
  onNavigate: (path: string) => void;
}

export const FaqsPage: React.FC<FaqsPageProps> = ({ onNavigate }) => {
  const [openId, setOpenId] = useState<string>(FAQS[0].id);

  const go = (e: React.MouseEvent, path: string) => {
    e.preventDefault();
    onNavigate(path);
  };

  return (
    <div className="bg-white">
      <PageHero>
        <div className="text-center">
          <p className="text-xs font-bold tracking-[0.2em] text-[#856314] uppercase">
            FREQUENTLY ASKED QUESTIONS
          </p>
          <h1 className="font-display text-3xl sm:text-5xl font-bold text-[#1B241E] mt-2 text-balance">
            Security Service FAQs
          </h1>
          <p className="text-zinc-600 max-w-xl mx-auto mt-4 text-base">
            Answers about our services, licensing, and 24/7 support.
          </p>
        </div>
      </PageHero>

      <section className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-14 md:py-20">
        <div className="divide-y divide-zinc-200 border border-zinc-200 rounded-none bg-white overflow-hidden">
          {FAQS.map((item) => {
            const isOpen = openId === item.id;
            return (
              <div key={item.id}>
                <Button
                  type="button"
                  variant="ghost"
                  onClick={() => setOpenId(isOpen ? '' : item.id)}
                  aria-expanded={isOpen}
                  className="h-auto w-full px-6 py-5 text-left flex items-center justify-between gap-4 hover:bg-[#F6F8F6] transition-colors cursor-pointer min-h-[56px] whitespace-normal"
                >
                  <div>
                    <span className="text-xs font-bold text-[#856314] uppercase block mb-1">
                      {item.category}
                    </span>
                    <span className="font-display font-bold text-base sm:text-lg text-[#1B241E]">
                      {item.question}
                    </span>
                  </div>
                  <ChevronDown
                    className={`w-5 h-5 text-zinc-500 shrink-0 transition-transform ${
                      isOpen ? 'rotate-180 text-[#0D4423]' : ''
                    }`}
                    aria-hidden="true"
                  />
                </Button>
                {isOpen && (
                  <div className="px-6 pb-5 pt-1 text-sm sm:text-base text-zinc-600 leading-relaxed">
                    {item.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <div className="mt-10 bg-[#F6F8F6] border border-zinc-200 border-t-4 border-t-[#0D4423] rounded-none p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
          <div>
            <h2 className="font-display font-bold text-xl text-[#1B241E]">
              Need a tailored security assessment?
            </h2>
            <p className="text-sm text-zinc-600 mt-1">
              Connect directly with our 24/7 Tactical Dispatch &amp; Site Audit team.
            </p>
          </div>
          <a
            href="/contact"
            onClick={(e) => go(e, '/contact')}
            className="inline-flex items-center justify-center gap-2 rounded-none bg-[#0D4423] hover:bg-[#082F18] text-white font-semibold text-sm px-6 py-3 transition-colors border-b-4 border-[#B58B2A] whitespace-nowrap shrink-0 min-h-[44px]"
          >
            <span>Contact Operations</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </a>
        </div>
      </section>
    </div>
  );
};
