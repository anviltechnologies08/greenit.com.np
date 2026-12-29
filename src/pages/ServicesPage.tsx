import { ArrowRight, Check, Headphones, ShieldCheck, Wrench } from 'lucide-react';
import { IMAGES, SERVICES, SUPPORT_TIERS } from '../data/greenItContent';
import { Reveal } from '../components/Reveal';
import { ServiceIcon } from '../components/SectionIcons';

interface ServicesPageProps {
  onRequestConsultation: (topic: string) => void;
}

export function ServicesPage({ onRequestConsultation }: ServicesPageProps) {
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

        <div className="relative z-10 mx-auto max-w-7xl 2xl:max-w-[1440px] px-5 pb-16 pt-12 sm:px-8 sm:pt-16 lg:px-10 lg:pt-20 lg:pb-18 xl:px-12">
          <div className="max-w-2xl xl:max-w-[44rem] space-y-6">
            <div className="space-y-4">
              <p className="animate-hero-stagger-1 inline-flex items-center gap-1.5 text-sm font-semibold text-[#057A55]">
                <Wrench className="h-4 w-4" aria-hidden="true" />
                <span>Managed Services, Consulting & Maintenance</span>
              </p>
              <h1 className="animate-hero-stagger-2 font-display text-[clamp(2.1rem,3.4vw,3.35rem)] font-bold leading-[1.1] tracking-tight text-[#0E1714]">
                Reliable corporate IT services with accountable SLAs.
              </h1>
              <p className="animate-hero-stagger-3 max-w-xl text-base leading-relaxed text-[#2F4039] sm:text-[17px]">
                From SWOT, TCO & ROI consultation and baseline infrastructure surveys to visible LAN/WAN/VPN monitoring, Annual Maintenance Services (AMS), corporate training, and technical outsourcing—backed by our 24/7 Quick Response Team.
              </p>
            </div>

            <div className="animate-hero-stagger-3 pt-1">
              <button
                type="button"
                onClick={() => onRequestConsultation('Annual Maintenance Services (AMS)')}
                className="inline-flex min-h-[46px] items-center gap-2 rounded-lg bg-[#057A55] px-6 py-3 text-sm font-semibold text-white shadow-[0_10px_24px_-10px_rgba(5,122,85,0.65)] transition-all hover:-translate-y-0.5 hover:bg-[#046C4E] cursor-pointer"
              >
                Request AMS Proposal
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Six Services Detailed Grid */}
      <section className="border-t border-[#E2E8E5] py-16">
        <div className="mx-auto max-w-7xl 2xl:max-w-[1440px] px-5 sm:px-8 lg:px-10 xl:px-12">
          <div className="max-w-2xl space-y-2.5">
            <p className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#057A55]">
              <Headphones className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Service Portfolio</span>
            </p>
            <h2 className="font-display text-3xl font-bold tracking-tight text-[#0E1714]">
              Six specialized corporate IT disciplines
            </h2>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {SERVICES.map((service) => (
              <article
                key={service.id}
                className="card-interactive group flex flex-col justify-between rounded-2xl border border-[#DCE5E0] bg-white p-6 sm:p-7 hover:border-[#057A55]/45"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-4">
                    <div className="flex items-center gap-3">
                      <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#E6F4EE] text-[#057A55] transition-colors duration-200 group-hover:bg-[#057A55] group-hover:text-white">
                        <ServiceIcon name={service.icon} className="h-5 w-5" />
                      </span>
                      <span className="font-mono text-sm font-semibold text-[#057A55]">
                        {service.number}.
                      </span>
                    </div>
                    <span className="text-right text-xs text-[#5E7068]">
                      {service.responseCommitment}
                    </span>
                  </div>

                  <h3 className="font-display text-xl font-bold text-[#0E1714] sm:text-2xl">
                    {service.title}
                  </h3>

                  <p className="text-sm leading-relaxed text-[#4A5B54]">
                    {service.detail}
                  </p>

                  <div className="border-t border-[#EDF2EF] pt-4">
                    <p className="text-xs font-semibold text-[#5E7068]">
                      Included Deliverables
                    </p>
                    <ul className="mt-2.5 space-y-2 text-sm text-[#2F3E38]">
                      {service.deliverables.map((item) => (
                        <li key={item} className="flex items-start gap-2">
                          <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#057A55]" aria-hidden="true" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="mt-6 border-t border-[#F1F5F3] pt-4">
                  <button
                    type="button"
                    onClick={() => onRequestConsultation(service.title)}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#057A55] hover:text-[#046C4E] cursor-pointer"
                  >
                    Discuss {service.title}
                    <ArrowRight className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-1" aria-hidden="true" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* AMS & QRT Support Tiers */}
      <Reveal>
        <section
          aria-labelledby="ams-tiers-heading"
          className="border-t border-[#E2E8E5] bg-white py-20"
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
                Every AMS agreement starts with a baseline site inventory audit so coverage reflects your exact server, storage, network, and multi-branch footprint.
              </p>
            </div>

            <div className="mt-10 grid gap-6 lg:grid-cols-3">
              {SUPPORT_TIERS.map((tier) => (
                <article
                  key={tier.id}
                  className={`card-interactive flex flex-col justify-between rounded-2xl border p-6 sm:p-7 ${
                    tier.recommended
                      ? 'border-[#057A55] bg-[#F4FBF7]'
                      : 'border-[#DCE5E0] bg-[#F8FAF9]'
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
