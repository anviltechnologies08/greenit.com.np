import { useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  Award,
  BarChart3,
  Check,
  ClipboardCheck,
  Cpu,
  Headphones,
  Layers,
  Leaf,
  Phone,
  ServerCog,
  ShieldCheck,
  Workflow,
  Zap,
} from 'lucide-react';
import {
  CASE_STUDIES,
  CLIENT_SECTORS,
  COMPANY_INFO,
  CORPORATE_IDENTITY,
  GREEN_COMPUTING_COMPARISON,
  HERO_BACKGROUND_SLIDES,
  HERO_METRICS,
  IMAGES,
  METHODOLOGY_STEPS,
  PARTNERS,
  SERVICES,
  SOLUTIONS,
  type PageKey,
} from '../data/greenItContent';
import { HeroBackgroundSlideshow } from '../components/HeroBackgroundSlideshow';
import { MediaFrame } from '../components/MediaFrame';
import { Reveal } from '../components/Reveal';
import { GreenRoiEstimator } from '../components/GreenRoiEstimator';
import { PartnerLogo } from '../components/PartnerLogo';
import {
  ClientSectorIcon,
  ServiceIcon,
  SolutionIcon,
} from '../components/SectionIcons';

interface HomePageProps {
  onNavigate: (page: PageKey) => void;
  onSelectSolution: (slug: string) => void;
  onRequestConsultation: (topic: string) => void;
}

const HERO_METRIC_ICONS = [Cpu, Award, ShieldCheck, Zap];
const METHODOLOGY_ICONS = [ClipboardCheck, BarChart3, ServerCog, Headphones];

export function HomePage({
  onNavigate,
  onSelectSolution,
  onRequestConsultation,
}: HomePageProps) {
  const [comparisonView, setComparisonView] = useState<'side-by-side' | 'green-focus'>('side-by-side');
  const [activeSolutionId, setActiveSolutionId] = useState<string>(SOLUTIONS[0].id);

  const activeSolution =
    SOLUTIONS.find((item) => item.id === activeSolutionId) ?? SOLUTIONS[0];

  return (
    <div className="animate-page-enter">
      {/* Hero Section — Full-bleed smoothly zooming & rotating architectural background */}
      <section className="relative overflow-hidden bg-[#EEF5F1]">
        {/* Randomized Rotating Hero Background with Smooth Ken Burns Zoom/Pan */}
        <HeroBackgroundSlideshow slides={HERO_BACKGROUND_SLIDES} />
        {/* Directional light-theme fade scrim: preserves crisp WCAG AA text contrast on left while revealing the sunlit glass architecture on right */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-[1] bg-gradient-to-r from-[#F8FAF9]/[0.96] via-[#F8FAF9]/[0.88] to-[#F8FAF9]/[0.70] lg:from-[#F8FAF9]/[0.96] lg:via-[#F8FAF9]/[0.84] lg:to-[#F8FAF9]/[0.32]"
        />
        {/* Soft top & bottom edge blend into header and partners band */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-[1] bg-gradient-to-b from-[#F8FAF9]/65 via-transparent to-[#F8FAF9]"
        />

        <div className="relative z-10 mx-auto max-w-7xl 2xl:max-w-[1440px] px-4 pb-10 pt-7 sm:px-8 sm:pb-12 sm:pt-10 lg:px-10 lg:pt-14 lg:pb-14 xl:px-12 xl:pt-20 xl:pb-16">
          <div className="max-w-2xl xl:max-w-[44rem] space-y-5 sm:space-y-6">
            <div className="space-y-3 sm:space-y-4">
              <p className="animate-hero-stagger-1 inline-flex items-start sm:items-center gap-2 text-xs sm:text-sm font-semibold text-[#057A55]">
                <Leaf className="mt-0.5 sm:mt-0 h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Kathmandu, Nepal · Vendor-Neutral Enterprise Systems Integrator</span>
              </p>
              <h1 className="animate-hero-stagger-2 font-display text-[clamp(1.85rem,4.5vw,3.5rem)] font-bold leading-[1.1] tracking-tight text-[#0E1714]">
                Sustainable IT infrastructure engineered for enterprise uptime.
              </h1>
              <p className="animate-hero-stagger-3 max-w-xl text-sm leading-relaxed text-[#2F4039] sm:text-base lg:text-[17px]">
                {COMPANY_INFO.mission} As an independent systems integrator, we architect multi-vendor server virtualization, high-density SAN/NAS storage, zero-client VDI, sovereign corporate messaging, resilient networks, and 24/7 Quick Response Team maintenance for Nepal’s banks and national enterprises.
              </p>
            </div>

            <div className="animate-hero-stagger-3 flex flex-col items-stretch gap-3 pt-1 sm:flex-row sm:flex-wrap sm:items-center sm:gap-5">
              <button
                type="button"
                onClick={() => onRequestConsultation('IT Consultation (SWOT, TCO & ROI)')}
                className="inline-flex min-h-[46px] w-full sm:w-auto items-center justify-center gap-2 rounded-lg bg-[#057A55] px-6 py-3 text-sm font-semibold text-white shadow-[0_10px_24px_-10px_rgba(5,122,85,0.65)] transition-all duration-150 hover:-translate-y-0.5 hover:bg-[#046C4E] whitespace-nowrap shrink-0 cursor-pointer"
              >
                Schedule IT Consultation
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={() => onNavigate('solutions')}
                className="inline-flex min-h-[44px] items-center justify-center sm:justify-start gap-1.5 text-sm font-semibold text-[#0E1714] underline decoration-[#057A55]/50 underline-offset-4 transition-colors hover:text-[#057A55] hover:decoration-[#057A55] whitespace-nowrap shrink-0 cursor-pointer"
              >
                Explore 10 Enterprise Solutions
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="animate-hero-stagger-3 flex flex-wrap items-center gap-x-5 gap-y-2 pt-1 text-xs font-semibold text-[#3C4F47]">
              <span className="inline-flex items-center gap-1.5">
                <Check className="h-3.5 w-3.5 shrink-0 text-[#057A55]" aria-hidden="true" />
                Vendor-Neutral Systems Integration
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Check className="h-3.5 w-3.5 shrink-0 text-[#057A55]" aria-hidden="true" />
                SWOT, TCO &amp; ROI Advisory
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Check className="h-3.5 w-3.5 shrink-0 text-[#057A55]" aria-hidden="true" />
                24/7 QRT Kathmandu Dispatch
              </span>
            </div>
          </div>

          {/* Desktop-only 4-column quantified metrics strip (hidden on all phone & tablet portrait/landscape views) */}
          <div className="hidden xl:grid mt-14 gap-px overflow-hidden rounded-2xl border border-[#D4E0DA]/90 bg-[#D4E0DA]/80 shadow-[0_18px_42px_-26px_rgba(14,23,20,0.22)] backdrop-blur-sm xl:grid-cols-4">
            {HERO_METRICS.map((metric, idx) => {
              const Icon = HERO_METRIC_ICONS[idx % HERO_METRIC_ICONS.length];
              return (
                <div
                  key={metric.label}
                  className="bg-white/95 p-6 transition-colors duration-200 hover:bg-white"
                >
                  <div className="flex items-center justify-between gap-3">
                    <p className="font-mono text-2xl font-semibold tabular-nums text-[#0E1714]">
                      {metric.value}
                    </p>
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#E6F4EE] text-[#057A55]">
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </span>
                  </div>
                  <p className="mt-2 text-sm font-semibold text-[#23322C]">
                    {metric.label}
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-[#5E7068]">
                    {metric.context}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Official Global Technology Partners Marquee & Logos */}
      <section
        aria-labelledby="partners-ribbon-heading"
        className="border-y border-[#E2E8E5] bg-white py-12"
      >
        <div className="mx-auto max-w-7xl 2xl:max-w-[1440px] px-5 sm:px-8 lg:px-10 xl:px-12">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#057A55]">
                <Award className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Technology Partners</span>
              </p>
              <h2
                id="partners-ribbon-heading"
                className="mt-1 font-display text-2xl font-bold tracking-tight text-[#0E1714]"
              >
                Multi-vendor integration across global enterprise technology platforms
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('about')}
              className="inline-flex items-center gap-1 text-sm font-semibold text-[#057A55] transition-colors hover:text-[#046C4E] whitespace-nowrap shrink-0 cursor-pointer"
            >
              Explore all 18 technology partners
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Continuous Smooth Partner Logo Marquee */}
        <div className="marquee-wrapper relative mt-6 sm:mt-8 overflow-hidden">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 z-10 w-10 bg-gradient-to-r from-white to-transparent sm:w-28"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 right-0 z-10 w-10 bg-gradient-to-l from-white to-transparent sm:w-28"
          />
          <div className="marquee-track flex items-center gap-3 sm:gap-4 py-2">
            {[...PARTNERS, ...PARTNERS].map((partner, index) => (
              <div
                key={`${partner.id}-${index}`}
                className="flex min-w-[178px] sm:min-w-[215px] flex-col justify-between rounded-xl border border-[#E2E8E5] bg-[#F8FAF9] px-4 py-3.5 sm:px-5 sm:py-4 transition-all duration-200 hover:border-[#057A55]/40 hover:bg-white hover:shadow-sm"
              >
                <PartnerLogo id={partner.id} className="h-6 sm:h-7" />
                <p className="mt-2 sm:mt-2.5 text-[11px] font-medium text-[#5E7068]">
                  {partner.category}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Complete Enterprise Solutions Portfolio — Executive Master-Detail Architecture Console */}
      <Reveal>
        <section
          aria-labelledby="capabilities-heading"
          className="py-14 sm:py-16 lg:py-20"
        >
          <div className="mx-auto max-w-7xl 2xl:max-w-[1440px] px-4 sm:px-8 lg:px-10 xl:px-12">
            <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
              <div className="max-w-2xl space-y-2.5">
                <p className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#057A55]">
                  <Layers className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Complete Enterprise Solutions Portfolio</span>
                </p>
                <h2
                  id="capabilities-heading"
                  className="font-display text-3xl font-bold tracking-tight text-[#0E1714] sm:text-4xl"
                >
                  Virtualization, enterprise storage, VDI, messaging, and cyber defense
                </h2>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('solutions')}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#057A55] transition-colors hover:text-[#046C4E] whitespace-nowrap shrink-0 cursor-pointer"
              >
                View all 10 individual solution briefs
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            {/* Unified 12-Column Interactive Solutions Showcase — Horizontal Tab Strip on Phone/Tablet, Left Rail on Desktop */}
            <div className="mt-8 sm:mt-10 overflow-hidden rounded-2xl border border-[#DCE5E0] bg-white shadow-[0_20px_48px_-32px_rgba(14,23,20,0.22)] lg:grid lg:grid-cols-12">
              {/* Navigation Rail: Compact horizontal scrollable chips on phone/tablet; indexed vertical rail on desktop */}
              <div
                role="tablist"
                aria-label="Enterprise infrastructure solutions"
                className="flex gap-2 overflow-x-auto border-b border-[#DCE5E0] bg-[#F7FAF8] p-3 sm:p-4 lg:col-span-5 lg:block lg:overflow-visible lg:divide-y lg:divide-[#E8EFEC] lg:border-b-0 lg:border-r lg:p-0"
              >
                {SOLUTIONS.map((solution) => {
                  const isActive = solution.id === activeSolution.id;
                  return (
                    <button
                      key={solution.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setActiveSolutionId(solution.id)}
                      className={`group flex shrink-0 items-center justify-between gap-2.5 rounded-xl border px-3.5 py-2.5 text-left transition-all cursor-pointer lg:w-full lg:rounded-none lg:border-0 lg:px-6 lg:py-3 ${
                        isActive
                          ? 'border-[#057A55] bg-white shadow-xs lg:shadow-[inset_3px_0_0_0_#057A55]'
                          : 'border-[#DCE5E0] bg-white/80 hover:border-[#057A55]/40 hover:bg-white lg:bg-transparent lg:hover:bg-white/70'
                      }`}
                    >
                      <div className="flex items-center gap-2.5 lg:gap-3 min-w-0">
                        <span
                          className={`flex h-8 w-8 lg:h-9 lg:w-9 shrink-0 items-center justify-center rounded-lg transition-colors ${
                            isActive
                              ? 'bg-[#057A55] text-white'
                              : 'bg-[#E6F4EE] text-[#057A55] group-hover:bg-[#057A55]/15'
                          }`}
                        >
                          <SolutionIcon name={solution.icon} className="h-4 w-4" />
                        </span>
                        <div className="min-w-0">
                          <p className="text-[10px] lg:text-[11px] font-medium text-[#5E7068] whitespace-nowrap">
                            <span className="font-mono font-semibold text-[#057A55]">
                              {solution.number}
                            </span>{' '}
                            <span className="hidden lg:inline">· {solution.category}</span>
                          </p>
                          <p
                            className={`whitespace-nowrap lg:truncate font-display text-xs sm:text-sm font-bold ${
                              isActive ? 'text-[#0E1714]' : 'text-[#23322C] group-hover:text-[#0E1714]'
                            }`}
                          >
                            {solution.title}
                          </p>
                        </div>
                      </div>
                      <ArrowRight
                        className={`hidden lg:block h-4 w-4 shrink-0 transition-transform ${
                          isActive
                            ? 'translate-x-0.5 text-[#057A55]'
                            : 'text-[#8FA099] group-hover:text-[#057A55]'
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                  );
                })}
              </div>

              {/* Right Executive Architecture Brief Panel */}
              <div
                key={activeSolution.id}
                role="tabpanel"
                className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-7 lg:p-10 animate-panel-fade"
              >
                <div className="space-y-6">
                  <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#EDF2EF] pb-5">
                    <div className="flex items-center gap-3">
                      <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#E6F4EE] text-[#057A55]">
                        <SolutionIcon name={activeSolution.icon} className="h-5 w-5" />
                      </span>
                      <div>
                        <p className="font-mono text-xs font-semibold text-[#057A55]">
                          SOLUTION {activeSolution.number} · {activeSolution.category.toUpperCase()}
                        </p>
                        <p className="mt-0.5 text-xs text-[#5E7068]">
                          {activeSolution.integrationLayers.join(' · ')}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <h3 className="font-display text-2xl font-bold tracking-tight text-[#0E1714] sm:text-3xl">
                      {activeSolution.title}
                    </h3>
                    <p className="text-sm font-semibold text-[#057A55]">
                      {activeSolution.tagline}
                    </p>
                    <p className="text-sm leading-relaxed text-[#3D4E47] sm:text-[15px]">
                      {activeSolution.summary}
                    </p>
                    <p className="text-sm leading-relaxed text-[#5E7068]">
                      {activeSolution.architecture}
                    </p>
                  </div>

                  {/* 3-Column Technical Specification Strip */}
                  <div className="grid gap-3 sm:grid-cols-3">
                    {activeSolution.specs.map((spec) => (
                      <div
                        key={spec.label}
                        className="rounded-xl border border-[#E2E8E5] bg-[#F8FAF9] px-4 py-3.5"
                      >
                        <p className="text-[11px] font-semibold uppercase tracking-wide text-[#5E7068]">
                          {spec.label}
                        </p>
                        <p className="mt-1 font-display text-xs font-bold leading-snug text-[#0E1714] sm:text-[13px]">
                          {spec.value}
                        </p>
                      </div>
                    ))}
                  </div>

                  {/* Enterprise Outcomes Checklist */}
                  <div className="space-y-2.5">
                    <p className="text-xs font-semibold uppercase tracking-wide text-[#5E7068]">
                      Measured Operational Outcomes
                    </p>
                    <ul className="space-y-2.5 text-sm text-[#23322C]">
                      {activeSolution.outcomes.map((outcome) => (
                        <li key={outcome} className="flex items-start gap-2.5 leading-snug">
                          <Check
                            className="mt-0.5 h-4 w-4 shrink-0 text-[#057A55]"
                            aria-hidden="true"
                          />
                          <span>{outcome}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Bottom Action Bar */}
                <div className="mt-7 flex flex-col gap-3 border-t border-[#EDF2EF] pt-5 sm:mt-8 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between sm:gap-4 sm:pt-6">
                  <button
                    type="button"
                    onClick={() => onSelectSolution(activeSolution.id)}
                    className="inline-flex min-h-[44px] w-full sm:w-auto items-center justify-center gap-2 rounded-lg bg-[#057A55] px-5 py-2.5 text-sm font-semibold text-white transition-all hover:bg-[#046C4E] cursor-pointer"
                  >
                    Open Detailed Brief &amp; Flow
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => onRequestConsultation(activeSolution.title)}
                    className="inline-flex items-center justify-center sm:justify-start gap-1.5 text-sm font-semibold text-[#057A55] transition-colors hover:text-[#046C4E] cursor-pointer"
                  >
                    Request sizing consultation
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>
      </Reveal>

      {/* Green Computing Philosophy: Less Input, Huge Output */}
      <Reveal>
        <section
          aria-labelledby="green-philosophy-heading"
          className="border-y border-[#E2E8E5] bg-white py-14 sm:py-16 lg:py-20"
        >
          <div className="mx-auto max-w-7xl 2xl:max-w-[1440px] px-4 sm:px-8 lg:px-10 xl:px-12">
            <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
              <div className="max-w-2xl space-y-2.5">
                <p className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#057A55]">
                  <Leaf className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>The Green Computing Concept · “{COMPANY_INFO.slogan}”</span>
                </p>
                <h2
                  id="green-philosophy-heading"
                  className="font-display text-3xl font-bold tracking-tight text-[#0E1714] sm:text-4xl"
                >
                  Less input, huge output — replacing wasteful legacy server rooms
                </h2>
                <p className="text-sm leading-relaxed text-[#4A5B54]">
                  {COMPANY_INFO.philosophy} See how Green IT’s vendor-neutral hypervisor consolidation, zero-client endpoints, and dynamic pooled storage compare against traditional single-application deployments.
                </p>
              </div>

              <div
                role="group"
                aria-label="Choose comparison layout"
                className="inline-flex items-center gap-1 self-start rounded-lg bg-[#EDF2EF] p-1"
              >
                <button
                  type="button"
                  onClick={() => setComparisonView('side-by-side')}
                  aria-pressed={comparisonView === 'side-by-side'}
                  className={`rounded-md px-3.5 py-2 text-xs font-semibold transition-all whitespace-nowrap cursor-pointer ${
                    comparisonView === 'side-by-side'
                      ? 'bg-white text-[#0E1714] shadow-xs'
                      : 'text-[#4A5B54] hover:text-[#0E1714]'
                  }`}
                >
                  Full Comparison
                </button>
                <button
                  type="button"
                  onClick={() => setComparisonView('green-focus')}
                  aria-pressed={comparisonView === 'green-focus'}
                  className={`rounded-md px-3.5 py-2 text-xs font-semibold transition-all whitespace-nowrap cursor-pointer ${
                    comparisonView === 'green-focus'
                      ? 'bg-white text-[#0E1714] shadow-xs'
                      : 'text-[#4A5B54] hover:text-[#0E1714]'
                  }`}
                >
                  Green IT Advantages
                </button>
              </div>
            </div>

            <div className="mt-8 overflow-hidden rounded-2xl border border-[#DCE5E0] bg-[#F8FAF9] animate-panel-fade">
              <div
                className={`hidden border-b border-[#DCE5E0] bg-[#EFF5F2] px-6 py-3.5 text-xs font-semibold text-[#2F3E38] sm:grid ${
                  comparisonView === 'side-by-side' ? 'sm:grid-cols-12' : 'sm:grid-cols-12'
                }`}
              >
                <span className="sm:col-span-4">Infrastructure Dimension</span>
                {comparisonView === 'side-by-side' && (
                  <span className="sm:col-span-4 text-[#5E7068]">Traditional Legacy Setup</span>
                )}
                <span
                  className={
                    comparisonView === 'side-by-side'
                      ? 'sm:col-span-4 text-[#057A55]'
                      : 'sm:col-span-8 text-[#057A55]'
                  }
                >
                  Green IT Solutions Architecture
                </span>
              </div>

              <div className="divide-y divide-[#E2E8E5]">
                {GREEN_COMPUTING_COMPARISON.map((row) => (
                  <div
                    key={row.metric}
                    className="grid gap-3 bg-white px-6 py-4 transition-colors hover:bg-[#F7FBF9] sm:grid-cols-12 sm:items-center sm:gap-4"
                  >
                    <p className="font-display text-sm font-bold text-[#0E1714] sm:col-span-4">
                      {row.metric}
                    </p>
                    {comparisonView === 'side-by-side' && (
                      <p className="text-sm text-[#5E7068] sm:col-span-4">
                        <span className="mr-1.5 text-xs font-semibold text-[#7A8B84] sm:hidden">
                          Traditional:
                        </span>
                        {row.traditional}
                      </p>
                    )}
                    <p
                      className={`flex items-start gap-2 text-sm font-medium text-[#0E1714] ${
                        comparisonView === 'side-by-side' ? 'sm:col-span-4' : 'sm:col-span-8'
                      }`}
                    >
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#057A55]" aria-hidden="true" />
                      <span>{row.greenIt}</span>
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      </Reveal>

      {/* Clients, Customers & Nepalese Enterprise Sectors + Proof of Impact */}
      <Reveal>
        <section
          aria-labelledby="clients-heading"
          className="bg-[#F2F6F4] py-20"
        >
          <div className="mx-auto max-w-7xl 2xl:max-w-[1440px] px-5 sm:px-8 lg:px-10 xl:px-12">
            <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
              <div className="max-w-2xl space-y-2.5">
                <p className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#057A55]">
                  <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Valued Clients &amp; National Enterprise Sectors</span>
                </p>
                <h2
                  id="clients-heading"
                  className="font-display text-3xl font-bold tracking-tight text-[#0E1714] sm:text-4xl"
                >
                  Trusted by Nepal’s renowned banks, energy firms, and national institutions
                </h2>
                <p className="text-sm leading-relaxed text-[#4A5B54]">
                  Green IT Solutions designs, deploys, and maintains confidential enterprise infrastructure across six high-uptime industries in Nepal.
                </p>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('customers')}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#057A55] transition-colors hover:text-[#046C4E] whitespace-nowrap shrink-0 cursor-pointer"
              >
                Explore Our Valued Customers
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            {/* 6 Enterprise Client Sectors */}
            <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {CLIENT_SECTORS.map((sector) => (
                <article
                  key={sector.id}
                  className="card-interactive flex flex-col justify-between rounded-2xl border border-[#DCE5E0] bg-white p-6"
                >
                  <div className="space-y-3.5">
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
                  </div>

                  <div className="mt-5 border-t border-[#EDF2EF] pt-3.5">
                    <p className="font-mono text-[11px] font-medium text-[#057A55]">
                      {sector.flagshipStack}
                    </p>
                  </div>
                </article>
              ))}
            </div>

            {/* Verified Enterprise Case Studies & Executive Testimonials */}
            <div className="mt-16">
              <div className="max-w-2xl space-y-2">
                <p className="text-xs font-semibold text-[#057A55]">
                  Measured Client Outcomes
                </p>
                <h3 className="font-display text-2xl font-bold tracking-tight text-[#0E1714] sm:text-3xl">
                  Verified reductions in power draw, licensing spend, and downtime
                </h3>
              </div>

              <div className="mt-8 grid gap-6 lg:grid-cols-3">
                {CASE_STUDIES.map((study) => (
                  <article
                    key={study.id}
                    className="card-interactive flex flex-col justify-between rounded-2xl border border-[#DCE5E0] bg-white p-6 sm:p-7"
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
                      <h4 className="font-display text-lg font-bold leading-snug text-[#0E1714]">
                        {study.headline}
                      </h4>
                      <p className="text-sm leading-relaxed text-[#4A5B54]">
                        {study.outcome}
                      </p>
                    </div>

                    <blockquote className="mt-6 border-t border-[#E2E8E5] pt-5">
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
          </div>
        </section>
      </Reveal>

      {/* Interactive Green ROI Estimator */}
      <Reveal>
        <GreenRoiEstimator onRequestConsultation={onRequestConsultation} />
      </Reveal>

      {/* 4-Step Delivery Methodology */}
      <Reveal>
        <section
          aria-labelledby="methodology-heading"
          className="border-b border-[#E2E8E5] bg-[#F8FAF9] py-20"
        >
          <div className="mx-auto max-w-7xl 2xl:max-w-[1440px] px-5 sm:px-8 lg:px-10 xl:px-12">
            <div className="max-w-2xl space-y-2.5">
              <p className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#057A55]">
                <Workflow className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Disciplined Delivery Process</span>
              </p>
              <h2
                id="methodology-heading"
                className="font-display text-3xl font-bold tracking-tight text-[#0E1714] sm:text-4xl"
              >
                From baseline infrastructure audit to 24/7 QRT protection
              </h2>
            </div>

            <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {METHODOLOGY_STEPS.map((item, idx) => {
                const Icon = METHODOLOGY_ICONS[idx % METHODOLOGY_ICONS.length];
                return (
                  <div
                    key={item.step}
                    className="card-interactive flex flex-col justify-between rounded-2xl border border-[#DCE5E0] bg-white p-6"
                  >
                    <div className="space-y-4">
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
                    <p className="mt-5 border-t border-[#EDF2EF] pt-3 text-xs font-medium text-[#2F3E38]">
                      {item.outputs}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      </Reveal>

      {/* Managed Services & Quick Response Team Preview */}
      <Reveal>
        <section
          aria-labelledby="services-preview-heading"
          className="bg-white py-20"
        >
          <div className="mx-auto max-w-7xl 2xl:max-w-[1440px] px-5 sm:px-8 lg:px-10 xl:px-12">
            <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
              <div className="lg:col-span-5 space-y-6">
                <div className="space-y-3">
                  <p className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#057A55]">
                    <Headphones className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Enterprise IT Services &amp; Quick Response Team</span>
                  </p>
                  <h2
                    id="services-preview-heading"
                    className="font-display text-3xl font-bold tracking-tight text-[#0E1714]"
                  >
                    Six guaranteed corporate IT services backed by 24/7 QRT
                  </h2>
                  <p className="text-sm leading-relaxed text-[#4A5B54]">
                    From SWOT, TCO &amp; ROI advisory and baseline surveys to 24/7 visible network monitoring, Annual Maintenance Services (AMS), corporate training, and resident engineering.
                  </p>
                </div>

                <MediaFrame
                  src={IMAGES.networkOperations}
                  alt="Green IT Solutions network monitoring and Quick Response Team engineering desk"
                  aspectClass="aspect-[4/3]"
                />

                <button
                  type="button"
                  onClick={() => onNavigate('services')}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#057A55] transition-colors hover:text-[#046C4E] cursor-pointer"
                >
                  Explore all Services, FAQs &amp; AMS Tiers
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>

              <div className="lg:col-span-7 divide-y divide-[#E2E8E5] border-y border-[#E2E8E5]">
                {SERVICES.map((service) => (
                  <div
                    key={service.id}
                    className="group flex flex-col gap-3 py-5 transition-colors sm:flex-row sm:items-center sm:justify-between sm:gap-6"
                  >
                    <div className="flex items-start gap-3.5">
                      <span className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#E6F4EE] text-[#057A55] transition-colors duration-200 group-hover:bg-[#057A55] group-hover:text-white">
                        <ServiceIcon name={service.icon} className="h-4 w-4" />
                      </span>
                      <div className="space-y-1">
                        <h3 className="font-display text-base font-bold text-[#0E1714] sm:text-lg">
                          <span className="mr-1.5 font-mono text-sm font-semibold text-[#057A55]">
                            {service.number}.
                          </span>
                          {service.title}
                        </h3>
                        <p className="text-sm leading-relaxed text-[#4A5B54]">
                          {service.shortDesc}
                        </p>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => onRequestConsultation(service.title)}
                      className="self-start pl-14 text-xs font-semibold text-[#057A55] hover:underline whitespace-nowrap shrink-0 sm:self-center sm:pl-0 cursor-pointer"
                    >
                      Inquire →
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      </Reveal>

      {/* Vision, Mission & Directors Leadership Preview */}
      <Reveal>
        <section
          aria-labelledby="home-vision-heading"
          className="border-t border-[#E2E8E5] bg-[#F8FAF9] py-14 sm:py-16 lg:py-20"
        >
          <div className="mx-auto max-w-7xl 2xl:max-w-[1440px] px-4 sm:px-8 lg:px-10 xl:px-12">
            <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
              <div className="max-w-2xl space-y-2.5">
                <p className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#057A55]">
                  <Leaf className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Our Purpose &amp; Leadership</span>
                </p>
                <h2
                  id="home-vision-heading"
                  className="font-display text-3xl font-bold tracking-tight text-[#0E1714] sm:text-4xl"
                >
                  Guided by global vision, equality, and green technology
                </h2>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('about')}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#057A55] transition-colors hover:text-[#046C4E] whitespace-nowrap shrink-0 cursor-pointer"
              >
                Core Values &amp; Message from Directors
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="mt-8 grid gap-6 md:grid-cols-2">
              <article className="rounded-2xl border border-[#DCE5E0] bg-white p-6 sm:p-7 space-y-2.5">
                <p className="text-xs font-semibold text-[#057A55]">Our Vision</p>
                <p className="text-sm leading-relaxed text-[#2F3E38] sm:text-[15px]">
                  {CORPORATE_IDENTITY.vision}
                </p>
              </article>
              <article className="rounded-2xl border border-[#DCE5E0] bg-white p-6 sm:p-7 space-y-2.5">
                <p className="text-xs font-semibold text-[#057A55]">Our Mission</p>
                <p className="text-sm leading-relaxed text-[#2F3E38] sm:text-[15px]">
                  {CORPORATE_IDENTITY.mission}
                </p>
              </article>
            </div>
          </div>
        </section>
      </Reveal>

      {/* Final Conversion CTA */}
      <Reveal>
        <section className="mx-auto max-w-7xl 2xl:max-w-[1440px] px-4 py-14 sm:px-8 sm:py-16 lg:px-10 lg:py-20 xl:px-12">
          <div className="flex flex-col gap-6 sm:gap-8 rounded-2xl border border-[#057A55]/20 bg-gradient-to-br from-[#EDF7F3] via-white to-[#F4FBF7] p-6 sm:p-10 lg:flex-row lg:items-center lg:justify-between lg:p-12">
            <div className="max-w-2xl space-y-3">
              <p className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#057A55]">
                <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Start an Architecture Conversation</span>
              </p>
              <h2 className="font-display text-2xl font-bold tracking-tight text-[#0E1714] sm:text-3xl">
                Ready to modernize your data center or renew your Annual Maintenance SLA?
              </h2>
              <p className="text-sm leading-relaxed text-[#4A5B54]">
                Speak directly with our Kathmandu engineering desk at{' '}
                <span className="font-mono tabular-nums font-semibold text-[#0E1714]">
                  {COMPANY_INFO.phones[0]}
                </span>{' '}
                or reach our 24/7 QRT hotline at{' '}
                <span className="font-mono tabular-nums font-semibold text-[#057A55]">
                  {COMPANY_INFO.qrtMobile}
                </span>
                .
              </p>
            </div>
            <div className="shrink-0">
              <button
                type="button"
                onClick={() => onRequestConsultation('Infrastructure Modernization & AMS')}
                className="inline-flex min-h-[46px] w-full sm:w-auto items-center justify-center gap-2 rounded-lg bg-[#057A55] px-6 py-3 text-sm font-semibold text-white shadow-[0_8px_20px_-10px_rgba(5,122,85,0.65)] transition-all duration-150 hover:-translate-y-0.5 hover:bg-[#046C4E] whitespace-nowrap cursor-pointer"
              >
                Request Proposal
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </section>
      </Reveal>
    </div>
  );
}
