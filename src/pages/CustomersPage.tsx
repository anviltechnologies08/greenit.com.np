import { useState } from 'react';
import {
  ArrowRight,
  Building2,
  Check,
  MapPin,
  ShieldCheck,
  Users,
} from 'lucide-react';
import {
  CASE_STUDIES,
  CLIENT_SECTORS,
  COMPANY_INFO,
  CORPORATE_IDENTITY,
  CUSTOMER_PROFILES,
  IMAGES,
  type CustomerIndustryCategory,
} from '../data/greenItContent';
import { filterByCategory } from '../utils/siteLogic';
import { Reveal } from '../components/Reveal';
import { ClientSectorIcon } from '../components/SectionIcons';

interface CustomersPageProps {
  onRequestConsultation: (topic: string) => void;
}

const CUSTOMER_CATEGORIES: readonly ('All' | CustomerIndustryCategory)[] = [
  'All',
  'Banking & Finance',
  'Hydropower & Energy',
  'Manufacturing & Trade',
  'Public Sector & Agencies',
  'Healthcare & Education',
  'Corporate & Telecom',
] as const;

export function CustomersPage({ onRequestConsultation }: CustomersPageProps) {
  const [selectedIndustry, setSelectedIndustry] = useState<string>('All');
  const visibleCustomers = filterByCategory(
    CUSTOMER_PROFILES,
    selectedIndustry,
    'category'
  );

  return (
    <div className="animate-page-enter">
      {/* Page Hero — Full-bleed sunlit corporate workspace */}
      <section className="relative overflow-hidden bg-[#EEF5F1]">
        <img
          src={IMAGES.heroVdiWorkspace}
          alt=""
          aria-hidden="true"
          referrerPolicy="no-referrer"
          loading="eager"
          decoding="async"
          className="pointer-events-none select-none absolute inset-0 z-0 h-full w-full object-cover object-[64%_center] sm:object-center"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-[1] bg-gradient-to-r from-[#F8FAF9]/[0.96] via-[#F8FAF9]/[0.88] to-[#F8FAF9]/[0.72] lg:from-[#F8FAF9]/[0.96] lg:via-[#F8FAF9]/[0.84] lg:to-[#F8FAF9]/[0.35]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-[1] bg-gradient-to-b from-[#F8FAF9]/65 via-transparent to-[#F8FAF9]"
        />

        <div className="relative z-10 mx-auto max-w-7xl 2xl:max-w-[1440px] px-4 pb-10 pt-8 sm:px-8 sm:pb-14 sm:pt-12 lg:px-10 lg:pt-20 lg:pb-18 xl:px-12">
          <div className="max-w-2xl xl:max-w-[44rem] space-y-5 sm:space-y-6">
            <div className="space-y-3.5 sm:space-y-4">
              <p className="animate-hero-stagger-1 inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#057A55]">
                <Users className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Our Valued Customers · Nepal Enterprise Portfolio</span>
              </p>
              <h1 className="animate-hero-stagger-2 font-display text-[clamp(1.85rem,3.6vw,3.35rem)] font-bold leading-[1.12] tracking-tight text-[#0E1714]">
                Trusted by Nepal’s banks, energy developers, and national institutions.
              </h1>
              <p className="animate-hero-stagger-3 max-w-xl text-[15px] sm:text-base leading-relaxed text-[#2F4039] lg:text-[17px]">
                We regard every customer equally and build long-term partnerships anchored in scalability, reliability, availability, and 24/7 Quick Response Team accountability across Nepal.
              </p>
            </div>

            <div className="animate-hero-stagger-3 flex flex-col items-stretch gap-3 pt-1 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
              <button
                type="button"
                onClick={() => onRequestConsultation('Enterprise IT Consultation')}
                className="inline-flex min-h-[46px] w-full sm:w-auto items-center justify-center gap-2 rounded-lg bg-[#057A55] px-6 py-3 text-sm font-semibold text-white shadow-[0_10px_24px_-10px_rgba(5,122,85,0.65)] transition-all duration-150 hover:-translate-y-0.5 hover:bg-[#046C4E] whitespace-nowrap shrink-0 cursor-pointer"
              >
                Request Sector Reference Brief
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
              <p className="text-xs font-medium text-[#4A5B54]">
                Confidential enterprise deployments across 6 core sectors in Nepal
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Filterable Customer Deployment Portfolio */}
      <Reveal>
        <section
          aria-labelledby="customer-deployments-heading"
          className="border-t border-[#E2E8E5] bg-white py-14 sm:py-16 lg:py-20"
        >
          <div className="mx-auto max-w-7xl 2xl:max-w-[1440px] px-4 sm:px-8 lg:px-10 xl:px-12">
            <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
              <div className="max-w-2xl space-y-2.5">
                <p className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#057A55]">
                  <Building2 className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Customer Deployment Profiles</span>
                </p>
                <h2
                  id="customer-deployments-heading"
                  className="font-display text-3xl font-bold tracking-tight text-[#0E1714] sm:text-4xl"
                >
                  Representative client infrastructures engineered across Nepal
                </h2>
                <p className="text-sm leading-relaxed text-[#4A5B54]">
                  To respect institutional confidentiality agreements, engagements below are presented by sector and verified operational outcome. Named customer references are shared directly during formal executive briefings.
                </p>
              </div>
              <p className="font-mono text-xs font-semibold tabular-nums text-[#5E7068] whitespace-nowrap shrink-0">
                Showing {visibleCustomers.length} of {CUSTOMER_PROFILES.length} profiles
              </p>
            </div>

            {/* Interactive Industry Filter Controls */}
            <div
              role="group"
              aria-label="Filter customer deployments by industry"
              className="mt-7 flex flex-wrap items-center gap-1.5 rounded-xl bg-[#EDF2EF] p-1.5"
            >
              {CUSTOMER_CATEGORIES.map((category) => {
                const active = selectedIndustry === category;
                return (
                  <button
                    key={category}
                    type="button"
                    onClick={() => setSelectedIndustry(category)}
                    aria-pressed={active}
                    className={`rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      active
                        ? 'bg-white text-[#0E1714] shadow-xs'
                        : 'text-[#4A5B54] hover:text-[#0E1714]'
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>

            {/* Customer Profile Cards */}
            <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {visibleCustomers.map((profile) => (
                <article
                  key={profile.id}
                  className="card-interactive flex flex-col justify-between rounded-2xl border border-[#DCE5E0] bg-[#F8FAF9] p-6 animate-panel-fade"
                >
                  <div className="space-y-4">
                    <div className="space-y-1">
                      <p className="text-xs font-semibold text-[#057A55]">
                        {profile.category}
                      </p>
                      <h3 className="font-display text-lg font-bold leading-snug text-[#0E1714]">
                        {profile.clientLabel}
                      </h3>
                      <p className="inline-flex items-center gap-1.5 text-xs text-[#5E7068]">
                        <MapPin className="h-3.5 w-3.5 shrink-0 text-[#057A55]" aria-hidden="true" />
                        <span>{profile.location}</span>
                      </p>
                    </div>

                    <div className="border-t border-[#E4ECE8] pt-3.5 space-y-2">
                      <p className="text-sm font-semibold text-[#182621]">
                        {profile.engagementTitle}
                      </p>
                      <p className="text-sm leading-relaxed text-[#4A5B54]">
                        {profile.summary}
                      </p>
                    </div>
                  </div>

                  <div className="mt-5 space-y-3 border-t border-[#E4ECE8] pt-4">
                    <p className="text-xs font-semibold text-[#057A55]">
                      {profile.measuredImpact}
                    </p>
                    <p className="text-xs text-[#5E7068]">
                      {profile.solutionsDeployed.join(' · ')}
                    </p>
                    <p className="font-mono text-[11px] font-medium text-[#2F3E38]">
                      SLA: {profile.supportModel}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      </Reveal>

      {/* Six National Sectors Served */}
      <Reveal>
        <section
          aria-labelledby="customer-sectors-heading"
          className="border-t border-[#E2E8E5] bg-[#F2F6F4] py-14 sm:py-16 lg:py-20"
        >
          <div className="mx-auto max-w-7xl 2xl:max-w-[1440px] px-4 sm:px-8 lg:px-10 xl:px-12">
            <div className="max-w-2xl space-y-2.5">
              <p className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#057A55]">
                <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Industry Coverage</span>
              </p>
              <h2
                id="customer-sectors-heading"
                className="font-display text-3xl font-bold tracking-tight text-[#0E1714] sm:text-4xl"
              >
                Six enterprise sectors powered by Green IT infrastructure
              </h2>
            </div>

            <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {CLIENT_SECTORS.map((sector) => (
                <div
                  key={sector.id}
                  className="card-interactive rounded-2xl border border-[#DCE5E0] bg-white p-6 space-y-4"
                >
                  <div className="flex items-center gap-3">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#E6F4EE] text-[#057A55]">
                      <ClientSectorIcon name={sector.icon} className="h-5 w-5" />
                    </span>
                    <div>
                      <h3 className="font-display text-base font-bold text-[#0E1714]">
                        {sector.name}
                      </h3>
                      <p className="text-xs text-[#5E7068]">
                        {sector.organizationsServed}
                      </p>
                    </div>
                  </div>

                  <p className="text-sm leading-relaxed text-[#4A5B54]">
                    {sector.impactSummary}
                  </p>

                  <ul className="space-y-1.5 border-t border-[#EDF2EF] pt-3.5 text-xs text-[#2F3E38]">
                    {sector.deliverables.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <Check
                          className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#057A55]"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>
      </Reveal>

      {/* Client Testimonials & Verified Case Outcomes */}
      <Reveal>
        <section
          aria-labelledby="customer-voices-heading"
          className="border-t border-[#E2E8E5] bg-white py-14 sm:py-16 lg:py-20"
        >
          <div className="mx-auto max-w-7xl 2xl:max-w-[1440px] px-4 sm:px-8 lg:px-10 xl:px-12">
            <div className="max-w-2xl space-y-2.5">
              <p className="text-xs font-semibold text-[#057A55]">
                Customer Testimonials &amp; Proven Outcomes
              </p>
              <h2
                id="customer-voices-heading"
                className="font-display text-3xl font-bold tracking-tight text-[#0E1714] sm:text-4xl"
              >
                What IT leaders say after migrating to Green IT architectures
              </h2>
            </div>

            <div className="mt-10 grid gap-6 lg:grid-cols-3">
              {CASE_STUDIES.map((study) => (
                <article
                  key={study.id}
                  className="card-interactive flex flex-col justify-between rounded-2xl border border-[#DCE5E0] bg-[#F8FAF9] p-6 sm:p-7"
                >
                  <div className="space-y-4">
                    <p className="text-xs font-medium text-[#5E7068]">
                      {study.sector}
                    </p>
                    <div>
                      <p className="font-mono text-2xl font-semibold tabular-nums text-[#057A55]">
                        {study.metric}
                      </p>
                      <p className="mt-1 text-xs text-[#5E7068]">
                        {study.metricContext}
                      </p>
                    </div>
                    <h3 className="font-display text-lg font-bold leading-snug text-[#0E1714]">
                      {study.headline}
                    </h3>
                    <p className="text-sm leading-relaxed text-[#4A5B54]">
                      {study.outcome}
                    </p>
                  </div>

                  <blockquote className="mt-6 border-t border-[#DCE5E0] pt-5">
                    <p className="text-sm italic leading-relaxed text-[#2F3E38]">
                      “{study.quote}”
                    </p>
                    <footer className="mt-3 text-xs text-[#5E7068]">
                      <span className="font-semibold text-[#0E1714]">
                        {study.author}
                      </span>{' '}
                      · {study.role}
                    </footer>
                  </blockquote>
                </article>
              ))}
            </div>
          </div>
        </section>
      </Reveal>

      {/* Customer Equality & Service Promise CTA */}
      <Reveal>
        <section className="mx-auto max-w-7xl 2xl:max-w-[1440px] px-4 py-14 sm:px-8 sm:py-16 lg:px-10 lg:py-20 xl:px-12">
          <div className="flex flex-col gap-6 sm:gap-8 rounded-2xl border border-[#057A55]/20 bg-gradient-to-br from-[#EDF7F3] via-white to-[#F4FBF7] p-6 sm:p-10 lg:flex-row lg:items-center lg:justify-between lg:p-12">
            <div className="max-w-2xl space-y-3">
              <p className="text-xs font-semibold text-[#057A55]">
                Equal Commitment to Every Organization
              </p>
              <h2 className="font-display text-2xl font-bold tracking-tight text-[#0E1714] sm:text-3xl">
                Ready to become our next long-term infrastructure partner?
              </h2>
              <p className="text-sm leading-relaxed text-[#4A5B54]">
                {CORPORATE_IDENTITY.whatWeValue[2]} Contact our Kathmandu desk at{' '}
                <span className="font-mono font-semibold tabular-nums text-[#0E1714]">
                  {COMPANY_INFO.phones[0]}
                </span>{' '}
                for sector references and a vendor-neutral baseline consultation.
              </p>
            </div>
            <div className="shrink-0">
              <button
                type="button"
                onClick={() => onRequestConsultation('Enterprise IT Consultation')}
                className="inline-flex min-h-[46px] w-full sm:w-auto items-center justify-center gap-2 rounded-lg bg-[#057A55] px-6 py-3 text-sm font-semibold text-white shadow-[0_8px_20px_-10px_rgba(5,122,85,0.65)] transition-all duration-150 hover:-translate-y-0.5 hover:bg-[#046C4E] whitespace-nowrap cursor-pointer"
              >
                Speak with Our Team
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </section>
      </Reveal>
    </div>
  );
}
