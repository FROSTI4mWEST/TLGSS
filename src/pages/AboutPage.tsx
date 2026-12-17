import React from 'react';
import {
  ArrowRight,
  BadgeCheck,
  Building2,
  CircleDot,
  ClipboardCheck,
  Clock,
  Eye,
  HeartHandshake,
  MapPin,
  Radio,
  ShieldCheck,
  Target,
  UsersRound,
} from 'lucide-react';
import { ABOUT_HIGHLIGHTS, COMPANY_INFO, IMAGES, LOGO_URL } from '../data/securityData';
import { ResilientImage } from '../components/ResilientImage';
import { PageHero } from '../components/PageHero';

const SECURITY_GOALS = [
  {
    icon: ShieldCheck,
    title: 'Protect people and property',
    description: 'Help clients reduce exposure to security risks across their sites, assets, and daily operations.',
  },
  {
    icon: ClipboardCheck,
    title: 'Make plans practical',
    description: 'Turn site reviews into clear post instructions, access procedures, patrol priorities, and escalation contacts.',
  },
  {
    icon: UsersRound,
    title: 'Support dependable teams',
    description: 'Give officers clear responsibilities and structured handovers, with supervision and dispatch support.',
  },
  {
    icon: Radio,
    title: 'Strengthen response and communication',
    description: 'Keep incident reporting and contact procedures clear so the right people can act on relevant information.',
  },
  {
    icon: Eye,
    title: 'Use technology responsibly',
    description: 'Coordinate CCTV, alarms, and tracking where they suit the site and are included in the agreed service plan.',
  },
  {
    icon: HeartHandshake,
    title: 'Build lasting trust',
    description: 'Work respectfully with clients, staff, visitors, and communities through consistent and accountable service.',
  },
];

const CORE_VALUES = [
  { title: 'Integrity', description: 'Act honestly, follow agreed procedures, and handle information responsibly.' },
  { title: 'Professionalism', description: 'Treat people with respect and carry out duties with care and discipline.' },
  { title: 'Vigilance', description: 'Stay attentive to changing conditions and report concerns promptly.' },
  { title: 'Accountability', description: 'Maintain clear records, handovers, and communication with client contacts.' },
];

interface AboutPageProps {
  onNavigate: (path: string) => void;
}

export const AboutPage: React.FC<AboutPageProps> = ({ onNavigate }) => {
  const go = (e: React.MouseEvent, path: string) => {
    e.preventDefault();
    onNavigate(path);
  };

  return (
    <div className="bg-white">
      <PageHero>
        <div className="text-center">
          <p className="text-xs font-bold tracking-[0.2em] text-[#856314] uppercase">
            WHO WE ARE
          </p>
          <h1 className="font-display text-3xl sm:text-5xl font-bold text-[#1B241E] mt-2 text-balance">
            A security partner for people, property, and operations
          </h1>
          <p className="text-zinc-600 max-w-2xl mx-auto mt-4 text-base leading-relaxed">
            TLG Security Service provides security support shaped around the people, places, and work our clients need to protect.
          </p>
        </div>
      </PageHero>

      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14 md:py-20 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        <div className="lg:col-span-6 relative">
          <div className="rounded-none overflow-hidden shadow-md aspect-[4/3] bg-zinc-100 border border-zinc-200 relative">
            <ResilientImage
              src={IMAGES.aboutTeam}
              alt="Black women collaborating around a table in an office meeting"
              className="w-full h-full object-cover"
              fallbackTitle="TLG Tactical Field Command"
            />
            <div className="absolute bottom-3 right-3 bg-white p-1.5 shadow-sm border border-[#0D4423]">
              <img src={LOGO_URL} alt="TLG SS Emblem" className="h-8 w-auto object-contain" />
            </div>
          </div>
        </div>

        <div className="lg:col-span-6">
          <p className="text-xs font-bold tracking-[0.18em] text-[#856314] uppercase mb-2">ABOUT TLG</p>
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#1B241E] mb-4">
            Ghanaian security services, planned around your site
          </h2>
          <p className="text-zinc-600 leading-relaxed mb-4">
            TLG Security Service is a Ghanaian security provider based in Kumasi, with operations serving clients nationwide. We support businesses, residential communities, institutions, and industrial sites with manned guarding, mobile patrols, cash and valuable-cargo escorts, access control, and CCTV or alarm response.
          </p>
          <p className="text-zinc-600 leading-relaxed mb-6">
            We begin by understanding how a site works and where security matters most. Together with each client, we agree the scope of coverage, officer responsibilities, reporting contacts, and escalation procedures. That plan guides day-to-day service, with dispatch and technology support included where appropriate.
          </p>

          <ul className="divide-y divide-zinc-200 border-t border-b border-zinc-200 mb-7">
            {ABOUT_HIGHLIGHTS.map((item) => (
              <li key={item} className="py-3 flex items-center gap-3 text-sm sm:text-base text-zinc-700">
                <CircleDot className="w-4 h-4 text-[#0D4423] shrink-0" aria-hidden="true" />
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <div className="flex flex-wrap gap-4">
            <a
              href="/contact"
              onClick={(e) => go(e, '/contact')}
              className="inline-flex items-center gap-2 rounded-none bg-[#0D4423] hover:bg-[#082F18] text-white font-semibold text-sm px-6 py-3 transition-colors border-b-4 border-[#B58B2A] min-h-[44px]"
            >
              <span>Request Site Risk Audit</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </a>
            <a
              href="/services"
              onClick={(e) => go(e, '/services')}
              className="inline-flex items-center gap-2 rounded-none border-2 border-[#0D4423] hover:bg-[#0D4423] text-[#0D4423] hover:text-white font-semibold text-sm px-6 py-3 transition-colors min-h-[44px]"
            >
              <span>View Security Services</span>
            </a>
          </div>
        </div>
      </section>

      <section className="bg-[#F6F8F6] border-y border-zinc-200 py-14 md:py-18">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 grid gap-6 md:grid-cols-2">
          <article className="bg-white border-t-4 border-[#0D4423] p-7 sm:p-9">
            <Target className="w-8 h-8 text-[#0D4423] mb-5" aria-hidden="true" />
            <p className="text-xs font-bold tracking-[0.18em] text-[#856314] uppercase">Our mission</p>
            <h2 className="font-display text-2xl font-bold text-[#1B241E] mt-2">Make reliable security part of everyday operations</h2>
            <p className="text-zinc-600 leading-relaxed mt-4">
              We work to help protect people, property, and business continuity through professional officers, practical security plans, clear communication, and responsive support.
            </p>
          </article>
          <article className="bg-white border-t-4 border-[#B58B2A] p-7 sm:p-9">
            <Eye className="w-8 h-8 text-[#856314] mb-5" aria-hidden="true" />
            <p className="text-xs font-bold tracking-[0.18em] text-[#856314] uppercase">Our vision</p>
            <h2 className="font-display text-2xl font-bold text-[#1B241E] mt-2">Safer workplaces and communities across Ghana</h2>
            <p className="text-zinc-600 leading-relaxed mt-4">
              We aim to be a trusted security partner known for dependable service, accountable teams, and solutions that keep pace with the needs of the people and organizations we serve.
            </p>
          </article>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14 md:py-20">
        <div className="max-w-3xl mb-9">
          <p className="text-xs font-bold tracking-[0.18em] text-[#856314] uppercase">Our goals</p>
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#1B241E] mt-2">What we work toward</h2>
          <p className="text-zinc-600 leading-relaxed mt-3">
            These priorities guide how we plan coverage, support our teams, and work with every client.
          </p>
        </div>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {SECURITY_GOALS.map(({ icon: Icon, title, description }) => (
            <article key={title} className="border border-zinc-200 bg-white p-6">
              <Icon className="w-7 h-7 text-[#0D4423]" aria-hidden="true" />
              <h3 className="font-display font-bold text-lg text-[#1B241E] mt-4">{title}</h3>
              <p className="text-sm text-zinc-600 leading-relaxed mt-2">{description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="bg-[#0D4423] text-white py-14 md:py-18">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 grid gap-10 md:grid-cols-[0.8fr_1.2fr] md:items-center">
          <div>
            <BadgeCheck className="w-9 h-9 text-[#E2BC58] mb-5" aria-hidden="true" />
            <p className="text-xs font-bold tracking-[0.18em] text-[#E2BC58] uppercase">Our values</p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold mt-2">How we serve matters</h2>
            <p className="text-white/80 leading-relaxed mt-4">
              We want every interaction—from a site briefing to a shift handover—to reflect the standards clients expect from a security partner.
            </p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {CORE_VALUES.map((value) => (
              <article key={value.title} className="border border-white/20 p-5">
                <h3 className="font-display font-bold text-lg text-[#E2BC58]">{value.title}</h3>
                <p className="text-sm leading-relaxed text-white/85 mt-2">{value.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14 md:py-20">
        <div className="max-w-3xl mb-8">
          <p className="text-xs font-bold tracking-[0.18em] text-[#856314] uppercase">Our approach</p>
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#1B241E] mt-2">A clear plan from review to response</h2>
        </div>
        <div className="grid gap-5 md:grid-cols-3">
          <article className="border border-zinc-200 p-6">
            <Building2 className="w-7 h-7 text-[#0D4423]" aria-hidden="true" />
            <h3 className="font-display font-bold text-lg text-[#1B241E] mt-4">Understand the site</h3>
            <p className="text-sm text-zinc-600 leading-relaxed mt-2">Review the property, working hours, access points, operating needs, and concerns raised by your team.</p>
          </article>
          <article className="border border-zinc-200 p-6">
            <ClipboardCheck className="w-7 h-7 text-[#0D4423]" aria-hidden="true" />
            <h3 className="font-display font-bold text-lg text-[#1B241E] mt-4">Agree responsibilities</h3>
            <p className="text-sm text-zinc-600 leading-relaxed mt-2">Set coverage, post duties, patrol priorities, reporting channels, and escalation contacts before deployment.</p>
          </article>
          <article className="border border-zinc-200 p-6">
            <Radio className="w-7 h-7 text-[#0D4423]" aria-hidden="true" />
            <h3 className="font-display font-bold text-lg text-[#1B241E] mt-4">Communicate and review</h3>
            <p className="text-sm text-zinc-600 leading-relaxed mt-2">Use shift handovers and agreed check-ins to report activity, raise issues, and adjust the plan as needs change.</p>
          </article>
        </div>
      </section>

      <section className="bg-[#F6F8F6] border-t border-zinc-200 py-12">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white rounded-none p-6 border border-zinc-200 flex items-start gap-4">
            <MapPin className="w-6 h-6 text-[#0D4423] shrink-0 mt-0.5" aria-hidden="true" />
            <div>
              <h3 className="font-display font-bold text-lg text-[#1B241E]">Kumasi headquarters, nationwide operations</h3>
              <p className="text-sm text-zinc-600 mt-1">{COMPANY_INFO.locationLine}</p>
              <p className="text-xs text-zinc-500 mt-1">{COMPANY_INFO.postal}</p>
            </div>
          </div>

          <div className="bg-white rounded-none p-6 border border-zinc-200 flex items-start gap-4">
            <Clock className="w-6 h-6 text-[#856314] shrink-0 mt-0.5" aria-hidden="true" />
            <div>
              <h3 className="font-display font-bold text-lg text-[#1B241E]">Dispatch &amp; Office Hours</h3>
              <p className="text-sm text-zinc-600 mt-1">{COMPANY_INFO.hours}</p>
              <p className="text-xs text-zinc-500 mt-1">Emergency Dispatch Line: {COMPANY_INFO.dispatch}</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
