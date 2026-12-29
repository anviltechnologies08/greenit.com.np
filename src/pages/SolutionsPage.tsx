import { useState } from 'react';
import {
  ArrowRight,
  HardDrive,
  Layers,
  MailCheck,
  Sparkles,
} from 'lucide-react';
import { IMAGES, SOLUTIONS } from '../data/greenItContent';
import { filterByCategory } from '../utils/siteLogic';
import { Reveal } from '../components/Reveal';
import { SolutionIcon } from '../components/SectionIcons';

interface SolutionsPageProps {
  onSelectSolution: (slug: string) => void;
  onRequestConsultation: (topic: string) => void;
}

const SOLUTION_FILTERS = [
  'All',
  'Virtualization & VDI',
  'Storage & Continuity',
  'Email & Messaging',
  'Security & Identity',
  'Servers & Databases',
] as const;

export function SolutionsPage({
  onSelectSolution,
  onRequestConsultation,
}: SolutionsPageProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const visibleSolutions = filterByCategory(SOLUTIONS, selectedCategory, 'category');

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

        <div className="relative z-10 mx-auto max-w-7xl 2xl:max-w-[1440px] px-4 pb-10 pt-8 sm:px-8 sm:pb-14 sm:pt-12 lg:px-10 lg:pt-20 lg:pb-18 xl:px-12">
          <div className="max-w-2xl xl:max-w-[44rem] space-y-5 sm:space-y-6">
            <div className="space-y-3 sm:space-y-4">
              <p className="animate-hero-stagger-1 inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#057A55]">
                <Layers className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Enterprise Solutions · Show Simple, Go for Green</span>
              </p>
              <h1 className="animate-hero-stagger-2 font-display text-[clamp(1.85rem,4.2vw,3.35rem)] font-bold leading-[1.1] tracking-tight text-[#0E1714]">
                Complete enterprise IT solutions designed, planned, and integrated end-to-end.
              </h1>
              <p className="animate-hero-stagger-3 max-w-xl text-sm leading-relaxed text-[#2F4039] sm:text-base lg:text-[17px]">
                We deliver practical, vendor-neutral infrastructure solutions engineered to rejuvenate and scale your enterprise IT—spanning virtualization, database management, storage, business continuity, security, Active Directory, corporate email, email security, VDI, and servers.
              </p>
            </div>

            <div className="animate-hero-stagger-3 flex flex-wrap items-center gap-x-3 gap-y-1.5 pt-1 text-xs font-semibold text-[#3C4F47]">
              <span>10 Specialized Solutions</span>
              <span aria-hidden="true">·</span>
              <span>Interactive Architecture Flows</span>
              <span aria-hidden="true">·</span>
              <span>100% Vendor-Neutral Engineering</span>
            </div>
          </div>
        </div>
      </section>

      {/* Filter Bar & 10-Solution Catalog matching greenit.com.np/?q=solutions */}
      <section className="border-t border-[#E2E8E5] py-12 sm:py-16">
        <div className="mx-auto max-w-7xl 2xl:max-w-[1440px] px-5 sm:px-8 lg:px-10 xl:px-12">
          <div className="space-y-5">
            <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="text-xs font-semibold text-[#057A55]">
                  Select Any Solution for Detailed Brief &amp; Animated Architecture Flow
                </p>
                <h2 className="mt-1 font-display text-2xl font-bold tracking-tight text-[#0E1714] sm:text-3xl">
                  10 Enterprise Infrastructure Solutions
                </h2>
              </div>
              <p className="text-sm text-[#4A5B54]">
                Showing{' '}
                <span className="font-mono font-semibold tabular-nums text-[#0E1714]">
                  {visibleSolutions.length}
                </span>{' '}
                of {SOLUTIONS.length} solutions
              </p>
            </div>

            <div
              role="group"
              aria-label="Filter solutions by category"
              className="inline-flex flex-wrap items-center gap-1 rounded-xl bg-[#E9F0EC] p-1"
            >
              {SOLUTION_FILTERS.map((cat) => {
                const active = selectedCategory === cat;
                const label = cat === 'All' ? `All Solutions (${SOLUTIONS.length})` : cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setSelectedCategory(cat)}
                    aria-pressed={active}
                    className={`rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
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
            {visibleSolutions.map((solution) => (
              <article
                key={solution.id}
                className="card-interactive group relative overflow-hidden flex flex-col justify-between rounded-2xl border border-[#DCE5E0] bg-white p-6 sm:p-7 hover:border-[#057A55]/50 animate-panel-fade"
              >
                {/* Unique softly faded topic background — clipped cleanly so hover scaling never leaves a seam */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none select-none absolute inset-x-0 top-0 h-48 overflow-hidden"
                >
                  <img
                    src={solution.heroImage}
                    alt=""
                    referrerPolicy="no-referrer"
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover object-right opacity-40 transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-r from-white/[0.97] via-white/[0.84] to-white/[0.34]" />
                  <div className="absolute inset-0 bg-[linear-gradient(to_bottom,rgba(255,255,255,0.22)_0%,rgba(255,255,255,0.70)_62%,#FFFFFF_90%,#FFFFFF_100%)]" />
                </div>

                <div className="relative z-10 space-y-4">
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-center gap-3.5">
                      <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#E6F4EE]/95 text-[#057A55] backdrop-blur-[2px] transition-colors duration-200 group-hover:bg-[#057A55] group-hover:text-white">
                        <SolutionIcon name={solution.icon} className="h-5 w-5" />
                      </span>
                      <div>
                        <p className="font-mono text-xs font-semibold text-[#057A55]">
                          {solution.number} · {solution.category}
                        </p>
                        <p className="mt-0.5 text-[11px] text-[#4A5B54]">
                          {solution.integrationLayers.join(' · ')}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <h3 className="font-display text-xl font-bold text-[#0E1714] sm:text-2xl">
                      <button
                        type="button"
                        onClick={() => onSelectSolution(solution.id)}
                        className="text-left transition-colors group-hover:text-[#057A55] cursor-pointer"
                      >
                        {solution.title}
                      </button>
                    </h3>
                    <p className="text-sm font-medium text-[#057A55]">
                      {solution.tagline}
                    </p>
                  </div>

                  <p className="text-sm leading-relaxed text-[#4A5B54]">
                    {solution.summary}
                  </p>

                  {/* Mini 4-Stage Flow Preview Strip */}
                  <div className="rounded-xl border border-[#E8EFEC] bg-[#F8FAF9] px-4 py-3">
                    <p className="flex items-center gap-1.5 font-mono text-[10px] font-semibold uppercase tracking-wide text-[#057A55]">
                      <Sparkles className="h-3 w-3" aria-hidden="true" />
                      <span>Animated Flow Preview</span>
                    </p>
                    <p className="mt-1 text-xs font-medium text-[#2F3E38]">
                      {solution.flowNodes.map((n) => n.label).join(' → ')}
                    </p>
                  </div>
                </div>

                <div className="relative z-10 mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[#F1F5F3] pt-4">
                  <button
                    type="button"
                    onClick={() => onSelectSolution(solution.id)}
                    className="inline-flex min-h-[40px] items-center gap-2 rounded-lg bg-[#057A55] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#046C4E] cursor-pointer"
                  >
                    Read Detailed Brief &amp; Flow
                    <ArrowRight className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5" aria-hidden="true" />
                  </button>

                  <button
                    type="button"
                    onClick={() => onRequestConsultation(solution.title)}
                    className="text-xs font-semibold text-[#5E7068] transition-colors hover:text-[#057A55] cursor-pointer"
                  >
                    Request Quote →
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Dual Featured Architecture Highlights */}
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
                    Featured Architecture · High-Density Storage
                  </p>
                </div>
                <h2 className="font-display text-2xl font-bold tracking-tight text-[#0E1714]">
                  Ultradense dual-controller storage with dynamic disk pooling
                </h2>
                <p className="text-sm leading-relaxed text-[#4A5B54]">
                  Eliminate idle hot spares and slow RAID rebuild windows. Explore our animated storage architecture flow covering multipath SAN/NAS access, dynamic disk pooling, and encrypted remote site mirroring.
                </p>
                <button
                  type="button"
                  onClick={() => onSelectSolution('storage')}
                  className="inline-flex min-h-[42px] items-center gap-2 rounded-lg bg-[#057A55] px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#046C4E] cursor-pointer"
                >
                  Open Storage Architecture Page
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>

              <div className="rounded-2xl border border-[#DCE5E0] bg-[#F8FAF9] p-7 space-y-4">
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#E6F4EE] text-[#057A55]">
                    <MailCheck className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <p className="text-xs font-semibold text-[#057A55]">
                    Featured Architecture · Email &amp; Ransomware Defense
                  </p>
                </div>
                <h2 className="font-display text-2xl font-bold tracking-tight text-[#0E1714]">
                  Sovereign enterprise messaging paired with gateway defense
                </h2>
                <p className="text-sm leading-relaxed text-[#4A5B54]">
                  Cut 3-year messaging TCO while keeping corporate archives local and stopping ransomware attachments at the gateway. Inspect both our Email Solution and Email Security flows.
                </p>
                <div className="flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={() => onSelectSolution('email-solution')}
                    className="inline-flex min-h-[42px] items-center gap-2 rounded-lg bg-[#057A55] px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#046C4E] cursor-pointer"
                  >
                    Email Solution
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => onSelectSolution('email-security')}
                    className="inline-flex min-h-[42px] items-center gap-2 rounded-lg border border-[#057A55] bg-white px-4 py-2 text-sm font-semibold text-[#057A55] transition-colors hover:bg-[#057A55]/10 cursor-pointer"
                  >
                    Email Security Flow
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>
      </Reveal>
    </div>
  );
}
