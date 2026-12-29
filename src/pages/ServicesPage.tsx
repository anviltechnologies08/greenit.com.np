import { useState } from 'react';
import {
  ArrowRight,
  Check,
  ChevronDown,
  ClipboardCheck,
  Headphones,
  HelpCircle,
  Layers,
  ServerCog,
  ShieldCheck,
  Workflow,
  Wrench,
} from 'lucide-react';
import {
  COMPANY_INFO,
  IMAGES,
  SERVICE_DELIVERY_STEPS,
  SERVICES,
  SUPPORT_TIERS,
  type ServiceTrack,
} from '../data/greenItContent';
import { Reveal } from '../components/Reveal';
import { ServiceIcon } from '../components/SectionIcons';

interface ServicesPageProps {
  onRequestConsultation: (topic: string) => void;
}

const SERVICE_TRACK_FILTERS: ('All Services' | ServiceTrack)[] = [
  'All Services',
  'Advisory & Audits',
  'Operations & Care',
  'Enablement & Staffing',
];

const DELIVERY_METRICS = [
  { value: '6 Services', label: 'Specialized Enterprise Disciplines' },
  { value: 'SWOT · TCO', label: 'Vendor-Neutral Financial Modeling' },
  { value: '99.9%', label: 'Audited Infrastructure Uptime' },
  { value: '24/7 QRT', label: 'Kathmandu Quick Response Desk' },
];

const METHODOLOGY_ICONS = [ClipboardCheck, Layers, ServerCog, Headphones];

export function ServicesPage({ onRequestConsultation }: ServicesPageProps) {
  const [activeTrack, setActiveTrack] = useState<'All Services' | ServiceTrack>('All Services');
  const [openFaqIds, setOpenFaqIds] = useState<Record<string, boolean>>({});

  const visibleServices =
    activeTrack === 'All Services'
      ? SERVICES
      : SERVICES.filter((service) => service.track === activeTrack);

  const toggleFaq = (serviceId: string) => {
    setOpenFaqIds((prev) => ({
      ...prev,
      [serviceId]: !prev[serviceId],
    }));
  };

  return (
    <div className="animate-page-enter">
      {/* Page Hero — Full-bleed softly faded operations background */}
      <section className="relative overflow-hidden bg-[#EEF5F1]">
        <img
          src={IMAGES.networkOperations}
          alt=""
          aria-hidden="true"
          referrerPolicy="no-referrer"
          loading="eager"
          decoding="async"
          className="pointer-events-none select-none absolute inset-0 h-full w-full object-cover object-[65%_center] sm:object-center"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#F8FAF9]/[0.96] via-[#F8FAF9]/[0.88] to-[#F8FAF9]/[0.74] lg:from-[#F8FAF9]/[0.96] lg:via-[#F8FAF9]/[0.84] lg:to-[#F8FAF9]/[0.44]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#F8FAF9]/65 via-transparent to-[#F8FAF9]"
        />

        <div className="relative z-10 mx-auto max-w-7xl 2xl:max-w-[1440px] px-4 pb-10 pt-7 sm:px-8 sm:pb-12 sm:pt-10 lg:px-10 lg:pt-14 lg:pb-14 xl:px-12 xl:pt-20 xl:pb-18">
          <div className="max-w-2xl xl:max-w-[44rem] space-y-5 sm:space-y-6">
            <div className="space-y-3 sm:space-y-4">
              <p className="animate-hero-stagger-1 inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#057A55]">
                <Wrench className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Green IT Corporate Services · Advisory, Telemetry &amp; 24/7 QRT</span>
              </p>
              <h1 className="animate-hero-stagger-2 font-display text-[clamp(1.85rem,4.2vw,3.35rem)] font-bold leading-[1.1] tracking-tight text-[#0E1714]">
                Guaranteed corporate IT services engineered for measurable accountability.
              </h1>
              <p className="animate-hero-stagger-3 max-w-xl text-sm leading-relaxed text-[#2F4039] sm:text-base lg:text-[17px]">
                From SWOT, TCO &amp; ROI advisory and baseline infrastructure audits to 24/7 visible network monitoring, single-contract Annual Maintenance Services (AMS), corporate training, and resident engineering across Nepal.
              </p>
            </div>

            <div className="animate-hero-stagger-3 flex flex-col items-stretch gap-3 pt-1 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
              <button
                type="button"
                onClick={() => onRequestConsultation('Annual Maintenance Services (AMS) & QRT')}
                className="inline-flex min-h-[46px] w-full sm:w-auto items-center justify-center gap-2 rounded-lg bg-[#057A55] px-6 py-3 text-sm font-semibold text-white shadow-[0_10px_24px_-10px_rgba(5,122,85,0.65)] transition-all hover:-translate-y-0.5 hover:bg-[#046C4E] cursor-pointer"
              >
                Request Service &amp; AMS Proposal
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
              <a
                href="#service-catalog"
                className="inline-flex min-h-[44px] items-center justify-center sm:justify-start gap-1.5 text-sm font-semibold text-[#0E1714] underline decoration-[#057A55]/50 underline-offset-4 transition-colors hover:text-[#057A55]"
              >
                Explore 6 Service Disciplines ↓
              </a>
            </div>
          </div>

          {/* Desktop-only 4-Metric Proof Strip (hidden on all phone & tablet portrait/landscape views) */}
          <div className="hidden xl:grid mt-12 gap-px overflow-hidden rounded-2xl border border-[#D4E0DA]/90 bg-[#D4E0DA]/80 xl:grid-cols-4">
            {DELIVERY_METRICS.map((item) => (
              <div key={item.label} className="bg-white/95 px-6 py-4">
                <p className="font-mono text-xl font-semibold tabular-nums text-[#057A55]">
                  {item.value}
                </p>
                <p className="mt-0.5 text-xs font-semibold text-[#2F3E38]">
                  {item.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Filterable 6 Specialized Green IT Service Offerings */}
      <section
        id="service-catalog"
        aria-labelledby="service-catalog-heading"
        className="border-t border-[#E2E8E5] py-14 sm:py-16 lg:py-20"
      >
        <div className="mx-auto max-w-7xl 2xl:max-w-[1440px] px-5 sm:px-8 lg:px-10 xl:px-12">
          <div className="space-y-6">
            <div className="max-w-2xl space-y-2.5">
              <p className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#057A55]">
                <Headphones className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Green IT Service Catalog</span>
              </p>
              <h2
                id="service-catalog-heading"
                className="font-display text-3xl font-bold tracking-tight text-[#0E1714] sm:text-4xl"
              >
                Six specialized enterprise IT service disciplines
              </h2>
            </div>

            {/* Clean Single-Row Track Filter */}
            <div
              role="group"
              aria-label="Filter Green IT services by track"
              className="inline-flex flex-wrap items-center gap-1 rounded-xl bg-[#E9F0EC] p-1"
            >
              {SERVICE_TRACK_FILTERS.map((track) => {
                const active = activeTrack === track;
                const label = track === 'All Services' ? `All Services (${SERVICES.length})` : track;
                return (
                  <button
                    key={track}
                    type="button"
                    onClick={() => setActiveTrack(track)}
                    aria-pressed={active}
                    className={`rounded-lg px-3.5 py-2 text-xs font-semibold transition-all whitespace-nowrap cursor-pointer ${
                      active
                        ? 'bg-white text-[#0E1714] shadow-xs'
                        : 'text-[#4A5B54] hover:text-[#0E1714]'
                    }`}
                  >
                    {label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {visibleServices.map((service) => {
              const faqsOpen = Boolean(openFaqIds[service.id]);
              return (
                <article
                  key={service.id}
                  className="card-interactive group flex flex-col justify-between rounded-2xl border border-[#DCE5E0] bg-white p-6 sm:p-8 hover:border-[#057A55]/45 animate-panel-fade"
                >
                  <div className="space-y-5">
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex items-center gap-3.5">
                        <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#E6F4EE] text-[#057A55] transition-colors duration-200 group-hover:bg-[#057A55] group-hover:text-white">
                          <ServiceIcon name={service.icon} className="h-5 w-5" />
                        </span>
                        <div>
                          <p className="font-mono text-xs font-semibold text-[#057A55]">
                            {service.number} · {service.track}
                          </p>
                          <p className="mt-0.5 text-xs text-[#5E7068]">
                            {service.responseCommitment}
                          </p>
                        </div>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <h3 className="font-display text-xl font-bold text-[#0E1714] sm:text-2xl">
                        {service.title}
                      </h3>
                      <p className="text-sm leading-relaxed text-[#4A5B54]">
                        {service.detail}
                      </p>
                    </div>

                    <div className="border-t border-[#EDF2EF] pt-4">
                      <p className="text-xs font-semibold uppercase tracking-wide text-[#5E7068]">
                        Included Deliverables
                      </p>
                      <ul className="mt-2.5 space-y-2 text-sm text-[#23322C]">
                        {service.deliverables.map((item) => (
                          <li key={item} className="flex items-start gap-2.5 leading-snug">
                            <Check
                              className="mt-0.5 h-4 w-4 shrink-0 text-[#057A55]"
                              aria-hidden="true"
                            />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Expandable Service FAQs */}
                    <div className="border-t border-[#EDF2EF] pt-4">
                      <button
                        type="button"
                        onClick={() => toggleFaq(service.id)}
                        aria-expanded={faqsOpen}
                        className="flex w-full items-center justify-between gap-2 text-left text-xs font-semibold text-[#23322C] transition-colors hover:text-[#057A55] cursor-pointer"
                      >
                        <span className="inline-flex items-center gap-1.5">
                          <HelpCircle className="h-3.5 w-3.5 text-[#057A55]" aria-hidden="true" />
                          Service FAQs ({service.faqs.length})
                        </span>
                        <ChevronDown
                          className={`h-4 w-4 text-[#5E7068] transition-transform duration-200 ${
                            faqsOpen ? 'rotate-180 text-[#057A55]' : ''
                          }`}
                          aria-hidden="true"
                        />
                      </button>

                      {faqsOpen && (
                        <div className="mt-3 space-y-3 rounded-xl border border-[#E2E8E5] bg-[#F8FAF9] p-4 animate-panel-fade">
                          {service.faqs.map((faq) => (
                            <div key={faq.question} className="space-y-1">
                              <p className="text-xs font-bold text-[#0E1714]">
                                {faq.question}
                              </p>
                              <p className="text-xs leading-relaxed text-[#4A5B54]">
                                {faq.answer}
                              </p>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="mt-6 border-t border-[#F1F5F3] pt-4">
                    <button
                      type="button"
                      onClick={() => onRequestConsultation(service.title)}
                      className="inline-flex min-h-[42px] w-full sm:w-auto items-center justify-center gap-2 rounded-lg bg-[#057A55] px-4 py-2.5 text-center text-xs font-semibold leading-snug text-white transition-colors hover:bg-[#046C4E] cursor-pointer"
                    >
                      <span>Inquire About {service.title}</span>
                      <ArrowRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4-Step Delivery Cadence */}
      <Reveal>
        <section
          aria-labelledby="delivery-methodology-heading"
          className="border-t border-[#E2E8E5] bg-white py-20"
        >
          <div className="mx-auto max-w-7xl 2xl:max-w-[1440px] px-5 sm:px-8 lg:px-10 xl:px-12">
            <div className="max-w-2xl space-y-2.5">
              <p className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#057A55]">
                <Workflow className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Disciplined Execution</span>
              </p>
              <h2
                id="delivery-methodology-heading"
                className="font-display text-3xl font-bold tracking-tight text-[#0E1714]"
              >
                Clear, predictable service delivery — zero guesswork
              </h2>
              <p className="text-sm leading-relaxed text-[#4A5B54]">
                Every engagement follows a transparent four-step engineering sequence from initial baseline survey through ongoing QRT protection and monthly scientific reporting.
              </p>
            </div>

            <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {SERVICE_DELIVERY_STEPS.map((item, idx) => {
                const Icon = METHODOLOGY_ICONS[idx % METHODOLOGY_ICONS.length];
                return (
                  <div
                    key={item.step}
                    className="card-interactive rounded-2xl border border-[#DCE5E0] bg-[#F8FAF9] p-6 space-y-4"
                  >
                    <div className="flex items-center justify-between">
                      <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#E6F4EE] text-[#057A55]">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <span className="font-mono text-sm font-semibold text-[#057A55]">
                        {item.step}.
                      </span>
                    </div>
                    <h3 className="font-display text-lg font-bold text-[#0E1714]">
                      {item.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-[#4A5B54]">
                      {item.summary}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      </Reveal>

      {/* AMS & QRT Support Tiers */}
      <Reveal>
        <section
          aria-labelledby="ams-tiers-heading"
          className="border-t border-[#E2E8E5] bg-[#F8FAF9] py-20"
        >
          <div className="mx-auto max-w-7xl 2xl:max-w-[1440px] px-5 sm:px-8 lg:px-10 xl:px-12">
            <div className="max-w-2xl space-y-2.5">
              <p className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#057A55]">
                <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Annual Maintenance Services (AMS)</span>
              </p>
              <h2
                id="ams-tiers-heading"
                className="font-display text-3xl font-bold tracking-tight text-[#0E1714]"
              >
                Choose the maintenance SLA that fits your risk profile
              </h2>
              <p className="text-sm leading-relaxed text-[#4A5B54]">
                Every AMS agreement starts with a baseline inventory survey so coverage matches your exact compute, storage, network, and multi-branch footprint. Direct 24/7 QRT hotline:{' '}
                <span className="font-mono font-semibold text-[#057A55] tabular-nums">
                  {COMPANY_INFO.qrtMobile}
                </span>
                .
              </p>
            </div>

            <div className="mt-10 grid gap-6 lg:grid-cols-3">
              {SUPPORT_TIERS.map((tier) => (
                <article
                  key={tier.id}
                  className={`card-interactive flex flex-col justify-between rounded-2xl border p-6 sm:p-7 ${
                    tier.recommended
                      ? 'border-[#057A55] bg-[#F4FBF7]'
                      : 'border-[#DCE5E0] bg-white'
                  }`}
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between gap-2 text-xs">
                      <span className="text-[#5E7068]">{tier.audience}</span>
                      {tier.recommended && (
                        <span className="font-semibold text-[#057A55]">
                          Most Selected
                        </span>
                      )}
                    </div>

                    <h3 className="font-display text-2xl font-bold text-[#0E1714]">
                      {tier.name}
                    </h3>

                    <p className="font-mono text-xs font-semibold text-[#057A55]">
                      {tier.sla}
                    </p>

                    <ul className="space-y-2.5 border-t border-[#E2E8E5] pt-4 text-sm text-[#2F3E38]">
                      {tier.highlights.map((item) => (
                        <li key={item} className="flex items-start gap-2.5">
                          <Check
                            className="mt-0.5 h-4 w-4 shrink-0 text-[#057A55]"
                            aria-hidden="true"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-8">
                    <button
                      type="button"
                      onClick={() => onRequestConsultation(`${tier.name} Inquiry`)}
                      className={`inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg px-4 py-2.5 text-sm font-semibold transition-colors cursor-pointer ${
                        tier.recommended
                          ? 'bg-[#057A55] text-white hover:bg-[#046C4E]'
                          : 'border border-[#057A55] text-[#057A55] hover:bg-[#057A55]/10'
                      }`}
                    >
                      Request {tier.name} Quote
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      </Reveal>
    </div>
  );
}
