import { useState } from 'react';
import {
  ArrowRight,
  Check,
  ChevronDown,
  ChevronUp,
  HardDrive,
  Layers,
  MailCheck,
} from 'lucide-react';
import { IMAGES, SOLUTIONS } from '../data/greenItContent';
import { filterByCategory } from '../utils/siteLogic';
import { Reveal } from '../components/Reveal';
import { SolutionIcon } from '../components/SectionIcons';

interface SolutionsPageProps {
  onRequestConsultation: (topic: string) => void;
}

const SOLUTION_FILTERS = [
  'All',
  'Virtualization & VDI',
  'Storage & Continuity',
  'Email & Messaging',
  'Networking & Security',
  'Servers & Databases',
] as const;

export function SolutionsPage({ onRequestConsultation }: SolutionsPageProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>({
    virtualization: true,
    'netapp-storage': true,
  });

  const visibleSolutions = filterByCategory(SOLUTIONS, selectedCategory, 'category');

  const toggleExpand = (id: string) => {
    setExpandedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div className="animate-page-enter">
      {/* Page Hero — Full-bleed softly faded infrastructure background */}
      <section className="relative overflow-hidden bg-[#EEF5F1]">
        <img
          src={IMAGES.virtualizationInfra}
          alt=""
          aria-hidden="true"
          referrerPolicy="no-referrer"
          loading="eager"
          decoding="async"
          className="pointer-events-none select-none absolute inset-0 h-full w-full object-cover object-center"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#F8FAF9]/[0.96] via-[#F8FAF9]/[0.88] to-[#F8FAF9]/[0.74] lg:from-[#F8FAF9]/[0.96] lg:via-[#F8FAF9]/[0.84] lg:to-[#F8FAF9]/[0.46]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#F8FAF9]/65 via-transparent to-[#F8FAF9]"
        />

        <div className="relative z-10 mx-auto max-w-7xl 2xl:max-w-[1440px] px-5 pb-16 pt-12 sm:px-8 sm:pt-16 lg:px-10 lg:pt-20 lg:pb-18 xl:px-12">
          <div className="max-w-2xl xl:max-w-[44rem] space-y-6">
            <div className="space-y-4">
              <p className="animate-hero-stagger-1 inline-flex items-center gap-1.5 text-sm font-semibold text-[#057A55]">
                <Layers className="h-4 w-4" aria-hidden="true" />
                <span>Enterprise Solutions & Products</span>
              </p>
              <h1 className="animate-hero-stagger-2 font-display text-[clamp(2.1rem,3.4vw,3.35rem)] font-bold leading-[1.1] tracking-tight text-[#0E1714]">
                Infrastructure engineered for efficiency, sovereignty, and zero downtime.
              </h1>
              <p className="animate-hero-stagger-3 max-w-xl text-base leading-relaxed text-[#2F4039] sm:text-[17px]">
                We supply, integrate, and configure genuine hardware and software across VMware server virtualization, PanoLogic VDI, NetApp E-Series storage, local Microsoft Exchange, Neverfail BCP, Cisco networking, and enterprise databases.
              </p>
            </div>

            <div className="animate-hero-stagger-3 flex flex-wrap items-center gap-x-4 gap-y-2 pt-1 text-xs font-semibold text-[#3C4F47]">
              <span>VMware vSphere</span>
              <span aria-hidden="true">·</span>
              <span>NetApp E-Series DDP</span>
              <span aria-hidden="true">·</span>
              <span>PanoLogic VDI</span>
              <span aria-hidden="true">·</span>
              <span>MS Exchange DAG</span>
              <span aria-hidden="true">·</span>
              <span>Neverfail & Veeam</span>
            </div>
          </div>
        </div>
      </section>

      {/* Filter Bar & Solutions Catalog */}
      <section className="border-t border-[#E2E8E5] py-16">
        <div className="mx-auto max-w-7xl 2xl:max-w-[1440px] px-5 sm:px-8 lg:px-10 xl:px-12">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <p className="text-sm text-[#4A5B54]">
              Showing{' '}
              <span className="font-mono font-semibold tabular-nums text-[#0E1714]">
                {visibleSolutions.length}
              </span>{' '}
              enterprise {visibleSolutions.length === 1 ? 'solution' : 'solutions'}
            </p>

            <div
              role="group"
              aria-label="Filter solutions by category"
              className="flex flex-wrap items-center gap-1 rounded-lg bg-[#E9F0EC] p-1"
            >
              {SOLUTION_FILTERS.map((cat) => {
                const active = selectedCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setSelectedCategory(cat)}
                    aria-pressed={active}
                    className={`rounded-md px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      active
                        ? 'bg-white text-[#0E1714] shadow-xs'
                        : 'text-[#4A5B54] hover:text-[#0E1714]'
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-10 space-y-6">
            {visibleSolutions.map((solution) => {
              const isExpanded = Boolean(expandedIds[solution.id]);
              return (
                <article
                  key={solution.id}
                  className="rounded-2xl border border-[#DCE5E0] bg-white p-6 sm:p-8 transition-shadow duration-200 hover:shadow-sm animate-panel-fade"
                >
                  <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
                    <div className="flex items-start gap-4 max-w-3xl">
                      <span className="mt-0.5 flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#E6F4EE] text-[#057A55]">
                        <SolutionIcon name={solution.icon} className="h-6 w-6" />
                      </span>
                      <div className="space-y-2.5">
                        <div className="flex flex-wrap items-center gap-2 text-xs text-[#5E7068]">
                          <span className="font-mono font-semibold text-[#057A55]">
                            {solution.number}.
                          </span>
                          <span className="font-medium text-[#2F3E38]">{solution.category}</span>
                          <span aria-hidden="true">·</span>
                          <span>Partners: {solution.vendors.join(', ')}</span>
                        </div>

                        <h2 className="font-display text-2xl font-bold text-[#0E1714]">
                          {solution.title}
                        </h2>

                        <p className="text-sm leading-relaxed text-[#4A5B54]">
                          {solution.summary}
                        </p>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-3 shrink-0">
                      <button
                        type="button"
                        onClick={() => toggleExpand(solution.id)}
                        aria-expanded={isExpanded}
                        className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-[#DCE5E0] px-4 py-2 text-xs font-semibold text-[#2F3E38] transition-colors hover:border-[#057A55]/45 hover:text-[#057A55] whitespace-nowrap cursor-pointer"
                      >
                        {isExpanded ? 'Hide Technical Specs' : 'View Technical Specs'}
                        {isExpanded ? (
                          <ChevronUp className="h-3.5 w-3.5" aria-hidden="true" />
                        ) : (
                          <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
                        )}
                      </button>

                      <button
                        type="button"
                        onClick={() => onRequestConsultation(solution.title)}
                        className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg bg-[#057A55] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#046C4E] whitespace-nowrap cursor-pointer"
                      >
                        Request Architecture Review
                        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                    </div>
                  </div>

                  {isExpanded && (
                    <div className="mt-6 grid gap-8 border-t border-[#E2E8E5] pt-6 lg:grid-cols-12 animate-panel-fade">
                      <div className="lg:col-span-7 space-y-5">
                        <div>
                          <h3 className="text-xs font-semibold text-[#5E7068]">
                            Enterprise Challenge
                          </h3>
                          <p className="mt-1.5 text-sm leading-relaxed text-[#2F3E38]">
                            {solution.challenge}
                          </p>
                        </div>
                        <div>
                          <h3 className="text-xs font-semibold text-[#5E7068]">
                            Green IT Architecture
                          </h3>
                          <p className="mt-1.5 text-sm leading-relaxed text-[#2F3E38]">
                            {solution.architecture}
                          </p>
                        </div>
                      </div>

                      <div className="lg:col-span-5 space-y-5">
                        <div>
                          <h3 className="text-xs font-semibold text-[#5E7068]">
                            Reference Specifications
                          </h3>
                          <dl className="mt-2 divide-y divide-[#E2E8E5] border-y border-[#E2E8E5] text-sm">
                            {solution.specs.map((spec) => (
                              <div key={spec.label} className="flex items-center justify-between gap-4 py-2.5">
                                <dt className="text-[#4A5B54]">{spec.label}</dt>
                                <dd className="font-mono text-xs font-medium tabular-nums text-[#0E1714]">
                                  {spec.value}
                                </dd>
                              </div>
                            ))}
                          </dl>
                        </div>

                        <div>
                          <h3 className="text-xs font-semibold text-[#5E7068]">
                            Key Business Outcomes
                          </h3>
                          <ul className="mt-2 space-y-2 text-sm text-[#2F3E38]">
                            {solution.outcomes.map((outcome) => (
                              <li key={outcome} className="flex items-start gap-2">
                                <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#057A55]" aria-hidden="true" />
                                <span>{outcome}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Dual Featured Advisories: NetApp E-Series DDP & Local Microsoft Exchange */}
      <Reveal>
        <section className="border-t border-[#E2E8E5] bg-white py-16">
          <div className="mx-auto max-w-7xl 2xl:max-w-[1440px] px-5 sm:px-8 lg:px-10 xl:px-12">
            <div className="grid gap-6 lg:grid-cols-2">
              <div className="rounded-2xl border border-[#DCE5E0] bg-[#F8FAF9] p-7 space-y-4">
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#E6F4EE] text-[#057A55]">
                    <HardDrive className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <p className="text-xs font-semibold text-[#057A55]">
                    Featured Storage · NetApp E-Series
                  </p>
                </div>
                <h2 className="font-display text-2xl font-bold tracking-tight text-[#0E1714]">
                  Ultradense NetApp E2700 & E5600 with Dynamic Disk Pools
                </h2>
                <p className="text-sm leading-relaxed text-[#4A5B54]">
                  Eliminate idle hot spares and degraded RAID rebuild windows. NetApp Dynamic Disk Pools (DDP) paired with 60-drive 4U enclosures and SANtricity Remote Mirroring protect Oracle, MS SQL, and VMware workloads with far lower rack space and power consumption.
                </p>
                <button
                  type="button"
                  onClick={() => onRequestConsultation('Enterprise Storage (NetApp E-Series)')}
                  className="inline-flex min-h-[42px] items-center gap-2 rounded-lg bg-[#057A55] px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#046C4E] cursor-pointer"
                >
                  Request NetApp Sizing Brief
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>

              <div className="rounded-2xl border border-[#DCE5E0] bg-[#F8FAF9] p-7 space-y-4">
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#E6F4EE] text-[#057A55]">
                    <MailCheck className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <p className="text-xs font-semibold text-[#057A55]">
                    Featured Messaging · Microsoft Exchange Server
                  </p>
                </div>
                <h2 className="font-display text-2xl font-bold tracking-tight text-[#0E1714]">
                  Why growing Nepalese organizations adopt local MS Exchange
                </h2>
                <p className="text-sm leading-relaxed text-[#4A5B54]">
                  Per-seat SaaS subscriptions compound sharply at 150 to 500+ staff. A multi-database local Microsoft Exchange deployment delivers predictable multi-year TCO, LAN-speed collaboration, Active Directory governance, and dedicated anti-ransomware gateway defense.
                </p>
                <button
                  type="button"
                  onClick={() => onRequestConsultation('Microsoft Exchange & Email Security')}
                  className="inline-flex min-h-[42px] items-center gap-2 rounded-lg bg-[#057A55] px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#046C4E] cursor-pointer"
                >
                  Request Exchange TCO Comparison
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
