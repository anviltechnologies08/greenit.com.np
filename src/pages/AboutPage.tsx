import { useState } from 'react';
import {
  ArrowRight,
  Award,
  Building2,
  Check,
  Compass,
  Eye,
  HeartHandshake,
  Leaf,
  MapPin,
  Phone,
  ShieldAlert,
  Target,
  TrendingUp,
} from 'lucide-react';
import {
  CLIENT_SECTORS,
  COMPANY_ABOUT_DETAIL,
  COMPANY_INFO,
  COMPANY_PROFILE_FACTS,
  CORPORATE_IDENTITY,
  IMAGES,
  PARTNERS,
  type PageKey,
} from '../data/greenItContent';
import { filterByCategory } from '../utils/siteLogic';
import { Reveal } from '../components/Reveal';
import { PartnerLogo } from '../components/PartnerLogo';
import { ClientSectorIcon } from '../components/SectionIcons';
import { DirectorsMessageSection } from '../components/DirectorsMessageSection';

interface AboutPageProps {
  onNavigate: (page: PageKey) => void;
  onRequestConsultation: (topic: string) => void;
}

const PARTNER_CATEGORIES = [
  'All',
  'Compute & Virtualization',
  'Storage & Continuity',
  'Networking & Edge',
  'Cyber Security & OS',
] as const;

const PILLARS = [
  {
    number: '01',
    icon: Leaf,
    title: 'Green Computing — Less Input, Huge Output',
    description:
      'We pioneer eco-friendly IT deployment in Nepal by moving organizations off wasteful single-app physical servers (5–10% utilization) onto enterprise hypervisors (up to 95% utilization) and <5W zero-client endpoints.',
  },
  {
    number: '02',
    icon: Award,
    title: 'Vendor-Neutral Systems Integration',
    description:
      'We design around your workload requirements—not a single OEM catalog. Every architecture integrates genuine, standards-compliant hardware and software from global leaders to eliminate lock-in and licensing risk.',
  },
  {
    number: '03',
    icon: ShieldAlert,
    title: 'Quick Response Team (QRT)',
    description:
      'Enterprise infrastructure is only as reliable as the team behind it. Our dedicated QRT specialists combine continuous visible network monitoring with rapid on-site Kathmandu dispatch across multi-vendor stacks.',
  },
  {
    number: '04',
    icon: TrendingUp,
    title: 'SWOT, TCO & Measurable ROI',
    description:
      'From sovereign on-premises corporate messaging that replaces compounding per-seat SaaS renewals to formal SWOT, TCO, and Cost-Benefit modeling, every engagement is accountable to hard business ROI.',
  },
];

export function AboutPage({ onNavigate, onRequestConsultation }: AboutPageProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const visiblePartners = filterByCategory(PARTNERS, selectedCategory, 'category');

  return (
    <div className="animate-page-enter">
      {/* Page Hero — Full-bleed softly faded architectural background */}
      <section className="relative overflow-hidden bg-[#EEF5F1]">
        <img
          src={IMAGES.kathmanduStudio}
          alt=""
          aria-hidden="true"
          referrerPolicy="no-referrer"
          loading="eager"
          decoding="async"
          className="pointer-events-none select-none absolute inset-0 h-full w-full object-cover object-[65%_center] sm:object-center"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#F8FAF9]/[0.95] via-[#F8FAF9]/[0.88] to-[#F8FAF9]/[0.72] lg:from-[#F8FAF9]/[0.96] lg:via-[#F8FAF9]/[0.82] lg:to-[#F8FAF9]/[0.38]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#F8FAF9]/65 via-transparent to-[#F8FAF9]"
        />

        <div className="relative z-10 mx-auto max-w-7xl 2xl:max-w-[1440px] px-4 pb-10 pt-8 sm:px-8 sm:pb-14 sm:pt-12 lg:px-10 lg:pt-20 lg:pb-18 xl:px-12">
          <div className="max-w-2xl xl:max-w-[44rem] space-y-5 sm:space-y-6">
            <div className="space-y-3.5 sm:space-y-4">
              <p className="animate-hero-stagger-1 inline-flex items-center gap-1.5 text-sm font-semibold text-[#057A55]">
                <Leaf className="h-4 w-4" aria-hidden="true" />
                <span>About Green IT Solutions Pvt. Ltd.</span>
              </p>
              <h1 className="animate-hero-stagger-2 font-display text-[clamp(1.85rem,3.4vw,3.35rem)] font-bold leading-[1.12] tracking-tight text-[#0E1714]">
                Pioneering environmentally responsible enterprise IT in Nepal.
              </h1>
              <p className="animate-hero-stagger-3 max-w-xl text-[15px] sm:text-base leading-relaxed text-[#2F4039] lg:text-[17px]">
                Headquartered at {COMPANY_INFO.address}, Green IT Solutions Pvt. Ltd. is managed by experienced ICT specialists dedicated to introducing energy-efficient, high-output technology architectures across Nepal’s banks, enterprises, and national organizations.
              </p>
            </div>

            <div className="animate-hero-stagger-3 max-w-xl rounded-2xl border border-[#D4E0DA]/90 bg-white/95 p-5 sm:p-6 shadow-[0_14px_34px_-22px_rgba(14,23,20,0.2)] backdrop-blur-sm space-y-2">
              <p className="text-xs font-semibold text-[#057A55]">
                Our Mission · “{COMPANY_INFO.slogan}”
              </p>
              <p className="font-display text-lg sm:text-xl font-bold leading-snug text-[#0E1714]">
                “{CORPORATE_IDENTITY.mission}”
              </p>
              <p className="text-xs leading-relaxed text-[#4A5B54]">
                {COMPANY_INFO.philosophy}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Comprehensive Company Overview — About Green IT Solutions Pvt. Ltd. */}
      <Reveal>
        <section
          aria-labelledby="company-story-heading"
          className="border-t border-[#E2E8E5] bg-white py-14 sm:py-16 lg:py-20"
        >
          <div className="mx-auto max-w-7xl 2xl:max-w-[1440px] px-4 sm:px-8 lg:px-10 xl:px-12">
            <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
              {/* Left Narrative & Core Institutional Commitments */}
              <div className="lg:col-span-7 space-y-6">
                <div className="space-y-3">
                  <p className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#057A55]">
                    <Building2 className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{COMPANY_ABOUT_DETAIL.eyebrow}</span>
                  </p>
                  <h2
                    id="company-story-heading"
                    className="font-display text-3xl font-bold leading-tight tracking-tight text-[#0E1714] sm:text-4xl"
                  >
                    {COMPANY_ABOUT_DETAIL.headline}
                  </h2>
                </div>

                <div className="space-y-4 text-sm leading-relaxed text-[#3D4E47] sm:text-[15px]">
                  {COMPANY_ABOUT_DETAIL.paragraphs.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>

                <div className="grid gap-4 pt-2 sm:grid-cols-2">
                  {COMPANY_ABOUT_DETAIL.commitments.map((item) => (
                    <div
                      key={item.title}
                      className="rounded-xl border border-[#DCE5E0] bg-[#F8FAF9] p-5 space-y-2"
                    >
                      <h3 className="flex items-start gap-2 font-display text-sm font-bold text-[#0E1714]">
                        <Check
                          className="mt-0.5 h-4 w-4 shrink-0 text-[#057A55]"
                          aria-hidden="true"
                        />
                        <span>{item.title}</span>
                      </h3>
                      <p className="pl-6 text-xs leading-relaxed text-[#4A5B54]">
                        {item.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Right Corporate Profile Facts Card */}
              <aside className="lg:col-span-5 rounded-2xl border border-[#DCE5E0] bg-[#F8FAF9] p-6 sm:p-8 space-y-6">
                <div className="space-y-1.5 border-b border-[#E2E8E5] pb-5">
                  <p className="text-xs font-semibold text-[#057A55]">
                    Corporate Profile
                  </p>
                  <h3 className="font-display text-2xl font-bold text-[#0E1714]">
                    {COMPANY_INFO.name}
                  </h3>
                  <p className="text-xs leading-relaxed text-[#4A5B54]">
                    Delivering independent systems integration, sustainable data centers, and contractual uptime across Nepal.
                  </p>
                </div>

                <dl className="divide-y divide-[#E6ECE9] text-sm">
                  {COMPANY_PROFILE_FACTS.map((fact) => (
                    <div
                      key={fact.label}
                      className="flex flex-col gap-0.5 py-3 first:pt-0 last:pb-0"
                    >
                      <dt className="text-[11px] font-semibold uppercase tracking-wide text-[#5E7068]">
                        {fact.label}
                      </dt>
                      <dd className="font-medium text-[#0E1714]">{fact.value}</dd>
                    </div>
                  ))}
                </dl>

                <div className="pt-2">
                  <button
                    type="button"
                    onClick={() => onRequestConsultation('IT Consultation (SWOT, TCO & ROI)')}
                    className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg bg-[#057A55] px-5 py-2.5 text-sm font-semibold text-white transition-all hover:bg-[#046C4E] cursor-pointer"
                  >
                    Schedule Executive Briefing
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </aside>
            </div>
          </div>
        </section>
      </Reveal>

      {/* Our Vision, Mission, Core Values & What We Value */}
      <Reveal>
        <section
          aria-labelledby="vision-values-heading"
          className="border-t border-[#E2E8E5] bg-[#F2F6F4] py-14 sm:py-16 lg:py-20"
        >
          <div className="mx-auto max-w-7xl 2xl:max-w-[1440px] px-4 sm:px-8 lg:px-10 xl:px-12">
            <div className="max-w-2xl space-y-2.5">
              <p className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#057A55]">
                <Compass className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Purpose &amp; Principles</span>
              </p>
              <h2
                id="vision-values-heading"
                className="font-display text-3xl font-bold tracking-tight text-[#0E1714] sm:text-4xl"
              >
                Our Vision, Mission &amp; Core Values
              </h2>
            </div>

            {/* Vision & Mission — 2-Column Executive Row */}
            <div className="mt-8 sm:mt-10 grid gap-6 md:grid-cols-2">
              <article className="rounded-2xl border border-[#DCE5E0] bg-white p-6 sm:p-8 space-y-4">
                <div className="flex items-center gap-3">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#E6F4EE] text-[#057A55]">
                    <Eye className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <h3 className="font-display text-xl font-bold text-[#0E1714]">
                    Our Vision
                  </h3>
                </div>
                <p className="text-sm leading-relaxed text-[#3D4E47] sm:text-[15px]">
                  {CORPORATE_IDENTITY.vision}
                </p>
              </article>

              <article className="rounded-2xl border border-[#DCE5E0] bg-white p-6 sm:p-8 space-y-4">
                <div className="flex items-center gap-3">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#E6F4EE] text-[#057A55]">
                    <Target className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <h3 className="font-display text-xl font-bold text-[#0E1714]">
                    Our Mission
                  </h3>
                </div>
                <p className="text-sm leading-relaxed text-[#3D4E47] sm:text-[15px]">
                  {CORPORATE_IDENTITY.mission}
                </p>
              </article>
            </div>

            {/* Our Core Values & What We Value — Asymmetric 12-Column Split */}
            <div className="mt-6 grid gap-6 lg:grid-cols-12">
              <article className="lg:col-span-7 flex flex-col justify-between rounded-2xl border border-[#DCE5E0] bg-white p-6 sm:p-8 space-y-5">
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#E6F4EE] text-[#057A55]">
                      <HeartHandshake className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <h3 className="font-display text-xl font-bold text-[#0E1714]">
                      Our Core Values
                    </h3>
                  </div>
                  <p className="text-sm leading-relaxed text-[#3D4E47] sm:text-[15px]">
                    {CORPORATE_IDENTITY.coreValues}
                  </p>
                </div>

                <div className="border-t border-[#EDF2EF] pt-4 text-xs font-semibold text-[#057A55]">
                  {CORPORATE_IDENTITY.coreValuePillars.join(' · ')}
                </div>
              </article>

              <article className="lg:col-span-5 rounded-2xl border border-[#DCE5E0] bg-white p-6 sm:p-8 space-y-4">
                <h3 className="font-display text-xl font-bold text-[#0E1714]">
                  What We Value
                </h3>
                <ul className="divide-y divide-[#EDF2EF] text-sm text-[#2F3E38]">
                  {CORPORATE_IDENTITY.whatWeValue.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 py-3 first:pt-1 last:pb-0 leading-snug"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-0.5 shrink-0 text-sm font-bold text-[#057A55]"
                      >
                        ❖
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </article>
            </div>
          </div>
        </section>
      </Reveal>

      {/* Message from the Directors (with ready-to-upload director portrait frames) */}
      <Reveal>
        <DirectorsMessageSection />
      </Reveal>

      {/* Four Operating Pillars */}
      <Reveal>
        <section className="border-t border-[#E2E8E5] bg-[#F8FAF9] py-14 sm:py-16 lg:py-20">
          <div className="mx-auto max-w-7xl 2xl:max-w-[1440px] px-4 sm:px-8 lg:px-10 xl:px-12">
            <div className="max-w-2xl space-y-2.5">
              <p className="text-xs font-semibold text-[#057A55]">
                How We Operate
              </p>
              <h2 className="font-display text-3xl font-bold tracking-tight text-[#0E1714]">
                Engineering principles that guide every deployment
              </h2>
            </div>

            <div className="mt-10 grid gap-6 md:grid-cols-2">
              {PILLARS.map((pillar) => {
                const Icon = pillar.icon;
                return (
                  <div
                    key={pillar.number}
                    className="card-interactive rounded-2xl border border-[#DCE5E0] bg-[#F8FAF9] p-6 sm:p-7"
                  >
                    <div className="flex items-center justify-between">
                      <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#E6F4EE] text-[#057A55]">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <span className="font-mono text-sm font-semibold text-[#057A55]">
                        {pillar.number}.
                      </span>
                    </div>
                    <h3 className="mt-4 font-display text-xl font-bold text-[#0E1714]">
                      {pillar.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#4A5B54]">
                      {pillar.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      </Reveal>

      {/* Filterable Global Technology Partners Directory with Brand Logos */}
      <Reveal>
        <section
          aria-labelledby="partner-directory-heading"
          className="border-t border-[#E2E8E5] bg-[#F8FAF9] py-14 sm:py-16 lg:py-20"
        >
          <div className="mx-auto max-w-7xl 2xl:max-w-[1440px] px-4 sm:px-8 lg:px-10 xl:px-12">
            <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
              <div className="space-y-2">
                <p className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#057A55]">
                  <Award className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Technology Partners Ecosystem</span>
                </p>
                <h2
                  id="partner-directory-heading"
                  className="font-display text-3xl font-bold tracking-tight text-[#0E1714]"
                >
                  18 Global Technology Partner Products
                </h2>
              </div>

              <div
                role="group"
                aria-label="Filter partners by category"
                className="flex flex-wrap items-center gap-1 rounded-lg bg-[#E9F0EC] p-1"
              >
                {PARTNER_CATEGORIES.map((category) => {
                  const active = selectedCategory === category;
                  return (
                    <button
                      key={category}
                      type="button"
                      onClick={() => setSelectedCategory(category)}
                      aria-pressed={active}
                      className={`rounded-md px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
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
            </div>

            <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {visiblePartners.map((partner) => (
                <article
                  key={partner.id}
                  className="card-interactive flex flex-col justify-between rounded-2xl border border-[#DCE5E0] bg-white p-6 animate-panel-fade"
                >
                  <div>
                    <div className="flex items-center justify-between gap-3 border-b border-[#EDF2EF] pb-4">
                      <PartnerLogo id={partner.id} className="h-7" />
                    </div>
                    <p className="mt-4 text-xs font-medium text-[#057A55]">
                      {partner.category} · {partner.role}
                    </p>
                    <p className="mt-2 text-sm leading-relaxed text-[#4A5B54]">
                      {partner.focus}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      </Reveal>

      {/* Clients & Sectors Served */}
      <Reveal>
        <section className="border-t border-[#E2E8E5] bg-white py-14 sm:py-16 lg:py-20">
          <div className="mx-auto max-w-7xl 2xl:max-w-[1440px] px-4 sm:px-8 lg:px-10 xl:px-12">
            <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
              <div className="max-w-2xl space-y-2.5">
                <p className="text-xs font-semibold text-[#057A55]">
                  Customers &amp; National Reach
                </p>
                <h2 className="font-display text-3xl font-bold tracking-tight text-[#0E1714]">
                  Industries powered by Green IT infrastructure across Nepal
                </h2>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('customers')}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#057A55] transition-colors hover:text-[#046C4E] whitespace-nowrap shrink-0 cursor-pointer"
              >
                Explore Our Customers Portfolio
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {CLIENT_SECTORS.map((sector) => (
                <div
                  key={sector.id}
                  className="card-interactive rounded-2xl border border-[#DCE5E0] bg-[#F8FAF9] p-6 space-y-3.5"
                >
                  <div className="flex items-center gap-3">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#E6F4EE] text-[#057A55]">
                      <ClientSectorIcon name={sector.icon} className="h-5 w-5" />
                    </span>
                    <div>
                      <h3 className="font-display text-base font-bold text-[#0E1714]">
                        {sector.name}
                      </h3>
                      <p className="text-xs text-[#5E7068]">{sector.organizationsServed}</p>
                    </div>
                  </div>
                  <ul className="space-y-1.5 text-xs text-[#2F3E38]">
                    {sector.deliverables.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#057A55]" aria-hidden="true" />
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

      {/* Quick Response Team (QRT) Section */}
      <Reveal>
        <section className="border-t border-[#E2E8E5] py-14 sm:py-16 lg:py-20">
          <div className="mx-auto max-w-7xl 2xl:max-w-[1440px] px-4 sm:px-8 lg:px-10 xl:px-12">
            <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-7 space-y-4">
                <p className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#057A55]">
                  <ShieldAlert className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Quick Response Team (QRT)</span>
                </p>
                <h2 className="font-display text-3xl font-bold tracking-tight text-[#0E1714]">
                  Rapid diagnostic troubleshooting when uptime matters most
                </h2>
                <p className="text-sm leading-relaxed text-[#4A5B54]">
                  Banks, corporate houses, and multi-branch institutions across Nepal depend on Green IT Solutions for disciplined day-two operations. Our Quick Response Team unites remote visible network diagnostics with swift physical dispatch from our Naya Naikap, Kathmandu hub.
                </p>
              </div>
              <div className="lg:col-span-5 rounded-2xl border border-[#DCE5E0] bg-white p-6 sm:p-7 space-y-4">
                <p className="text-xs font-semibold text-[#5E7068]">
                  Direct QRT Hotline & Support Desk
                </p>
                <p className="font-mono text-2xl font-semibold tabular-nums text-[#057A55]">
                  {COMPANY_INFO.qrtMobile}
                </p>
                <div className="space-y-1.5 text-xs text-[#4A5B54]">
                  <p className="flex items-center gap-2">
                    <Phone className="h-3.5 w-3.5 text-[#057A55]" aria-hidden="true" />
                    <span>Office: {COMPANY_INFO.phones.join(' / ')}</span>
                  </p>
                  <p className="flex items-center gap-2">
                    <MapPin className="h-3.5 w-3.5 text-[#057A55]" aria-hidden="true" />
                    <span>{COMPANY_INFO.address}</span>
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => onRequestConsultation('Annual Maintenance Services (AMS)')}
                  className="inline-flex min-h-[44px] w-full sm:w-auto items-center justify-center gap-2 rounded-lg bg-[#057A55] px-5 py-2.5 text-sm font-semibold text-white transition-all hover:bg-[#046C4E] cursor-pointer"
                >
                  Schedule QRT SLA Briefing
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </section>
      </Reveal>
    </div>
  );
}
