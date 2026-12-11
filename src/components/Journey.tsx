import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Compass } from 'lucide-react';
import { motion } from 'framer-motion';
import { Experience } from './Experience';
import { Education } from './Education';
import { Achievements } from './Achievements';

interface JourneyMilestone {
  year: string;
  label: string;
  organization: string;
  role: string;
  summary: string;
  angleDeg: number; // Position along upper-to-full arc (-140 to +140 degrees)
}

const JOURNEY_MILESTONES: JourneyMilestone[] = [
  {
    year: '2021',
    label: 'Foundations',
    organization: 'Heritage Institute of Technology, Kolkata',
    role: 'B.Tech Instrumentation & Electronics',
    summary:
      'Started undergraduate engineering degree, mastering data structures, electronics instrumentation, and core software problem solving.',
    angleDeg: -130,
  },
  {
    year: '2023',
    label: 'Leadership',
    organization: 'HITK Campus Clubs & Athletics',
    role: 'Club Coordinator & Basketball Captain',
    summary:
      'Mentored 200+ students in technical clubs while captaining a 12-member varsity basketball team to inter-college finals.',
    angleDeg: -65,
  },
  {
    year: '2024',
    label: 'Full-Stack Ship',
    organization: 'Web Engineering & Production Apps',
    role: 'CIMS, Swaad & Monsoon 90s Café',
    summary:
      'Built responsive React and Next.js applications with MongoDB, REST APIs, and interactive user experiences deployed on Vercel.',
    angleDeg: 0,
  },
  {
    year: '2025',
    label: 'Enterprise CRM',
    organization: 'Capgemini & HITK (7.33 DGPA)',
    role: 'Software Engineer – Salesforce Developer',
    summary:
      'Graduated with 7.33 DGPA and joined Capgemini (Dec 2025 – Mar 2026), engineering Salesforce Apex triggers, SOQL queries, and Flows.',
    angleDeg: 65,
  },
  {
    year: '2026',
    label: 'Current Role',
    organization: 'JadeQuest Consulting Pvt. Ltd.',
    role: 'Full Stack Developer',
    summary:
      'March 2026 – Present: Architecting scalable full-stack web solutions, responsive UI systems, and clean backend API integrations.',
    angleDeg: 130,
  },
];

function polarToCartesian(cx: number, cy: number, r: number, angleInDegrees: number) {
  const angleInRadians = ((angleInDegrees - 90) * Math.PI) / 180.0;
  return {
    x: cx + r * Math.cos(angleInRadians),
    y: cy + r * Math.sin(angleInRadians),
  };
}

function describeArc(cx: number, cy: number, r: number, startAngle: number, endAngle: number) {
  const start = polarToCartesian(cx, cy, r, endAngle);
  const end = polarToCartesian(cx, cy, r, startAngle);
  const largeArcFlag = Math.abs(endAngle - startAngle) <= 180 ? '0' : '1';
  return ['M', start.x, start.y, 'A', r, r, 0, largeArcFlag, 0, end.x, end.y].join(' ');
}

export const Journey: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(JOURNEY_MILESTONES.length - 1);
  const active = JOURNEY_MILESTONES[activeIndex];

  const cx = 180;
  const cy = 180;
  const radius = 128;
  const startAngle = JOURNEY_MILESTONES[0].angleDeg;
  const endAngle = JOURNEY_MILESTONES[JOURNEY_MILESTONES.length - 1].angleDeg;

  const fullTrackPath = describeArc(cx, cy, radius, startAngle, endAngle);
  const activeArcPath =
    active.angleDeg === startAngle
      ? ''
      : describeArc(cx, cy, radius, startAngle, active.angleDeg);
  const needleTip = polarToCartesian(cx, cy, radius, active.angleDeg);

  return (
    <section
      id="journey"
      className="py-20 lg:py-28 relative bg-sky-editorial text-[#0c1424] overflow-hidden transition-colors duration-200"
    >
      {/* Atmospheric Radial Sky Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-16 left-1/2 -translate-x-1/2 w-[560px] h-[560px] rounded-full bg-[radial-gradient(circle,rgba(255,255,255,0.42)_0%,transparent_70%)] blur-3xl"
      />

      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 relative z-10 space-y-14">
        {/* Top Eyebrow + Editorial Heading (matches reel step_30.png) */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <div className="inline-flex items-center gap-2 text-[11px] font-mono uppercase tracking-[0.26em] text-[#152847] font-semibold mb-3">
              <span className="w-1.5 h-1.5 rounded-full bg-[#0f172a]" />
              <span>JOURNEY</span>
            </div>
            <h2 className="font-serif-editorial section-editorial-clamp font-medium text-[#0c1424]">
              Education{' '}
              <span className="italic text-[#f7faff] font-normal">and experience.</span>
            </h2>
          </div>

          <p className="text-sm sm:text-base text-[#172842] max-w-md">
            Interactive 2021&ndash;2026 timeline tracing undergraduate engineering, student leadership,
            Salesforce certification, and full-stack software delivery.
          </p>
        </div>

        {/* Interactive Radial Arc Timeline Dial (matches step_30.png) */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55 }}
          className="rounded-3xl bg-white/35 backdrop-blur-md border border-white/60 p-5 sm:p-8 lg:p-10 shadow-[0_28px_68px_-20px_rgba(15,35,68,0.24)]"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Left/Center: Interactive SVG Circular Dial */}
            <div className="lg:col-span-6 flex flex-col items-center">
              <div className="relative w-full max-w-[340px] sm:max-w-[380px] aspect-square flex items-center justify-center">
                <svg
                  viewBox="0 0 360 360"
                  className="w-full h-full overflow-visible"
                  role="img"
                  aria-label={`Interactive career dial set to ${active.year}: ${active.role}`}
                >
                  <defs>
                    <filter id="creamArcGlow" x="-30%" y="-30%" width="160%" height="160%">
                      <feGaussianBlur stdDeviation="4" result="blur" />
                      <feMerge>
                        <feMergeNode in="blur" />
                        <feMergeNode in="SourceGraphic" />
                      </feMerge>
                    </filter>
                  </defs>

                  {/* Outer Coordinate Halo Ring */}
                  <circle
                    cx={cx}
                    cy={cy}
                    r={radius + 26}
                    fill="none"
                    stroke="rgba(19, 37, 66, 0.14)"
                    strokeWidth="1"
                    strokeDasharray="3 7"
                  />

                  {/* Inner Concentric Circle */}
                  <circle
                    cx={cx}
                    cy={cy}
                    r={radius - 28}
                    fill="rgba(255, 255, 255, 0.34)"
                    stroke="rgba(255, 255, 255, 0.72)"
                    strokeWidth="1.5"
                  />

                  {/* Base Inactive Track Arc */}
                  <path
                    d={fullTrackPath}
                    fill="none"
                    stroke="rgba(20, 44, 84, 0.22)"
                    strokeWidth="6"
                    strokeLinecap="round"
                  />

                  {/* Glowing Warm-Cream Active Progress Arc */}
                  {activeArcPath && (
                    <path
                      d={activeArcPath}
                      fill="none"
                      stroke="#fcf7ec"
                      strokeWidth="6.5"
                      strokeLinecap="round"
                      filter="url(#creamArcGlow)"
                    />
                  )}

                  {/* Tethered Needle from Center Hub to Active Node */}
                  <line
                    x1={cx}
                    y1={cy}
                    x2={needleTip.x}
                    y2={needleTip.y}
                    stroke="rgba(15, 23, 42, 0.35)"
                    strokeWidth="1.5"
                    strokeDasharray="4 4"
                  />
                  <circle cx={cx} cy={cy} r="5" fill="#132542" />

                  {/* Clickable Year Milestone Nodes */}
                  {JOURNEY_MILESTONES.map((milestone, idx) => {
                    const pos = polarToCartesian(cx, cy, radius, milestone.angleDeg);
                    const labelPos = polarToCartesian(cx, cy, radius + 36, milestone.angleDeg);
                    const isSelected = idx === activeIndex;
                    const isPassed = idx <= activeIndex;

                    return (
                      <g
                        key={milestone.year}
                        onClick={() => setActiveIndex(idx)}
                        className="cursor-pointer"
                        role="button"
                        tabIndex={0}
                        aria-label={`Select milestone ${milestone.year}: ${milestone.role}`}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter' || e.key === ' ') {
                            e.preventDefault();
                            setActiveIndex(idx);
                          }
                        }}
                      >
                        {/* Outer Halo when Selected */}
                        {isSelected && (
                          <circle
                            cx={pos.x}
                            cy={pos.y}
                            r="15"
                            fill="rgba(252, 247, 236, 0.45)"
                          />
                        )}
                        <circle
                          cx={pos.x}
                          cy={pos.y}
                          r={isSelected ? '8.5' : '6'}
                          fill={isSelected ? '#0f172a' : isPassed ? '#fcf7ec' : '#537cb5'}
                          stroke={isSelected ? '#fcf7ec' : 'rgba(15,23,42,0.45)'}
                          strokeWidth="2"
                        />
                        <text
                          x={labelPos.x}
                          y={labelPos.y + 4}
                          textAnchor="middle"
                          className={`text-[12px] font-mono select-none ${
                            isSelected ? 'fill-[#0b1322] font-bold' : 'fill-[#1b3154]'
                          }`}
                        >
                          {milestone.year}
                        </text>
                      </g>
                    );
                  })}
                </svg>

                {/* Dial Center Readout */}
                <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center text-center px-12">
                  <span className="text-[10px] font-mono uppercase tracking-[0.22em] text-[#1d468a] font-semibold">
                    {active.label}
                  </span>
                  <div className="font-serif-editorial text-4xl sm:text-5xl font-semibold text-[#0b1322] leading-none my-1">
                    {active.year}
                  </div>
                  <span className="text-[11px] font-medium text-[#1b3154] line-clamp-2 max-w-[140px]">
                    {active.organization}
                  </span>
                </div>
              </div>
            </div>

            {/* Right: Active Milestone Details + Selector Pills */}
            <div className="lg:col-span-6 space-y-6">
              <div className="inline-flex items-center gap-2 text-[11px] font-mono uppercase tracking-[0.2em] text-[#152847] bg-white/55 px-3 py-1 rounded-full border border-white/75">
                <Compass className="w-3.5 h-3.5 text-[#1d468a]" />
                <span>Selected Milestone &bull; {active.year}</span>
              </div>

              <div className="space-y-2">
                <h3 className="font-serif-editorial text-3xl sm:text-4xl font-medium text-[#0b1322] leading-tight">
                  {active.role}
                </h3>
                <div className="text-sm sm:text-base font-semibold text-[#1b3a6f]">
                  {active.organization}
                </div>
                <p className="text-sm sm:text-base text-[#15253d] leading-relaxed pt-1">
                  {active.summary}
                </p>
              </div>

              {/* Milestone Selector Pills */}
              <div className="flex flex-wrap gap-2 pt-2">
                {JOURNEY_MILESTONES.map((item, idx) => {
                  const isSelected = idx === activeIndex;
                  return (
                    <button
                      key={item.year}
                      type="button"
                      onClick={() => setActiveIndex(idx)}
                      className={`px-3.5 py-2 rounded-xl text-xs font-mono transition-all cursor-pointer border ${
                        isSelected
                          ? 'bg-[#0f172a] text-[#f4efe4] border-[#0f172a] font-semibold shadow-sm'
                          : 'bg-white/50 text-[#132542] border-white/75 hover:bg-white/75'
                      }`}
                    >
                      {item.year} &bull; {item.label}
                    </button>
                  );
                })}
              </div>

              {/* Prev / Next Controls */}
              <div className="flex items-center gap-3 pt-1">
                <button
                  type="button"
                  onClick={() =>
                    setActiveIndex((prev) => (prev - 1 + JOURNEY_MILESTONES.length) % JOURNEY_MILESTONES.length)
                  }
                  aria-label="Previous milestone"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white/60 hover:bg-white/85 border border-white/80 text-xs font-semibold text-[#0b1322] transition-colors cursor-pointer"
                >
                  <ChevronLeft className="w-3.5 h-3.5" />
                  <span>Earlier</span>
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setActiveIndex((prev) => (prev + 1) % JOURNEY_MILESTONES.length)
                  }
                  aria-label="Next milestone"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#0f172a] hover:bg-[#1a2742] text-xs font-semibold text-[#f4efe4] transition-colors cursor-pointer"
                >
                  <span>Next</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Detailed Work Experience + Education & Achievements Cards */}
        <Experience />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
          <Education />
          <Achievements />
        </div>
      </div>
    </section>
  );
};
