import React from 'react';
import { COMPANY_INFO } from '../data/securityData';
import { PageHero } from '../components/PageHero';

interface LegalPageProps {
  mode: 'privacy' | 'terms';
}

export const LegalPage: React.FC<LegalPageProps> = ({ mode }) => {
  const isPrivacy = mode === 'privacy';

  return (
    <div className="bg-white">
      <PageHero>
        <div className="space-y-4">
          <p className="text-xs font-bold tracking-[0.2em] text-[#856314] uppercase">
            CORPORATE GOVERNANCE
          </p>
          <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#1B241E]">
            {isPrivacy ? 'Privacy & Operational Confidentiality' : 'Terms of Service & Site Protocol'}
          </h1>
          <p className="text-sm text-zinc-500">
            {COMPANY_INFO.name} · {COMPANY_INFO.locationLine}
          </p>
        </div>
      </PageHero>

      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-14 md:py-20 space-y-4">
        {isPrivacy ? (
          <div className="space-y-4 text-zinc-700 leading-relaxed text-base">
            <p>
              TLG Security Service maintains strict confidentiality over property site maps,
              gatehouse visitor logs, CCTV recordings, and transit manifests submitted by
              residential estates, corporate clients, and institutional partners.
            </p>
            <p>
              Contact details submitted through our assessment request form are used strictly
              for scheduling security audits and dispatch coordination.
            </p>
          </div>
        ) : (
          <div className="space-y-4 text-zinc-700 leading-relaxed text-base">
            <p>
              Service details and coverage are agreed with each client before deployment.
            </p>
            <p>
              All personnel, contractors, visitors, and delivery vehicles entering TLG-protected
              properties comply with established credential verification, access pass logging,
              and safety screening protocols.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};
