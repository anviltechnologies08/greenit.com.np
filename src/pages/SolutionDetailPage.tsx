import { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  ChevronDown,
  HelpCircle,
  Layers,
  Phone,
  Workflow,
} from 'lucide-react';
import {
  COMPANY_INFO,
  SOLUTIONS,
  type SolutionItem,
} from '../data/greenItContent';
import { SolutionIcon } from '../components/SectionIcons';
import { SolutionFlowDiagram } from '../components/SolutionFlowDiagram';
import { Reveal } from '../components/Reveal';

interface SolutionDetailPageProps {
  solution: SolutionItem;
  onBackToSolutions: () => void;
  onSelectSolution: (slug: string) => void;
  onRequestConsultation: (topic: string) => void;
}

export function SolutionDetailPage({
  solution,
  onBackToSolutions,
  onSelectSolution,
  onRequestConsultation,
}: SolutionDetailPageProps) {
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);

  const currentIndex = SOLUTIONS.findIndex((item) => item.id === solution.id);
  const prevSolution =
    currentIndex > 0 ? SOLUTIONS[currentIndex - 1] : SOLUTIONS[SOLUTIONS.length - 1];
  const nextSolution =
    currentIndex < SOLUTIONS.length - 1 ? SOLUTIONS[currentIndex + 1] : SOLUTIONS[0];

  return (
    <div key={solution.id} className="animate-page-enter">
      {/* Individual Solution Hero — Unique Topic Faded Background */}
      <section className="relative overflow-hidden bg-[#EEF5F1]">
        <img
          src={solution.heroImage}
          alt=""
          aria-hidden="true"
          referrerPolicy="no-referrer"
          loading="eager"
          decoding="async"
          className="pointer-events-none select-none absolute inset-0 h-full w-full object-cover object-right sm:object-center"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#F8FAF9]/[0.96] via-[#F8FAF9]/[0.88] to-[#F8FAF9]/[0.72] lg:from-[#F8FAF9]/[0.95] lg:via-[#F8FAF9]/[0.82] lg:to-[#F8FAF9]/[0.40]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#F8FAF9]/60 via-transparent to-[#F8FAF9]"
        />

        <div className="relative z-10 mx-auto max-w-7xl 2xl:max-w-[1440px] px-4 pb-10 pt-7 sm:px-8 sm:pb-12 sm:pt-10 lg:px-10 lg:pb-16 lg:pt-12 xl:px-12">
          {/* Breadcrumb & Back Link */}
          <div className="flex flex-wrap items-center justify-between gap-2 sm:gap-4 pb-5 sm:pb-6">
            <button
              type="button"
              onClick={onBackToSolutions}
              className="inline-flex items-center gap-2 text-xs font-semibold text-[#057A55] transition-colors hover:text-[#046C4E] cursor-pointer"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              All 10 Enterprise Solutions
            </button>
            <p className="font-mono text-[11px] sm:text-xs text-[#5E7068]">
              Solutions / {solution.number} · {solution.title}
            </p>
          </div>

          <div className="grid gap-6 sm:gap-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8 space-y-3.5 sm:space-y-4">
              <div className="flex items-center gap-3">
                <span className="flex h-11 w-11 sm:h-12 sm:w-12 shrink-0 items-center justify-center rounded-xl bg-[#057A55] text-white shadow-xs">
                  <SolutionIcon name={solution.icon} className="h-5 w-5 sm:h-6 sm:w-6" />
                </span>
                <div className="min-w-0">
                  <p className="font-mono text-xs font-semibold text-[#057A55]">
                    SOLUTION {solution.number} · {solution.category.toUpperCase()}
                  </p>
                  <p className="text-xs font-medium text-[#4A5B54]">
                    {solution.integrationLayers.join(' · ')}
                  </p>
                </div>
              </div>

              <h1 className="animate-hero-stagger-2 font-display text-[clamp(1.85rem,4.2vw,3.25rem)] font-bold leading-[1.1] tracking-tight text-[#0E1714]">
                {solution.title}
              </h1>
              <p className="animate-hero-stagger-2 font-display text-base font-semibold text-[#057A55] sm:text-xl">
                {solution.tagline}
              </p>
              <p className="animate-hero-stagger-3 max-w-2xl text-sm sm:text-base leading-relaxed text-[#2F4039]">
                {solution.summary}
              </p>
            </div>

            <div className="lg:col-span-4 flex flex-col gap-2.5 sm:flex-row sm:items-center lg:flex-col lg:items-end">
              <button
                type="button"
                onClick={() => onRequestConsultation(solution.title)}
                className="inline-flex min-h-[46px] w-full sm:w-auto items-center justify-center gap-2 rounded-lg bg-[#057A55] px-5 py-3 text-center text-sm font-semibold leading-snug text-white shadow-[0_10px_24px_-10px_rgba(5,122,85,0.65)] transition-all hover:-translate-y-0.5 hover:bg-[#046C4E] cursor-pointer"
              >
                <span>Request {solution.title} Brief</span>
                <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </button>
              <p className="text-xs text-[#4A5B54]">
                Direct Kathmandu Desk:{' '}
                <span className="font-mono font-semibold tabular-nums text-[#0E1714]">
                  {COMPANY_INFO.phones[0]}
                </span>
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Animated Architecture Flow Diagram */}
      <section className="border-t border-[#E2E8E5] bg-[#F8FAF9] py-14">
        <div className="mx-auto max-w-7xl 2xl:max-w-[1440px] px-5 sm:px-8 lg:px-10 xl:px-12">
          <SolutionFlowDiagram solution={solution} />
        </div>
      </section>

      {/* Detailed Engineering Brief & Technical Specifications */}
      <Reveal>
        <section className="border-t border-[#E2E8E5] bg-white py-16">
          <div className="mx-auto max-w-7xl 2xl:max-w-[1440px] px-5 sm:px-8 lg:px-10 xl:px-12">
            <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
              {/* Left Narrative Brief */}
              <div className="lg:col-span-7 space-y-8">
                <div className="space-y-4">
                  <p className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#057A55]">
                    <Layers className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Detailed Solution Brief</span>
                  </p>
                  <h2 className="font-display text-2xl font-bold tracking-tight text-[#0E1714] sm:text-3xl">
                    Why enterprises choose Green IT for {solution.title}
                  </h2>
                  <div className="space-y-4 text-sm leading-relaxed text-[#3D4E47] sm:text-[15px]">
                    {solution.detailedBrief.map((paragraph) => (
                      <p key={paragraph}>{paragraph}</p>
                    ))}
                  </div>
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                  <div className="rounded-2xl border border-[#DCE5E0] bg-[#F8FAF9] p-6 space-y-2.5">
                    <h3 className="text-xs font-semibold uppercase tracking-wide text-[#5E7068]">
                      The Enterprise Challenge
                    </h3>
                    <p className="text-sm leading-relaxed text-[#2F3E38]">
                      {solution.challenge}
                    </p>
                  </div>
                  <div className="rounded-2xl border border-[#057A55]/25 bg-[#F4FBF7] p-6 space-y-2.5">
                    <h3 className="text-xs font-semibold uppercase tracking-wide text-[#057A55]">
                      Vendor-Neutral Architecture
                    </h3>
                    <p className="text-sm leading-relaxed text-[#23322C]">
                      {solution.architecture}
                    </p>
                  </div>
                </div>
              </div>

              {/* Right Reference Specs, Outcomes & Consultation Card */}
              <aside className="lg:col-span-5 space-y-6">
                <div className="rounded-2xl border border-[#DCE5E0] bg-[#F8FAF9] p-6 sm:p-7 space-y-6">
                  <div>
                    <h3 className="text-xs font-semibold uppercase tracking-wide text-[#5E7068]">
                      Reference Technical Specifications
                    </h3>
                    <dl className="mt-3 divide-y divide-[#E2E8E5] border-y border-[#E2E8E5] text-sm">
                      {solution.specs.map((spec) => (
                        <div
                          key={spec.label}
                          className="flex items-center justify-between gap-4 py-3"
                        >
                          <dt className="text-[#4A5B54]">{spec.label}</dt>
                          <dd className="text-right font-mono text-xs font-semibold tabular-nums text-[#0E1714]">
                            {spec.value}
                          </dd>
                        </div>
                      ))}
                    </dl>
                  </div>

                  <div>
                    <h3 className="text-xs font-semibold uppercase tracking-wide text-[#5E7068]">
                      Measured Business Outcomes
                    </h3>
                    <ul className="mt-3 space-y-2.5 text-sm text-[#23322C]">
                      {solution.outcomes.map((outcome) => (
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

                  <button
                    type="button"
                    onClick={() => onRequestConsultation(solution.title)}
                    className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg bg-[#057A55] px-5 py-2.5 text-center text-sm font-semibold leading-snug text-white transition-colors hover:bg-[#046C4E] cursor-pointer"
                  >
                    <span>Schedule {solution.title} Sizing Review</span>
                    <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                  </button>
                </div>
              </aside>
            </div>
          </div>
        </section>
      </Reveal>

      {/* 4-Phase Implementation Blueprint */}
      <Reveal>
        <section className="border-t border-[#E2E8E5] bg-[#F8FAF9] py-16">
          <div className="mx-auto max-w-7xl 2xl:max-w-[1440px] px-5 sm:px-8 lg:px-10 xl:px-12">
            <div className="max-w-2xl space-y-2">
              <p className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#057A55]">
                <Workflow className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Implementation Blueprint</span>
              </p>
              <h2 className="font-display text-2xl font-bold tracking-tight text-[#0E1714] sm:text-3xl">
                How we roll out {solution.title} with zero disruption
              </h2>
            </div>

            <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {solution.deploymentPhases.map((step) => (
                <div
                  key={step.phase}
                  className="rounded-2xl border border-[#DCE5E0] bg-white p-6 space-y-2.5"
                >
                  <p className="font-mono text-xs font-semibold text-[#057A55]">
                    {step.phase}
                  </p>
                  <h3 className="font-display text-base font-bold text-[#0E1714]">
                    {step.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-[#4A5B54]">
                    {step.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </Reveal>

      {/* Solution-Specific Technical FAQs */}
      <Reveal>
        <section className="border-t border-[#E2E8E5] bg-white py-16">
          <div className="mx-auto max-w-7xl 2xl:max-w-[1440px] px-5 sm:px-8 lg:px-10 xl:px-12">
            <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
              <div className="lg:col-span-5 space-y-3">
                <p className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#057A55]">
                  <HelpCircle className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Engineering FAQs</span>
                </p>
                <h2 className="font-display text-2xl font-bold tracking-tight text-[#0E1714] sm:text-3xl">
                  Common questions about {solution.title}
                </h2>
                <p className="text-sm leading-relaxed text-[#4A5B54]">
                  Need a custom SWOT, TCO, or architecture review for your Kathmandu headquarters or branches? Reach our engineering desk directly.
                </p>
                <p className="flex items-center gap-2 pt-2 text-xs font-semibold text-[#0E1714]">
                  <Phone className="h-3.5 w-3.5 text-[#057A55]" aria-hidden="true" />
                  <span className="font-mono tabular-nums">
                    {COMPANY_INFO.phones.join(' / ')} · QRT {COMPANY_INFO.qrtMobile}
                  </span>
                </p>
              </div>

              <div className="lg:col-span-7 space-y-3">
                {solution.faqs.map((faq, idx) => {
                  const isOpen = openFaqIdx === idx;
                  return (
                    <div
                      key={faq.question}
                      className="rounded-xl border border-[#DCE5E0] bg-[#F8FAF9] overflow-hidden"
                    >
                      <button
                        type="button"
                        onClick={() => setOpenFaqIdx(isOpen ? null : idx)}
                        aria-expanded={isOpen}
                        className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left font-display text-sm font-bold text-[#0E1714] hover:text-[#057A55] cursor-pointer sm:text-base"
                      >
                        <span>{faq.question}</span>
                        <ChevronDown
                          className={`h-4 w-4 shrink-0 text-[#5E7068] transition-transform duration-200 ${
                            isOpen ? 'rotate-180 text-[#057A55]' : ''
                          }`}
                          aria-hidden="true"
                        />
                      </button>
                      {isOpen && (
                        <div className="border-t border-[#E2E8E5] bg-white px-5 py-4 text-sm leading-relaxed text-[#4A5B54] animate-panel-fade">
                          {faq.answer}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </section>
      </Reveal>

      {/* Previous / Next & All 10 Solutions Navigator */}
      <section className="border-t border-[#E2E8E5] bg-[#F4F8F6] py-14">
        <div className="mx-auto max-w-7xl 2xl:max-w-[1440px] px-5 sm:px-8 lg:px-10 xl:px-12 space-y-8">
          <div className="grid gap-4 sm:grid-cols-2">
            <button
              type="button"
              onClick={() => onSelectSolution(prevSolution.id)}
              className="group flex items-center justify-between gap-4 rounded-xl border border-[#DCE5E0] bg-white p-5 text-left transition-all hover:border-[#057A55]/50 cursor-pointer"
            >
              <div className="flex items-center gap-3 min-w-0">
                <ArrowLeft
                  className="h-4 w-4 shrink-0 text-[#057A55] transition-transform group-hover:-translate-x-1"
                  aria-hidden="true"
                />
                <div className="min-w-0">
                  <p className="font-mono text-[11px] font-semibold text-[#5E7068]">
                    PREVIOUS · {prevSolution.number}
                  </p>
                  <p className="truncate font-display text-sm font-bold text-[#0E1714] group-hover:text-[#057A55]">
                    {prevSolution.title}
                  </p>
                </div>
              </div>
            </button>

            <button
              type="button"
              onClick={() => onSelectSolution(nextSolution.id)}
              className="group flex items-center justify-between gap-4 rounded-xl border border-[#DCE5E0] bg-white p-5 text-right transition-all hover:border-[#057A55]/50 cursor-pointer"
            >
              <div className="ml-auto flex items-center gap-3 min-w-0">
                <div className="min-w-0">
                  <p className="font-mono text-[11px] font-semibold text-[#5E7068]">
                    NEXT · {nextSolution.number}
                  </p>
                  <p className="truncate font-display text-sm font-bold text-[#0E1714] group-hover:text-[#057A55]">
                    {nextSolution.title}
                  </p>
                </div>
                <ArrowRight
                  className="h-4 w-4 shrink-0 text-[#057A55] transition-transform group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </div>
            </button>
          </div>

          {/* Compact Jump Bar to All 10 Solutions */}
          <div className="space-y-3">
            <p className="text-xs font-semibold text-[#5E7068]">
              Explore All 10 Enterprise Solutions
            </p>
            <div className="flex flex-wrap gap-2">
              {SOLUTIONS.map((item) => {
                const isCurrent = item.id === solution.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => onSelectSolution(item.id)}
                    aria-current={isCurrent ? 'page' : undefined}
                    className={`rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                      isCurrent
                        ? 'border-[#057A55] bg-[#057A55] text-white'
                        : 'border-[#DCE5E0] bg-white text-[#2F3E38] hover:border-[#057A55]/50 hover:text-[#057A55]'
                    }`}
                  >
                    <span className="mr-1 font-mono opacity-80">{item.number}.</span>
                    {item.title}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
