import React from 'react';
import { ArrowRight, CheckCircle2, Cctv, Clock, DoorOpen, ShieldCheck, Truck } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { SERVICES } from '../data/securityData';
import type { ServiceSlug } from '../utils/routing';
import { ResilientImage } from '../components/ResilientImage';
import { PageHero } from '../components/PageHero';

const SERVICE_ICONS: Record<ServiceSlug, LucideIcon> = {
  'mine-perimeter': ShieldCheck,
  'bullion-escort': Truck,
  'command-surveillance': Cctv,
  'access-control': DoorOpen,
};

interface ServicesPageProps {
  selectedSlug?: ServiceSlug;
  onNavigate: (path: string) => void;
}

export const ServicesPage: React.FC<ServicesPageProps> = ({ selectedSlug, onNavigate }) => {
  const go = (e: React.MouseEvent, path: string) => {
    e.preventDefault();
    onNavigate(path);
  };

  if (selectedSlug) {
    const service = SERVICES.find((s) => s.slug === selectedSlug);
    if (!service) return null;
    const ServiceIcon = SERVICE_ICONS[service.slug];
    return (
      <div className="bg-white">
        <PageHero className="py-12 md:py-16">
          <div>
            <div className="flex flex-wrap items-center gap-2 text-xs text-zinc-500 mb-3">
              <a href="/services" onClick={(e) => go(e, '/services')} className="hover:text-[#0D4423]">
                Services
              </a>
              <span aria-hidden="true">/</span>
              <span className="text-[#1B241E] font-semibold">{service.title}</span>
            </div>
            <div className="flex items-center gap-4">
              <span className="inline-flex h-12 w-12 sm:h-14 sm:w-14 shrink-0 items-center justify-center border border-[#0D4423]/20 bg-white text-[#0D4423] shadow-sm">
                <ServiceIcon className="h-6 w-6 sm:h-7 sm:w-7" aria-hidden="true" />
              </span>
              <h1 className="font-display text-3xl sm:text-5xl font-bold text-[#1B241E] text-balance">
                {service.title}
              </h1>
            </div>
            <div className="flex flex-wrap items-center gap-3 text-sm text-zinc-600 mt-3">
              <span>{service.coverage}</span>
              <span aria-hidden="true">·</span>
              <span>{service.deploymentTime}</span>
              <span aria-hidden="true">·</span>
              <span>{service.unitStandard}</span>
            </div>
          </div>
        </PageHero>

        <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16 grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-7 space-y-8">
            <div className="rounded-none overflow-hidden aspect-[16/10] bg-zinc-100 border border-zinc-200 shadow-sm">
              <ResilientImage
                src={service.image}
                alt={service.imageAlt}
                className="w-full h-full object-cover"
                fallbackTitle={service.title}
              />
            </div>

            <div>
              <h2 className="font-display text-2xl font-bold text-[#1B241E] mb-3">
                Overview
              </h2>
              <p className="text-zinc-600 text-lg leading-8">{service.summary}</p>
            </div>

            <div>
              <h2 className="font-display text-2xl font-bold text-[#1B241E] mb-4">
                Service in Practice
              </h2>
              <div className="grid gap-4">
                {service.serviceDetails.map((detail) => (
                  <article key={detail.title} className="border-l-4 border-[#B58B2A] bg-[#F6F8F6] p-5 sm:p-6">
                    <h3 className="font-semibold text-lg text-[#1B241E]">{detail.title}</h3>
                    <p className="text-zinc-600 text-lg leading-8 mt-2">{detail.description}</p>
                  </article>
                ))}
              </div>
            </div>

            <div>
              <h2 className="font-display text-2xl font-bold text-[#1B241E] mb-4">
                Key Capabilities
              </h2>
              <ul className="space-y-3">
                {service.capabilities.map((cap) => (
                  <li key={cap} className="flex items-start gap-3 text-zinc-700 text-lg leading-8">
                    <CheckCircle2 className="w-5 h-5 text-[#0D4423] shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{cap}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="font-display text-2xl font-bold text-[#1B241E] mb-4">
                Shift Routine
              </h2>
              <ul className="divide-y divide-zinc-200 border border-zinc-200 rounded-none overflow-hidden bg-white">
                {service.shiftProtocol.map((slot) => (
                  <li key={slot} className="px-5 py-4 text-lg leading-8 text-zinc-700 flex items-start gap-3">
                    <Clock className="w-4 h-4 text-[#856314] shrink-0" aria-hidden="true" />
                    <span>{slot}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <aside className="lg:col-span-5">
            <div className="sticky top-24 bg-[#F6F8F6] border border-zinc-200 border-t-4 border-t-[#0D4423] rounded-none p-6 sm:p-8 space-y-6">
              <a
                href={`/contact?service=${service.slug}`}
                onClick={(e) => go(e, `/contact?service=${service.slug}`)}
                className="w-full inline-flex items-center justify-center gap-2 rounded-none bg-[#0D4423] hover:bg-[#082F18] text-white font-semibold text-sm px-6 py-3.5 transition-colors border-b-4 border-[#B58B2A] min-h-[44px]"
              >
                <span>Discuss This Service</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>

              <div className="pt-2">
                <p className="text-xs font-semibold text-zinc-500 uppercase tracking-wider mb-3">
                  Other Services
                </p>
                <div className="flex flex-wrap gap-2">
                  {SERVICES.filter((s) => s.slug !== service.slug).map((other) => (
                    <a
                      key={other.slug}
                      href={`/services/${other.slug}`}
                      onClick={(e) => go(e, `/services/${other.slug}`)}
                      className="text-xs font-medium px-3 py-1.5 rounded-none border border-zinc-300 bg-white text-zinc-700 hover:border-[#0D4423] hover:text-[#0D4423] transition-colors"
                    >
                      {other.title}
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </aside>
        </section>
      </div>
    );
  }

  return (
    <div className="bg-white">
      <PageHero>
        <div className="text-center">
          <p className="text-xs font-bold tracking-[0.2em] text-[#856314] uppercase">
            TLG SECURITY SERVICES
          </p>
          <h1 className="font-display text-3xl sm:text-5xl font-bold text-[#1B241E] mt-2 text-balance">
            Security for Sites &amp; People
          </h1>
          <p className="text-zinc-600 max-w-2xl mx-auto mt-4 text-base leading-relaxed">
            Practical security coverage for homes, businesses, institutions, and industrial sites. Each service is planned around your location, operating hours, access rules, and the level of support you need.
          </p>
        </div>
      </PageHero>

      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14 md:py-20 grid grid-cols-1 md:grid-cols-2 gap-8">
        {SERVICES.map((service) => {
          const ServiceIcon = SERVICE_ICONS[service.slug];
          return (
            <article
              key={service.slug}
              className="rounded-none border border-zinc-200 overflow-hidden bg-white shadow-xs flex flex-col"
            >
              <div className="relative aspect-[16/10] bg-zinc-100 overflow-hidden">
                <ResilientImage
                  src={service.image}
                  alt={service.imageAlt}
                  className="w-full h-full object-cover"
                  fallbackTitle={service.title}
                />
                <span className="absolute right-4 top-4 inline-flex h-12 w-12 items-center justify-center border border-zinc-200 bg-white/95 text-[#0D4423] shadow-sm">
                  <ServiceIcon className="h-6 w-6" aria-hidden="true" />
                </span>
              </div>
              <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex flex-wrap items-center gap-2 text-xs text-zinc-500">
                    <span>{service.coverage}</span>
                    <span aria-hidden="true">·</span>
                    <span>{service.deploymentTime}</span>
                  </div>
                  <h2 className="font-display text-3xl font-bold text-[#1B241E] mt-2">
                    {service.title}
                  </h2>
                  <p className="text-zinc-600 text-lg leading-8 mt-3">
                    {service.summary}
                  </p>
                  <ul className="mt-4 space-y-2" aria-label={`${service.title} highlights`}>
                    {service.capabilities.map((capability) => (
                      <li key={capability} className="flex items-start gap-2.5 text-base leading-7 text-zinc-700">
                        <CheckCircle2 className="w-4 h-4 text-[#0D4423] shrink-0 mt-1" aria-hidden="true" />
                        <span>{capability}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-5 mt-6 border-t border-zinc-200 flex justify-end">
                  <a
                    href={`/services/${service.slug}`}
                    onClick={(e) => go(e, `/services/${service.slug}`)}
                    className="inline-flex items-center gap-1.5 rounded-none bg-[#0D4423] hover:bg-[#082F18] text-white text-sm font-semibold px-5 py-2.5 transition-colors border-b-2 border-[#B58B2A] min-h-[40px]"
                  >
                    <span>Learn More</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </article>
          );
        })}
      </section>
    </div>
  );
};
