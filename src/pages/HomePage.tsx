import React, { useState, useEffect, useRef } from 'react';
import { MotionConfig, motion, useScroll, useTransform } from 'motion/react';
import {
  Users,
  ShieldCheck,
  Radar,
  ArrowRight,
  CircleDot,
} from 'lucide-react';
import {
  ABOUT_HIGHLIGHTS,
  SERVICES,
  PROCESS_STEPS,
  CLIENT_PARTNERS,
  WHY_CHOOSE_US,
  BRIEFING_ARTICLES,
  IMAGES,
  LOGO_URL,
  HERO_VIDEO_URL,
  HERO_OFFICER_VIDEO_URL,
} from '../data/securityData';
import { LicensingSeal } from '../components/SecurityBadges';
import { ResilientImage } from '../components/ResilientImage';
import { Button } from '@/components/ui/button';
import { fetchCmsPosts } from '../lib/cmsApi';
import type { CmsPost } from '../types/cms';

interface HomePageProps {
  onNavigate: (path: string) => void;
}

export const HomePage: React.FC<HomePageProps> = ({ onNavigate }) => {
  const [clientFilter, setClientFilter] = useState<'all' | 'commercial-public' | 'industrial-logistics'>('all');
  const [cmsPosts, setCmsPosts] = useState<CmsPost[]>([]);
  const [cmsPostsError, setCmsPostsError] = useState('');
  const heroScrollRef = useRef<HTMLElement | null>(null);
  const bgVideoRef = useRef<HTMLVideoElement | null>(null);
  const heroVideoRef = useRef<HTMLVideoElement | null>(null);

  useEffect(() => {
    let active = true;
    fetchCmsPosts('article')
      .then((posts) => {
        if (active) setCmsPosts(posts.slice(0, 3));
      })
      .catch((error: unknown) => {
        if (active) setCmsPostsError(error instanceof Error ? error.message : 'Latest updates could not be loaded.');
      });
    return () => {
      active = false;
    };
  }, []);

  const { scrollYProgress } = useScroll({
    target: heroScrollRef,
    offset: ['start 72px', 'end end'],
  });

  const whiteSlideY = useTransform(scrollYProgress, [0, 0.85], ['0%', '-105%']);
  const whiteOpacity = useTransform(scrollYProgress, [0.55, 0.92], [1, 0]);
  const greenSlideY = useTransform(scrollYProgress, [0, 0.85], ['0%', '105%']);
  const greenOpacity = useTransform(scrollYProgress, [0.55, 0.92], [1, 0]);
  const ambientOpacity = useTransform(scrollYProgress, [0, 0.45], [1, 0]);

  useEffect(() => {
    [bgVideoRef.current, heroVideoRef.current].forEach((vid) => {
      if (vid) {
        vid.play().catch(() => {
          // Autoplay fallback handled silently by browser policies
        });
      }
    });
  }, []);

  const visibleClients = CLIENT_PARTNERS.filter((client) =>
    clientFilter === 'all' ? true : client.category === clientFilter,
  );

  const go = (e: React.MouseEvent, path: string) => {
    e.preventDefault();
    onNavigate(path);
  };

  const renderProcessIcon = (iconName: 'shield' | 'radar', colorClass: string) => {
    if (iconName === 'shield') return <ShieldCheck className={`w-10 h-10 ${colorClass}`} aria-hidden="true" />;
    return <Radar className={`w-10 h-10 ${colorClass}`} aria-hidden="true" />;
  };

  const renderWhyIcon = (iconName: 'shield' | 'users' | 'radar') => {
    if (iconName === 'shield') return <ShieldCheck className="w-6 h-6" aria-hidden="true" />;
    if (iconName === 'users') return <Users className="w-6 h-6" aria-hidden="true" />;
    return <Radar className="w-6 h-6" aria-hidden="true" />;
  };

  return (
    <MotionConfig reducedMotion="user">
    <div>
      {/* 1. HERO SCROLL-SPLIT ARCHITECTURAL STAGE REVEALING LOOPING VIDEO BACKGROUND */}
      <section
        ref={heroScrollRef}
        aria-label="Featured security highlights"
        className="relative h-[165vh] bg-[#0B2A17]"
      >
        <div className="sticky top-16 md:top-[72px] min-h-[540px] sm:min-h-[580px] h-[calc(100vh-4rem)] md:h-[calc(100vh-4.5rem)] w-full overflow-hidden bg-[#0B2A17]">
          {/* Base Layer (z-0): Full-Bleed Looping Video Background Revealed on Scroll */}
          <video
            ref={bgVideoRef}
            autoPlay
            loop
            muted
            playsInline
            preload="auto"
            aria-hidden="true"
            className="absolute inset-0 w-full h-full object-cover object-[50%_25%] z-0 pointer-events-none select-none"
          >
            <source src={HERO_VIDEO_URL} type="video/mp4" />
          </video>

          {/* Contrast Scrim over Video Background so Hero Text Remains Crisp */}
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#082413]/85 via-[#082413]/35 to-[#082413]/35 z-[1] pointer-events-none"
          />

          {/* Ambient Sage-to-Sand Canvas (Dissolves smoothly on scroll to uncover video bg) */}
          <motion.div
            aria-hidden="true"
            style={{ opacity: ambientOpacity }}
            className="absolute inset-0 pointer-events-none select-none z-[2]"
          >
            <svg
              viewBox="0 0 1440 728"
              preserveAspectRatio="xMidYMid slice"
              className="w-full h-full"
            >
              <defs>
                <linearGradient id="tlgHeroAmbientBg" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#D6E0D8" />
                  <stop offset="32%" stopColor="#EAEFEB" />
                  <stop offset="68%" stopColor="#F1ECE4" />
                  <stop offset="100%" stopColor="#EEDBC5" />
                </linearGradient>
                <linearGradient id="tlgHeroBottomShadow" x1="0%" y1="38%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#34563F" stopOpacity="0" />
                  <stop offset="22%" stopColor="#4C6854" stopOpacity="0.44" />
                  <stop offset="64%" stopColor="#1D4228" stopOpacity="0.88" />
                  <stop offset="100%" stopColor="#082A14" stopOpacity="0.98" />
                </linearGradient>
              </defs>
              <rect width="1440" height="728" fill="url(#tlgHeroAmbientBg)" />
              <rect width="1440" height="728" fill="url(#tlgHeroBottomShadow)" />
            </svg>
          </motion.div>

          {/* Green Arch Figure (Slides DOWN on scroll) */}
          <motion.div
            aria-hidden="true"
            style={{ y: greenSlideY, opacity: greenOpacity }}
            className="absolute inset-0 pointer-events-none select-none z-[3]"
          >
            <motion.svg
              viewBox="0 0 1440 728"
              preserveAspectRatio="xMidYMid slice"
              initial={{ y: 42, opacity: 0.75 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
              className="w-full h-full"
            >
              <path
                d="M 182 728 L 182 535 C 182 230, 415 58, 720 58 C 1025 58, 1258 230, 1258 535 L 1258 728 Z"
                fill="#09451D"
              />
            </motion.svg>
          </motion.div>

          {/* White Inverted-U Figure + Animated Officer Inside (Slides UP on scroll) */}
          <motion.div
            aria-hidden="true"
            style={{ y: whiteSlideY, opacity: whiteOpacity }}
            className="absolute inset-0 pointer-events-none select-none z-[4]"
          >
            <motion.svg
              viewBox="0 0 1440 728"
              preserveAspectRatio="xMidYMid slice"
              initial={{ y: -38, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.85, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="w-full h-full"
            >
              <path
                d="M 318 0 L 318 195 A 402 400 0 0 0 1122 195 L 1122 0 Z"
                fill="#FAFBF8"
                fillOpacity="0.88"
              />
            </motion.svg>

            {/* Animated Security Officer (Transparent Background) Positioned Inside the White Figure */}
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 18 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
              className="absolute inset-x-0 top-3 sm:top-2 md:top-1 h-[46%] sm:h-[66%] md:h-[90%] flex justify-center"
            >
              <motion.div
                animate={{ y: [0, -5, 0] }}
                transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
                className="h-full flex justify-center"
              >
                <video
                  ref={heroVideoRef}
                  autoPlay
                  loop
                  muted
                  playsInline
                  preload="auto"
                  className="h-full w-auto max-w-none"
                >
                  <source src={HERO_OFFICER_VIDEO_URL} type="video/webm" />
                </video>
              </motion.div>
            </motion.div>
          </motion.div>

          {/* Mobile legibility backdrop over bottom text area */}
          <div
            aria-hidden="true"
            className="md:hidden absolute inset-x-0 bottom-0 h-[58%] bg-gradient-to-b from-transparent via-[#09451D]/85 via-30% to-[#09451D] z-[5] pointer-events-none"
          />

          {/* Pinned Hero Foreground Content (Remains Visible Over Video Background) */}
          <div className="relative z-10 max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12 pb-10 sm:pb-12 h-full flex flex-col justify-end">

            {/* Bottom Split: Left Heavy Headline + Subtitle | Right Dual Action Buttons */}
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-7 pt-2">
              <div className="max-w-md">
                <h1 className="font-display font-extrabold uppercase tracking-tight leading-[1.02] text-4xl sm:text-5xl lg:text-[54px] text-white drop-shadow-[0_2px_10px_rgba(9,38,18,0.45)]">
                  <motion.span
                    initial={{ opacity: 0, y: 18 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.55, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
                    className="block"
                  >
                    RELIABLE
                  </motion.span>
                  <motion.span
                    initial={{ opacity: 0, y: 18 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.55, delay: 0.27, ease: [0.22, 1, 0.36, 1] }}
                    className="block"
                  >
                    SECURITY <span className="text-[#C79A32]">&amp;</span>
                  </motion.span>
                  <motion.span
                    initial={{ opacity: 0, y: 18 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.55, delay: 0.36, ease: [0.22, 1, 0.36, 1] }}
                    className="block text-[#C79A32]"
                  >
                    PATROLS
                  </motion.span>
                </h1>
                <motion.p
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.55, delay: 0.44, ease: [0.22, 1, 0.36, 1] }}
                  className="mt-4 text-sm sm:text-[15px] text-white/95 leading-relaxed max-w-[390px] drop-shadow-[0_1px_4px_rgba(9,38,18,0.45)]"
                >
                  Reliable guarding, mobile patrols, and 24/7 surveillance for your site.
                </motion.p>
              </div>

              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
                className="flex flex-wrap items-center gap-3.5 shrink-0 md:pb-1"
              >
                <motion.a
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  href="/services"
                  onClick={(e) => go(e, '/services')}
                  className="inline-flex items-center justify-center gap-2 rounded-md bg-[#B88D2A] hover:bg-[#C99B33] text-[#112418] font-bold uppercase text-xs tracking-wider px-6 py-3.5 shadow-lg transition-colors min-h-[44px] whitespace-nowrap shrink-0"
                >
                  <span>OUR SERVICES</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </motion.a>
                <motion.a
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  href="/contact"
                  onClick={(e) => go(e, '/contact')}
                  className="inline-flex items-center justify-center rounded-md border border-[#B88D2A] bg-[#103820]/70 hover:bg-[#0A4A21] text-[#DFB85A] font-bold uppercase text-xs tracking-wider px-6 py-3.5 transition-colors min-h-[44px] whitespace-nowrap shrink-0"
                >
                  CONTACT US
                </motion.a>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* 3-Card Trust Strip Below Hero */}
      <section aria-label="Operational assurances" className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 md:pt-14">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {/* Card 1: White + Forest Green Border */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.52, ease: [0.22, 1, 0.36, 1] }}
            className="bg-white border-2 border-[#0D4423] rounded-none p-6 shadow-md flex items-center gap-4"
          >
            <LicensingSeal className="w-16 h-16 shrink-0" />
            <div>
              <p className="font-display font-bold text-lg text-[#1B241E] leading-tight">
                LICENSED
              </p>
              <p className="text-xs font-bold text-[#856314] tracking-wide uppercase mt-1">
                Ministry Licensed
              </p>
            </div>
          </motion.div>

          {/* Card 2: Solid Forest Green */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.62, ease: [0.22, 1, 0.36, 1] }}
            className="bg-[#0D4423] rounded-none p-6 shadow-md flex items-center gap-4 text-white border-b-4 border-[#B58B2A]"
          >
            <div className="w-14 h-14 rounded-none border-2 border-[#B58B2A] flex items-center justify-center shrink-0">
              <ShieldCheck className="w-6 h-6 text-[#E2BC58]" aria-hidden="true" />
            </div>
            <div>
              <p className="font-display font-bold text-xl leading-snug">
                Fast Deployment
              </p>
              <p className="text-xs text-white/90 mt-0.5">
                Teams ready within 48 hours
              </p>
            </div>
          </motion.div>

          {/* Card 3: Solid Metallic Gold with Dark Forest Ink */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.72, ease: [0.22, 1, 0.36, 1] }}
            className="bg-[#B58B2A] rounded-none p-6 shadow-md flex items-center gap-4 text-[#0E2416] border-b-4 border-[#0D4423]"
          >
            <div className="w-14 h-14 rounded-none border-2 border-[#0E2416] flex items-center justify-center shrink-0">
              <Users className="w-6 h-6 text-[#0E2416]" aria-hidden="true" />
            </div>
            <div>
              <p className="font-display font-bold text-xl leading-snug">
                Vetted Security Officers
              </p>
              <p className="text-xs font-medium text-[#0E2416]/90 mt-0.5">
                Vetted and trained teams
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 2. ABOUT US ("Field-Proven Protection") */}
      <section aria-labelledby="about-heading" className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <div className="lg:col-span-6 relative">
            <div className="relative rounded-none overflow-hidden shadow-md aspect-[4/3] bg-zinc-100 border border-zinc-200">
              <ResilientImage
                src={IMAGES.aboutTeam}
                alt="Black women collaborating around a table in an office meeting"
                className="w-full h-full object-cover"
                fallbackTitle="TLG Field Command"
              />
              <div className="absolute bottom-3 right-3 bg-white p-1.5 shadow-sm border border-[#0D4423]">
                <img
                  src={LOGO_URL}
                  alt="TLG SS Emblem"
                  className="h-8 w-auto object-contain"
                />
              </div>
            </div>
          </div>

          <div className="lg:col-span-6">
            <p className="text-xs font-bold tracking-[0.2em] text-[#856314] uppercase">
              ABOUT TLG SECURITY
            </p>
            <h2
              id="about-heading"
              className="font-display text-3xl sm:text-4xl font-bold text-[#1B241E] mt-2 mb-4 text-balance"
            >
              Protecting People, Property &amp; Businesses
            </h2>
            <p className="text-zinc-600 leading-relaxed text-base">
              TLG protects businesses, communities, and industrial sites across Ghana with
              trained officers and 24/7 command support.
            </p>

            <ul className="mt-6 divide-y divide-zinc-200 border-t border-b border-zinc-200">
              {ABOUT_HIGHLIGHTS.map((item) => (
                <li key={item} className="py-3.5 flex items-center gap-3 text-sm sm:text-base text-zinc-700">
                  <CircleDot className="w-4 h-4 text-[#0D4423] shrink-0" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="mt-6">
              <a
                href="/about"
                onClick={(e) => go(e, '/about')}
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#0D4423] hover:text-[#856314] transition-colors"
              >
                <span>Read Our Operational Charter</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 3. OUR SERVICES (4 Square Cards) */}
      <section aria-labelledby="services-heading" className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pb-16 md:pb-24">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <p className="text-xs font-bold tracking-[0.2em] text-[#856314] uppercase">
            OUR SERVICES
          </p>
          <h2
            id="services-heading"
            className="font-display text-3xl sm:text-4xl font-bold text-[#1B241E] mt-2 text-balance"
          >
            Comprehensive Security Solutions
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 items-end">
          {SERVICES.map((service) => (
            <article
              key={service.slug}
              className="group relative rounded-none overflow-hidden shadow-md bg-white border border-zinc-200 flex flex-col"
            >
              <div
                className={`w-full overflow-hidden bg-zinc-100 ${
                  service.featured ? 'h-64 lg:h-80' : 'h-64 lg:h-68'
                }`}
              >
                <ResilientImage
                  src={service.image}
                  alt={service.imageAlt}
                  className="w-full h-full object-cover object-center transition-transform duration-300 group-hover:scale-105"
                  fallbackTitle={service.title}
                />
              </div>

              <div className="-mt-10 mx-3 mb-3 bg-white rounded-none p-5 min-h-[146px] flex flex-col justify-center text-center shadow-sm relative z-10 border border-zinc-200 border-t-4 border-t-[#0D4423]">
                <h3 className="font-display font-bold text-lg text-[#1B241E]">
                  {service.title}
                </h3>
                <p className="text-xs text-zinc-500 mt-1">{service.coverage}</p>
                <a
                  href={`/services/${service.slug}`}
                  onClick={(e) => go(e, `/services/${service.slug}`)}
                  className="inline-flex items-center justify-center gap-1.5 mt-3 text-sm font-semibold text-[#0D4423] hover:text-[#856314] min-h-[36px]"
                >
                  <span>Read More</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* 4. OUR PROCESS ("Simple Steps To Site Deployment" - Square Cards & Square Number Badges) */}
      <section aria-labelledby="process-heading" className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pb-16 md:pb-24">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <p className="text-xs font-bold tracking-[0.2em] text-[#856314] uppercase">
            DEPLOYMENT PROCESS
          </p>
          <h2
            id="process-heading"
            className="font-display text-3xl sm:text-4xl font-bold text-[#1B241E] mt-2 text-balance"
          >
            Three Steps To Complete Protection
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-4">
          {PROCESS_STEPS.map((step) => (
            <div
              key={step.number}
              className={`relative rounded-none px-6 pt-12 pb-9 text-center shadow-md ${step.bgClass} ${step.textClass}`}
            >
              <div className="absolute -top-7 left-7 w-16 h-16 rounded-none bg-white text-[#1B241E] border-2 border-[#0D4423] font-display font-extrabold text-2xl flex items-center justify-center shadow-md tabular-nums">
                {step.number}
              </div>
              <div className="flex justify-center mb-4">
                {renderProcessIcon(step.iconName, step.textClass)}
              </div>
              <h3 className="font-display font-bold text-xl mb-2">{step.title}</h3>
              <p className={`text-sm leading-relaxed ${step.subTextClass}`}>{step.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 5. CLIENTS & MINING PARTNERS (All Square) */}
      <section
        id="clients"
        aria-labelledby="clients-heading"
        className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pb-16 md:pb-24"
      >
        <div className="text-center max-w-2xl mx-auto mb-8">
          <p className="text-xs font-bold tracking-[0.2em] text-[#856314] uppercase">
            CLIENTS &amp; PARTNERS
          </p>
          <h2
            id="clients-heading"
            className="font-display text-3xl sm:text-4xl font-bold text-[#1B241E] mt-2 text-balance"
          >
            Companies Protected By TLG Security
          </h2>
        </div>

        {/* Interactive Square Sector Filter Tabs */}
        <div className="flex justify-center mb-8">
          <div
            className="inline-flex flex-wrap justify-center items-center gap-1 p-1 bg-zinc-100 rounded-none border border-zinc-200"
            role="group"
            aria-label="Filter clients by sector"
          >
            {[
              { id: 'all', label: 'All Clients' },
              { id: 'commercial-public', label: 'Commercial & Residential' },
              { id: 'industrial-logistics', label: 'Industrial & Logistics' },
            ].map((tab) => (
              <Button
                key={tab.id}
                type="button"
                variant="ghost"
                className={`h-10 px-3 sm:px-4 py-2 text-xs sm:text-sm font-semibold rounded-none transition-colors whitespace-nowrap shrink-0 min-h-[40px] cursor-pointer ${
                  clientFilter === tab.id
                    ? 'bg-[#0D4423] text-white'
                    : 'text-zinc-700 hover:text-[#0D4423]'
                }`}
                onClick={() =>
                  setClientFilter(tab.id as 'all' | 'commercial-public' | 'industrial-logistics')
                }
              >
                {tab.label}
              </Button>
            ))}
          </div>
        </div>

        {/* Square Client Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {visibleClients.map((client) => (
            <article
              key={client.id}
              className="bg-white rounded-none border border-zinc-200 hover:border-[#0D4423] transition-colors p-6 flex flex-col justify-between shadow-sm"
            >
              <div>
                <div className="flex items-start gap-4 mb-4">
                  <div
                    aria-hidden="true"
                    className="w-12 h-12 rounded-none bg-[#0D4423] text-[#E2BC58] border-b-2 border-[#B58B2A] font-display font-bold text-sm tracking-wider flex items-center justify-center shrink-0"
                  >
                    {client.monogram}
                  </div>
                  <div className="min-w-0">
                    <h3 className="font-display font-bold text-lg text-[#1B241E] leading-snug">
                      {client.name}
                    </h3>
                    <p className="text-xs text-zinc-600 mt-1">
                      <span>{client.sector}</span>
                      <span aria-hidden="true" className="mx-1.5">
                        ·
                      </span>
                      <span className="text-[#856314] font-semibold">{client.corridor}</span>
                    </p>
                  </div>
                </div>

                <p className="text-sm text-zinc-600 leading-relaxed mb-5">
                  {client.scopeSummary}
                </p>
              </div>

              <div className="pt-4 border-t border-zinc-200 flex items-center justify-between gap-3 text-xs">
                <span className="text-zinc-600 font-medium tabular-nums">
                  Active Since {client.sinceYear}
                </span>
                <a
                  href={`/services/${client.serviceSlug}`}
                  onClick={(e) => go(e, `/services/${client.serviceSlug}`)}
                  className="inline-flex items-center gap-1.5 font-semibold text-[#0D4423] hover:text-[#856314] transition-colors min-h-[36px] whitespace-nowrap shrink-0"
                >
                  <span>Deployment Scope</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 border-t border-zinc-200 pt-5">
          <p className="text-xs sm:text-sm text-zinc-600 leading-relaxed">
            Protecting residential estates, corporate offices, retail plazas, healthcare campuses, transit convoys, and industrial sites across Ghana.
          </p>
          <a
            href="/contact"
            onClick={(e) => go(e, '/contact')}
            className="inline-flex items-center justify-center rounded-none bg-[#0D4423] hover:bg-[#082F18] text-white font-semibold text-xs sm:text-sm px-5 py-2.5 border-b-2 border-[#B58B2A] transition-colors whitespace-nowrap shrink-0 min-h-[40px]"
          >
            Request Client References
          </a>
        </div>
      </section>

      {/* 6. WHY CHOOSE TLG SECURITY (Square 2x2 Grid) */}
      <section aria-labelledby="why-heading" className="bg-[#F6F8F6] border-y border-zinc-200 py-16 md:py-24">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-5">
            <p className="text-xs font-bold tracking-[0.2em] text-[#856314] uppercase">
              WHY CHOOSE TLG SS
            </p>
            <h2
              id="why-heading"
              className="font-display text-3xl sm:text-4xl font-bold text-[#1B241E] mt-2 mb-4 leading-tight text-balance"
            >
              Protecting With Vigilance &amp; Professionalism
            </h2>
            <p className="text-zinc-600 text-base leading-relaxed mb-7">
              Whether securing a residential estate, corporate headquarters, retail plaza,
              freight convoy, or industrial plant, TLG Security Service delivers disciplined
              officers, smart surveillance, and rapid response on every shift.
            </p>
            <a
              href="/contact"
              onClick={(e) => go(e, '/contact')}
              className="inline-flex items-center justify-center gap-2 rounded-none bg-[#0D4423] hover:bg-[#082F18] text-white font-semibold text-sm px-7 py-3.5 transition-colors border-b-4 border-[#B58B2A] shadow-sm min-h-[44px]"
            >
              <span>Request Site Audit</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
            {WHY_CHOOSE_US.map((card) => (
              <div
                key={card.title}
                className="bg-white rounded-none p-7 shadow-sm border border-zinc-200 text-center"
              >
                <div className="w-14 h-14 rounded-none bg-[#0D4423] text-[#E2BC58] border-b-4 border-[#B58B2A] mx-auto mb-5 flex items-center justify-center">
                  {renderWhyIcon(card.iconName)}
                </div>
                <h3 className="font-display font-bold text-lg text-[#1B241E] mb-2">
                  {card.title}
                </h3>
                <p className="text-sm text-zinc-600 leading-relaxed">{card.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. OPERATIONS BRIEFINGS & NOTICES (All Square) */}
      <section aria-labelledby="news-heading" className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <p className="text-xs font-bold tracking-[0.2em] text-[#856314] uppercase">
            OPERATIONS BRIEFINGS &amp; ADVISORIES
          </p>
          <h2
            id="news-heading"
            className="font-display text-3xl sm:text-4xl font-bold text-[#1B241E] mt-2 text-balance"
          >
            Latest Security Updates
          </h2>
        </div>

        {cmsPostsError && <p role="status" className="mb-6 border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-900">New updates could not be loaded: {cmsPostsError}</p>}

        <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
          {cmsPosts.length > 0 ? cmsPosts.map((post) => (
            <article key={post.id} className="group flex flex-col">
              <a
                href={`/news/${encodeURIComponent(post.slug)}`}
                onClick={(event) => go(event, `/news/${encodeURIComponent(post.slug)}`)}
                className="mb-4 block aspect-[16/10] overflow-hidden border border-zinc-200 bg-zinc-100"
              >
                {post.mediaUrl && post.mediaType === 'image' ? (
                  <img src={post.mediaUrl} alt={post.title} loading="lazy" decoding="async" className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105" />
                ) : post.mediaUrl && post.mediaType === 'video' ? (
                  <video src={post.mediaUrl} preload="metadata" className="h-full w-full bg-black object-cover" />
                ) : (
                  <div className="flex h-full items-center justify-center p-4 text-sm text-zinc-500">TLG Security update</div>
                )}
              </a>
              <h3 className="font-display font-bold text-lg text-[#1B241E] leading-snug group-hover:text-[#0D4423] transition-colors">
                <a href={`/news/${encodeURIComponent(post.slug)}`} onClick={(event) => go(event, `/news/${encodeURIComponent(post.slug)}`)}>
                  {post.title}
                </a>
              </h3>
              <p className="text-sm text-[#856314] font-semibold mt-2">
                {post.publishedAt ? new Date(post.publishedAt).toLocaleDateString() : 'TLG update'}
              </p>
              <p className="text-sm text-zinc-600 mt-2 leading-relaxed line-clamp-2">{post.summary}</p>
              {post.youtubeUrl && <a href={post.youtubeUrl} target="_blank" rel="noreferrer" className="mt-3 text-sm font-semibold text-[#0D4423] hover:underline">Watch on YouTube</a>}
            </article>
          )) : BRIEFING_ARTICLES.map((article) => (
            <article key={article.slug} className="group flex flex-col">
              <a
                href={`/news/${article.slug}`}
                onClick={(e) => go(e, `/news/${article.slug}`)}
                className="block rounded-none overflow-hidden aspect-[16/10] bg-zinc-100 mb-4 border border-zinc-200"
              >
                <ResilientImage
                  src={article.image}
                  alt={article.imageAlt}
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                  fallbackTitle={article.title}
                />
              </a>
              <h3 className="font-display font-bold text-lg text-[#1B241E] leading-snug group-hover:text-[#0D4423] transition-colors">
                <a href={`/news/${article.slug}`} onClick={(e) => go(e, `/news/${article.slug}`)}>
                  {article.title}
                </a>
              </h3>
              <p className="text-sm text-[#856314] font-semibold mt-2">{article.date}</p>
              <p className="text-sm text-zinc-600 mt-2 leading-relaxed line-clamp-2">
                {article.excerpt}
              </p>
            </article>
          ))}
        </div>
      </section>
    </div>
    </MotionConfig>
  );
};
