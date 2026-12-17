import React, { useState, useEffect } from 'react';
import { MapPin, Phone, Mail, CheckCircle2 } from 'lucide-react';
import { COMPANY_INFO, SERVICES } from '../data/securityData';
import { validateSecurityRequest, type SecurityRequestInput } from '../utils/securityQuote';
import type { ServiceSlug } from '../utils/routing';
import { PageHero } from '../components/PageHero';
import { Button } from '@/components/ui/button';

interface ContactPageProps {
  initialService?: ServiceSlug;
}

export const ContactPage: React.FC<ContactPageProps> = ({ initialService }) => {
  const [form, setForm] = useState<SecurityRequestInput>({
    contactName: '',
    companyName: '',
    phone: '',
    email: '',
    siteLocation: '',
    service: initialService || '',
    siteAuditRequested: true,
    notes: '',
  });
  const [errors, setErrors] = useState<Partial<Record<keyof SecurityRequestInput, string>>>({});
  const [submittedRecord, setSubmittedRecord] = useState<SecurityRequestInput | null>(null);

  useEffect(() => {
    if (initialService) {
      setForm((prev) => ({ ...prev, service: initialService }));
    }
  }, [initialService]);

  const selectedServiceData = SERVICES.find((s) => s.slug === form.service);
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const result = validateSecurityRequest(form);
    if (!result.valid) {
      setErrors(result.errors);
      return;
    }
    setErrors({});
    setSubmittedRecord(form);
  };

  return (
    <div className="bg-white">
      <PageHero>
        <div className="text-center">
          <p className="text-xs font-bold tracking-[0.2em] text-[#856314] uppercase">
            CONTACT US
          </p>
          <h1 className="font-display text-3xl sm:text-5xl font-bold text-[#1B241E] mt-2 text-balance">
            Request Security Service
          </h1>
          <p className="text-zinc-600 max-w-2xl mx-auto mt-4 text-base">
            Tell us about your site and security needs. We’ll follow up to discuss coverage.
          </p>
        </div>
      </PageHero>

      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14 md:py-20 grid grid-cols-1 lg:grid-cols-12 gap-10">
        {/* Left: Contact information */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-[#F6F8F6] border border-zinc-200 rounded-none p-6 space-y-5">
            <h2 className="font-display text-xl font-bold text-[#1B241E]">
              Contact TLG
            </h2>

            <div className="flex items-start gap-3.5 text-sm text-zinc-700">
              <MapPin className="w-5 h-5 text-[#0D4423] shrink-0 mt-0.5" aria-hidden="true" />
              <div>
                <p className="font-semibold text-[#1B241E]">Location</p>
                <p>Kumasi, Ghana · Nationwide coverage</p>
              </div>
            </div>

            <div className="flex items-start gap-3.5 text-sm text-zinc-700">
              <Phone className="w-5 h-5 text-[#0D4423] shrink-0 mt-0.5" aria-hidden="true" />
              <div>
                <p className="font-semibold text-[#1B241E]">24/7 Dispatch</p>
                <p>{COMPANY_INFO.dispatch}</p>
                <p className="text-zinc-500 text-xs mt-0.5">Admin: {COMPANY_INFO.phone}</p>
              </div>
            </div>

            <div className="flex items-start gap-3.5 text-sm text-zinc-700">
              <Mail className="w-5 h-5 text-[#0D4423] shrink-0 mt-0.5" aria-hidden="true" />
              <div>
                <p className="font-semibold text-[#1B241E]">Email</p>
                <p>{COMPANY_INFO.email}</p>
              </div>
            </div>

          </div>

          {selectedServiceData && (
            <div className="bg-[#0D4423] text-white rounded-none p-6 border-b-4 border-[#B58B2A]">
              <p className="text-xs font-bold tracking-[0.16em] uppercase text-[#E2BC58]">
                Selected Service
              </p>
              <h3 className="font-display text-xl font-bold mt-1">
                {selectedServiceData.title}
              </h3>
              <p className="text-sm text-white/85 mt-2">{selectedServiceData.coverage}</p>
            </div>
          )}
        </div>

        {/* Right: Validated Security Deployment Form (All Square Inputs & Buttons) */}
        <div className="lg:col-span-7">
          {submittedRecord ? (
            <div
              role="status"
              className="rounded-none border-2 border-[#0D4423] bg-[#F6F8F6] p-8 space-y-4"
            >
              <div className="flex items-center gap-3 text-[#0D4423]">
                <CheckCircle2 className="w-7 h-7 shrink-0" aria-hidden="true" />
                <h2 className="font-display text-2xl font-bold">
                  Security Assessment Request Logged
                </h2>
              </div>
              <p className="text-sm sm:text-base text-zinc-700 leading-relaxed">
                Thank you, <strong>{submittedRecord.contactName}</strong>. Our TLG Security
                field commander has logged your deployment request for{' '}
                <strong>{submittedRecord.companyName}</strong> ({submittedRecord.siteLocation},{' '}
                {SERVICES.find((s) => s.slug === submittedRecord.service)?.title}) and will
                contact <strong>{submittedRecord.phone}</strong> within two hours.
              </p>
              <Button
                type="button"
                variant="default"
                onClick={() => {
                  setSubmittedRecord(null);
                  setForm({
                    contactName: '',
                    companyName: '',
                    phone: '',
                    email: '',
                    siteLocation: '',
                    service: '',
                    siteAuditRequested: true,
                    notes: '',
                  });
                }}
                className="inline-flex items-center justify-center rounded-none bg-[#0D4423] hover:bg-[#082F18] text-white text-sm font-semibold px-6 py-3 transition-colors border-b-4 border-[#B58B2A] min-h-[44px] cursor-pointer"
              >
                Submit Another Request
              </Button>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              noValidate
              className="rounded-none border border-zinc-200 bg-white p-6 sm:p-8 shadow-xs space-y-5"
            >
              <h2 className="font-display text-2xl font-bold text-[#1B241E]">
                Request a Site Assessment
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="contactName" className="block text-sm font-semibold text-zinc-700 mb-1.5">
                    Contact Name
                  </label>
                  <input
                    id="contactName"
                    type="text"
                    value={form.contactName}
                    onChange={(e) => setForm({ ...form, contactName: e.target.value })}
                    placeholder="e.g. Kwabena Osei"
                    className="w-full rounded-none border border-zinc-300 px-3.5 py-2.5 text-sm text-zinc-900 focus:outline-2 focus:outline-[#0D4423] min-h-[44px]"
                  />
                  {errors.contactName && (
                    <p className="text-xs text-red-700 font-medium mt-1">{errors.contactName}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="companyName" className="block text-sm font-semibold text-zinc-700 mb-1.5">
                    Organization
                  </label>
                  <input
                    id="companyName"
                    type="text"
                    value={form.companyName}
                    onChange={(e) => setForm({ ...form, companyName: e.target.value })}
                    placeholder="e.g. Ejisu Ridge Estates"
                    className="w-full rounded-none border border-zinc-300 px-3.5 py-2.5 text-sm text-zinc-900 focus:outline-2 focus:outline-[#0D4423] min-h-[44px]"
                  />
                  {errors.companyName && (
                    <p className="text-xs text-red-700 font-medium mt-1">{errors.companyName}</p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="phone" className="block text-sm font-semibold text-zinc-700 mb-1.5">
                    Phone Number
                  </label>
                  <input
                    id="phone"
                    type="tel"
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    placeholder="e.g. 024 910 8820"
                    className="w-full rounded-none border border-zinc-300 px-3.5 py-2.5 text-sm text-zinc-900 focus:outline-2 focus:outline-[#0D4423] min-h-[44px]"
                  />
                  {errors.phone && (
                    <p className="text-xs text-red-700 font-medium mt-1">{errors.phone}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-semibold text-zinc-700 mb-1.5">
                    Email Address
                  </label>
                  <input
                    id="email"
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="contact@yourcompany.com"
                    className="w-full rounded-none border border-zinc-300 px-3.5 py-2.5 text-sm text-zinc-900 focus:outline-2 focus:outline-[#0D4423] min-h-[44px]"
                  />
                  {errors.email && (
                    <p className="text-xs text-red-700 font-medium mt-1">{errors.email}</p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="siteLocation" className="block text-sm font-semibold text-zinc-700 mb-1.5">
                    Site Location
                  </label>
                  <input
                    id="siteLocation"
                    type="text"
                    value={form.siteLocation}
                    onChange={(e) => setForm({ ...form, siteLocation: e.target.value })}
                    placeholder="e.g. Ahodwo, Kumasi"
                    className="w-full rounded-none border border-zinc-300 px-3.5 py-2.5 text-sm text-zinc-900 focus:outline-2 focus:outline-[#0D4423] min-h-[44px]"
                  />
                  {errors.siteLocation && (
                    <p className="text-xs text-red-700 font-medium mt-1">{errors.siteLocation}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="service" className="block text-sm font-semibold text-zinc-700 mb-1.5">
                    Security Service
                  </label>
                  <select
                    id="service"
                    value={form.service}
                    onChange={(e) => setForm({ ...form, service: e.target.value as ServiceSlug | '' })}
                    className="w-full rounded-none border border-zinc-300 px-3.5 py-2.5 text-sm text-zinc-900 bg-white focus:outline-2 focus:outline-[#0D4423] min-h-[44px]"
                  >
                    <option value="">Select security service...</option>
                    {SERVICES.map((s) => (
                      <option key={s.slug} value={s.slug}>
                        {s.title} ({s.coverage})
                      </option>
                    ))}
                  </select>
                  {errors.service && (
                    <p className="text-xs text-red-700 font-medium mt-1">{errors.service}</p>
                  )}
                </div>
              </div>

              <div className="flex items-center gap-3 pt-1">
                <input
                  id="siteAuditRequested"
                  type="checkbox"
                  checked={form.siteAuditRequested}
                  onChange={(e) => setForm({ ...form, siteAuditRequested: e.target.checked })}
                  className="w-4 h-4 accent-[#0D4423] rounded-none"
                />
                <label htmlFor="siteAuditRequested" className="text-sm text-zinc-700">
                  Request an on-site assessment
                </label>
              </div>

              <div>
                <label htmlFor="notes" className="block text-sm font-semibold text-zinc-700 mb-1.5">
                  Additional details (optional)
                </label>
                <textarea
                  id="notes"
                  rows={3}
                  value={form.notes}
                  onChange={(e) => setForm({ ...form, notes: e.target.value })}
                  placeholder="Shift, entry, or route details"
                  className="w-full rounded-none border border-zinc-300 px-3.5 py-2.5 text-sm text-zinc-900 focus:outline-2 focus:outline-[#0D4423]"
                />
              </div>

              <Button
                type="submit"
                variant="default"
                className="w-full sm:w-auto inline-flex items-center justify-center rounded-none bg-[#0D4423] hover:bg-[#082F18] text-white font-semibold text-sm px-8 py-3.5 transition-colors border-b-4 border-[#B58B2A] min-h-[44px] cursor-pointer"
              >
                Send Request
              </Button>
            </form>
          )}
        </div>
      </section>
    </div>
  );
};
