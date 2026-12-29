import { useEffect, useState } from 'react';
import { ArrowRight, Pause, Play, Sparkles } from 'lucide-react';
import type { SolutionItem } from '../data/greenItContent';

interface SolutionFlowDiagramProps {
  solution: SolutionItem;
}

const NODE_X = [104, 408, 712, 1016];
const CONDUIT_SEGMENTS = [
  { id: 'seg-0', x1: 192, x2: 320, midX: 256 },
  { id: 'seg-1', x1: 496, x2: 624, midX: 560 },
  { id: 'seg-2', x1: 800, x2: 928, midX: 864 },
];

export function SolutionFlowDiagram({ solution }: SolutionFlowDiagramProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);

  useEffect(() => {
    setActiveIndex(0);
    setIsPlaying(true);
  }, [solution.id]);

  useEffect(() => {
    if (!isPlaying) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % solution.flowNodes.length);
    }, 2800);
    return () => window.clearInterval(timer);
  }, [isPlaying, solution.flowNodes.length]);

  const activeNode = solution.flowNodes[activeIndex] ?? solution.flowNodes[0];

  const handleSelectStage = (idx: number) => {
    setActiveIndex(idx);
    setIsPlaying(false);
  };

  return (
    <div className="overflow-hidden rounded-2xl border border-[#DCE5E0] bg-white shadow-[0_20px_48px_-32px_rgba(14,23,20,0.2)]">
      {/* Header Bar */}
      <div className="flex flex-col gap-3 border-b border-[#E2E8E5] bg-[#F7FAF8] px-6 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <div className="space-y-1">
          <p className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#057A55]">
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Interactive Architecture Flow</span>
          </p>
          <h2 className="font-display text-xl font-bold text-[#0E1714] sm:text-2xl">
            {solution.flowTitle}
          </h2>
          <p className="text-xs leading-relaxed text-[#4A5B54] sm:text-sm">
            {solution.flowSubtitle}
          </p>
        </div>

        <button
          type="button"
          onClick={() => setIsPlaying((prev) => !prev)}
          aria-pressed={isPlaying}
          className="inline-flex min-h-[38px] items-center gap-2 self-start rounded-lg border border-[#DCE5E0] bg-white px-3.5 py-2 text-xs font-semibold text-[#23322C] transition-colors hover:border-[#057A55]/50 hover:text-[#057A55] whitespace-nowrap shrink-0 sm:self-center cursor-pointer"
        >
          {isPlaying ? (
            <>
              <Pause className="h-3.5 w-3.5 text-[#057A55]" aria-hidden="true" />
              Pause Flow
            </>
          ) : (
            <>
              <Play className="h-3.5 w-3.5 text-[#057A55]" aria-hidden="true" />
              Auto-Play Flow
            </>
          )}
        </button>
      </div>

      {/* Desktop Animated SVG Flow Schematic */}
      <div className="hidden lg:block px-8 pt-8 pb-4">
        <svg
          viewBox="0 0 1120 202"
          className="h-auto w-full select-none"
          role="img"
          aria-label={`${solution.title} animated architecture flow diagram`}
        >
          <defs>
            <linearGradient id={`emeraldGrad-${solution.id}`} x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#057A55" />
              <stop offset="100%" stopColor="#10B981" />
            </linearGradient>
          </defs>

          {/* Animated Conduit Paths & Traveling Signal Particles */}
          {CONDUIT_SEGMENTS.map((seg, idx) => {
            const isSegmentActive = activeIndex === idx || activeIndex === idx + 1;
            const pathD = `M ${seg.x1} 96 L ${seg.x2 - 4} 96`;
            return (
              <g key={seg.id}>
                {/* Base Rail */}
                <line
                  x1={seg.x1}
                  y1={96}
                  x2={seg.x2 - 4}
                  y2={96}
                  stroke="#DDE7E2"
                  strokeWidth={4}
                  strokeLinecap="round"
                />
                {/* Animated Dashed Flow Line */}
                <line
                  x1={seg.x1}
                  y1={96}
                  x2={seg.x2 - 4}
                  y2={96}
                  stroke={isSegmentActive ? '#057A55' : '#6DB89C'}
                  strokeWidth={isSegmentActive ? 3 : 2}
                  strokeLinecap="round"
                  className={isPlaying ? 'animate-flow-line' : ''}
                />
                {/* Traveling Data Packet Dot */}
                {isPlaying && (
                  <circle
                    r={isSegmentActive ? 5 : 3.5}
                    fill="#057A55"
                    opacity={isSegmentActive ? 1 : 0.7}
                  >
                    <animateMotion
                      dur={isSegmentActive ? '1.5s' : '2.4s'}
                      repeatCount="indefinite"
                      path={pathD}
                    />
                  </circle>
                )}
                {/* Arrowhead */}
                <polygon
                  points={`${seg.x2 - 8},90 ${seg.x2},96 ${seg.x2 - 8},102`}
                  fill={isSegmentActive ? '#057A55' : '#85A396'}
                />
                {/* Signal Label above conduit */}
                <text
                  x={seg.midX}
                  y={76}
                  textAnchor="middle"
                  fontSize={9.5}
                  fontWeight={600}
                  letterSpacing="-0.02em"
                  fill="#4A5B54"
                  style={{ fontFamily: 'var(--font-mono)' }}
                >
                  {solution.flowNodes[idx].signalLabel}
                </text>
              </g>
            );
          })}

          {/* 4 Interactive Architecture Nodes */}
          {solution.flowNodes.map((node, idx) => {
            const cx = NODE_X[idx];
            const isActive = idx === activeIndex;
            const isCompleted = idx < activeIndex;
            return (
              <g
                key={node.code}
                onClick={() => handleSelectStage(idx)}
                className="cursor-pointer"
                role="button"
                tabIndex={0}
                aria-label={`Inspect stage ${idx + 1}: ${node.label}`}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    handleSelectStage(idx);
                  }
                }}
              >
                {/* Pulsing outer glow ring on active node */}
                {isActive && (
                  <rect
                    x={cx - 88}
                    y={24}
                    width={176}
                    height={142}
                    rx={18}
                    fill="none"
                    stroke="#057A55"
                    strokeWidth={2}
                    opacity={0.35}
                    className="animate-node-pulse"
                  />
                )}

                {/* Node Card Frame */}
                <rect
                  x={cx - 84}
                  y={28}
                  width={168}
                  height={134}
                  rx={14}
                  fill={isActive ? '#F0FAF5' : '#FFFFFF'}
                  stroke={isActive ? '#057A55' : isCompleted ? '#7FC2A9' : '#D5E0DB'}
                  strokeWidth={isActive ? 2 : 1.5}
                />

                {/* Top Accent Bar */}
                <rect
                  x={cx - 84}
                  y={28}
                  width={168}
                  height={6}
                  rx={3}
                  fill={
                    isActive
                      ? `url(#emeraldGrad-${solution.id})`
                      : isCompleted
                        ? '#A6DAC6'
                        : '#E5ECE8'
                  }
                />

                {/* Stage Code */}
                <text
                  x={cx}
                  y={58}
                  textAnchor="middle"
                  fontSize={10.5}
                  fontWeight={isActive ? 700 : 600}
                  fill={isActive ? '#057A55' : '#5E7068'}
                  style={{ fontFamily: 'var(--font-mono)' }}
                >
                  {node.code}
                </text>

                {/* Primary Node Title */}
                <text
                  x={cx}
                  y={86}
                  textAnchor="middle"
                  fontSize={14}
                  fontWeight={700}
                  fill="#0E1714"
                  style={{ fontFamily: 'var(--font-display)' }}
                >
                  {node.label}
                </text>

                {/* Sublabel */}
                <text
                  x={cx}
                  y={107}
                  textAnchor="middle"
                  fontSize={11}
                  fill="#4A5B54"
                  style={{ fontFamily: 'var(--font-sans)' }}
                >
                  {node.sublabel}
                </text>

                {/* Metric Readout Box */}
                <rect
                  x={cx - 68}
                  y={122}
                  width={136}
                  height={28}
                  rx={7}
                  fill={isActive ? '#057A55' : '#EFF5F2'}
                />
                <text
                  x={cx}
                  y={140}
                  textAnchor="middle"
                  fontSize={10.5}
                  fontWeight={600}
                  fill={isActive ? '#FFFFFF' : '#057A55'}
                  style={{ fontFamily: 'var(--font-mono)' }}
                >
                  {node.metric}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      {/* Tablet & Mobile Stepper Flow */}
      <div className="grid gap-3 px-6 pt-6 pb-2 sm:grid-cols-2 lg:hidden">
        {solution.flowNodes.map((node, idx) => {
          const isActive = idx === activeIndex;
          return (
            <button
              key={node.code}
              type="button"
              onClick={() => handleSelectStage(idx)}
              className={`flex flex-col justify-between rounded-xl border p-4 text-left transition-all cursor-pointer ${
                isActive
                  ? 'border-[#057A55] bg-[#F0FAF5]'
                  : 'border-[#DCE5E0] bg-white hover:border-[#057A55]/40'
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-[11px] font-semibold text-[#057A55]">
                  {node.code}
                </span>
                <span className="font-mono text-[10px] font-semibold text-[#5E7068]">
                  {node.metric}
                </span>
              </div>
              <p className="mt-2 font-display text-sm font-bold text-[#0E1714]">
                {node.label}
              </p>
              <p className="mt-0.5 text-xs text-[#4A5B54]">{node.sublabel}</p>
            </button>
          );
        })}
      </div>

      {/* Active Stage Inspection Footer */}
      <div className="border-t border-[#E2E8E5] bg-[#F8FAF9] px-6 py-5 sm:px-8">
        <div
          key={`${solution.id}-${activeIndex}`}
          className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between animate-panel-fade"
        >
          <div className="space-y-1 max-w-3xl">
            <div className="flex flex-wrap items-center gap-2 text-xs">
              <span className="font-mono font-bold text-[#057A55]">
                ACTIVE STAGE {activeIndex + 1} / {solution.flowNodes.length}
              </span>
              <span aria-hidden="true" className="text-[#9AB0A6]">·</span>
              <span className="font-display font-bold text-[#0E1714]">
                {activeNode.label}
              </span>
              <span aria-hidden="true" className="text-[#9AB0A6]">·</span>
              <span className="font-mono font-semibold text-[#057A55]">
                {activeNode.metric}
              </span>
            </div>
            <p className="text-sm leading-relaxed text-[#3D4E47]">
              {activeNode.detail}
            </p>
          </div>

          <button
            type="button"
            onClick={() => handleSelectStage((activeIndex + 1) % solution.flowNodes.length)}
            className="inline-flex min-h-[38px] items-center gap-1.5 self-start rounded-lg bg-[#057A55] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#046C4E] whitespace-nowrap shrink-0 sm:self-center cursor-pointer"
          >
            Next Stage
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
}
