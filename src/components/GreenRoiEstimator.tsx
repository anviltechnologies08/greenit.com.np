import { useState } from 'react';
import {
  ArrowRight,
  Calculator,
  Leaf,
  Mail,
  Server,
  TrendingDown,
  Zap,
} from 'lucide-react';
import { calculateGreenRoi, formatNumber } from '../utils/siteLogic';

interface GreenRoiEstimatorProps {
  onRequestConsultation: (topic: string) => void;
}

export function GreenRoiEstimator({ onRequestConsultation }: GreenRoiEstimatorProps) {
  const [physicalServers, setPhysicalServers] = useState(18);
  const [mailboxes, setMailboxes] = useState(250);

  const roi = calculateGreenRoi(physicalServers, mailboxes);

  return (
    <section
      aria-labelledby="roi-heading"
      className="border-y border-[#E2E8E5] bg-white py-14 sm:py-16 lg:py-20"
    >
      <div className="mx-auto max-w-7xl 2xl:max-w-[1440px] px-4 sm:px-8 lg:px-10 xl:px-12">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-start lg:gap-12">
          <div className="lg:col-span-5 space-y-6">
            <div className="space-y-3">
              <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#057A55]">
                <Calculator className="h-4 w-4" aria-hidden="true" />
                <span>Green Infrastructure ROI & TCO Estimator</span>
              </div>
              <h2
                id="roi-heading"
                className="font-display text-2xl font-bold tracking-tight text-[#0E1714] sm:text-3xl"
              >
                Model your consolidation & messaging savings
              </h2>
              <p className="text-sm leading-relaxed text-[#4A5B54]">
                Estimate how consolidating underutilized physical servers onto enterprise hypervisors (from 5–10% up to 95% utilization) and migrating growing teams to sovereign on-premises email reduces power draw and 3-year licensing spend.
              </p>
            </div>

            <div className="space-y-6 pt-2">
              <div className="space-y-2.5">
                <div className="flex items-center justify-between gap-4">
                  <label
                    htmlFor="roi-servers"
                    className="inline-flex items-center gap-2 text-sm font-medium text-[#0E1714]"
                  >
                    <Server className="h-4 w-4 text-[#057A55]" aria-hidden="true" />
                    Current physical servers
                  </label>
                  <span className="font-mono text-sm font-semibold tabular-nums text-[#057A55]">
                    {physicalServers} servers
                  </span>
                </div>
                <input
                  id="roi-servers"
                  type="range"
                  min={4}
                  max={60}
                  step={1}
                  value={physicalServers}
                  onChange={(e) => setPhysicalServers(Number(e.target.value))}
                  className="h-2 w-full cursor-pointer appearance-none rounded-lg bg-[#E2E8E5] accent-[#057A55]"
                />
                <div className="flex justify-between font-mono text-xs tabular-nums text-[#5E7068]">
                  <span>4</span>
                  <span>32</span>
                  <span>60</span>
                </div>
              </div>

              <div className="space-y-2.5">
                <div className="flex items-center justify-between gap-4">
                  <label
                    htmlFor="roi-mailboxes"
                    className="inline-flex items-center gap-2 text-sm font-medium text-[#0E1714]"
                  >
                    <Mail className="h-4 w-4 text-[#057A55]" aria-hidden="true" />
                    Corporate email users
                  </label>
                  <span className="font-mono text-sm font-semibold tabular-nums text-[#057A55]">
                    {mailboxes} mailboxes
                  </span>
                </div>
                <input
                  id="roi-mailboxes"
                  type="range"
                  min={50}
                  max={1000}
                  step={25}
                  value={mailboxes}
                  onChange={(e) => setMailboxes(Number(e.target.value))}
                  className="h-2 w-full cursor-pointer appearance-none rounded-lg bg-[#E2E8E5] accent-[#057A55]"
                />
                <div className="flex justify-between font-mono text-xs tabular-nums text-[#5E7068]">
                  <span>50</span>
                  <span>500</span>
                  <span>1,000</span>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div
              data-testid="roi-results"
              className="grid gap-px overflow-hidden rounded-2xl border border-[#DCE5E0] bg-[#DCE5E0] sm:grid-cols-2"
            >
              <div className="bg-[#F8FAF9] p-5 sm:p-6 transition-colors hover:bg-[#F1F7F4]">
                <div className="flex items-center justify-between">
                  <p className="text-xs font-medium text-[#5E7068]">
                    Target HA Cluster Footprint
                  </p>
                  <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#E6F4EE] text-[#057A55]">
                    <Server className="h-4 w-4" aria-hidden="true" />
                  </span>
                </div>
                <p className="mt-3 font-mono text-2xl sm:text-3xl font-semibold tabular-nums text-[#0E1714]">
                  {roi.consolidatedHosts} hosts
                </p>
                <p className="mt-1.5 text-xs text-[#4A5B54]">
                  Retires {roi.serversRetired} legacy physical boxes with N+1 failover
                </p>
              </div>

              <div className="bg-[#F8FAF9] p-5 sm:p-6 transition-colors hover:bg-[#F1F7F4]">
                <div className="flex items-center justify-between">
                  <p className="text-xs font-medium text-[#5E7068]">
                    Estimated Power & Cooling Saved
                  </p>
                  <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#E6F4EE] text-[#057A55]">
                    <Zap className="h-4 w-4" aria-hidden="true" />
                  </span>
                </div>
                <p className="mt-3 font-mono text-2xl sm:text-3xl font-semibold tabular-nums text-[#057A55]">
                  {formatNumber(roi.annualKwhSaved)} kWh
                </p>
                <p className="mt-1.5 text-xs text-[#4A5B54]">
                  Approx. NPR {formatNumber(roi.annualPowerCostSavedNpr)} / year at blended tariff
                </p>
              </div>

              <div className="bg-[#F8FAF9] p-5 sm:p-6 transition-colors hover:bg-[#F1F7F4]">
                <div className="flex items-center justify-between">
                  <p className="text-xs font-medium text-[#5E7068]">
                    Annual Carbon Footprint Reduced
                  </p>
                  <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#E6F4EE] text-[#057A55]">
                    <Leaf className="h-4 w-4" aria-hidden="true" />
                  </span>
                </div>
                <p className="mt-3 font-mono text-2xl sm:text-3xl font-semibold tabular-nums text-[#0E1714]">
                  {formatNumber(roi.annualCo2KgReduced)} kg
                </p>
                <p className="mt-1.5 text-xs text-[#4A5B54]">
                  CO₂ avoided across commercial grid & diesel backup load
                </p>
              </div>

              <div className="bg-[#F8FAF9] p-5 sm:p-6 transition-colors hover:bg-[#F1F7F4]">
                <div className="flex items-center justify-between">
                  <p className="text-xs font-medium text-[#5E7068]">
                    3-Year Sovereign Mail TCO Savings
                  </p>
                  <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#E6F4EE] text-[#057A55]">
                    <TrendingDown className="h-4 w-4" aria-hidden="true" />
                  </span>
                </div>
                <p className="mt-3 font-mono text-2xl sm:text-3xl font-semibold tabular-nums text-[#057A55]">
                  ${formatNumber(roi.messagingThreeYearSavingsUsd)}
                </p>
                <p className="mt-1.5 text-xs text-[#4A5B54]">
                  Compared against recurring per-seat cloud mail plans
                </p>
              </div>
            </div>

            <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-xs text-[#5E7068]">
                Indicative engineering estimates based on 7:1 server consolidation and N+1 HA sizing.
              </p>
              <button
                type="button"
                onClick={() => onRequestConsultation('Server Virtualization & Consolidation')}
                className="inline-flex min-h-[44px] w-full sm:w-auto items-center justify-center gap-2 rounded-lg bg-[#057A55] px-5 py-2.5 text-sm font-semibold text-white transition-all duration-150 hover:bg-[#046C4E] hover:shadow-sm whitespace-nowrap shrink-0 cursor-pointer"
              >
                Request SWOT & TCO Audit
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
