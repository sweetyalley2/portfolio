import React, { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { PERSONAL_INFO } from '../data/portfolioData';

interface StatCallout {
  target: number;
  decimals?: number;
  suffix?: string;
  prefix?: string;
  label: string;
  sublabel: string;
  side: 'left' | 'right';
}

const PORTAL_STATS: StatCallout[] = [
  {
    target: 7.33,
    decimals: 2,
    label: 'DGPA IN B.TECH (2021–2025)',
    sublabel: 'HERITAGE INSTITUTE OF TECHNOLOGY',
    side: 'left',
  },
  {
    target: 4,
    suffix: '+',
    label: 'WEBSITES & APPS DESIGNED',
    sublabel: 'SHIPPED FULL-STACK & ENTERPRISE',
    side: 'left',
  },
  {
    target: 2,
    label: 'PRODUCTION ENGINEERING ROLES',
    sublabel: 'JADEQUEST & CAPGEMINI',
    side: 'right',
  },
  {
    target: 200,
    suffix: '+',
    label: 'STUDENTS LED IN EVENTS',
    sublabel: 'CLUB COORDINATOR & VARSITY CAPTAIN',
    side: 'right',
  },
];

const AnimatedStatValue: React.FC<{
  target: number;
  decimals?: number;
  suffix?: string;
  prefix?: string;
  active: boolean;
}> = ({ target, decimals = 0, suffix = '', prefix = '', active }) => {
  const [val, setVal] = useState(0);

  useEffect(() => {
    if (!active) return;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const startVal = target * 0.65;
    const duration = prefersReduced ? 0 : 1150;
    const startTime = performance.now();
    let raf = 0;

    const tick = (now: number) => {
      const t = duration === 0 ? 1 : Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - t, 3);
      setVal(startVal + (target - startVal) * eased);
      if (t < 1) raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [active, target]);

  return (
    <span>
      {prefix}
      {decimals > 0 ? val.toFixed(decimals) : Math.round(val)}
      {suffix}
    </span>
  );
};

export const PortalDoors: React.FC = () => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const isInView = useInView(sectionRef, { once: true, amount: 0.25 });

  // Automatic rhythmic opening and closing double-door cycle matching the reel
  const [isOpen, setIsOpen] = useState(
    () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    // Open shortly after entering view, then alternate open/close automatically
    const initialTimer = window.setTimeout(() => {
      setIsOpen(true);
    }, 650);

    const cycle = window.setInterval(() => {
      if (!isPaused) {
        setIsOpen((prev) => !prev);
      }
    }, 3600);

    return () => {
      window.clearTimeout(initialTimer);
      window.clearInterval(cycle);
    };
  }, [isPaused]);

  const scrollToAbout = () => {
    const el = document.getElementById('about');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="portal"
      ref={sectionRef}
      className="py-20 lg:py-28 relative bg-[#070b14]/90 text-[#f4f1ea] overflow-hidden border-y border-white/10"
    >
      {/* Perspective Floor Grid + Subtle Horizontal Horizon Line */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-56 opacity-40"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(126,178,255,0.2) 1px, transparent 1px), linear-gradient(to bottom, rgba(126,178,255,0.2) 1px, transparent 1px)',
          backgroundSize: '42px 42px',
          transform: 'perspective(540px) rotateX(62deg)',
          transformOrigin: 'bottom center',
        }}
      />
      <div
        aria-hidden="true"
        className="animate-horizon-pulse pointer-events-none absolute top-[54%] inset-x-0 h-px bg-gradient-to-r from-transparent via-[#9ec4ff]/35 to-transparent"
      />

      {/* Ambient Portal Spotlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[min(92vw,540px)] h-[460px] rounded-full bg-[radial-gradient(circle,rgba(126,178,255,0.22)_0%,rgba(55,102,178,0.1)_45%,transparent_74%)] blur-3xl"
      />

      <div className="max-w-6xl mx-auto px-5 sm:px-8 lg:px-10 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-4 items-center">
          {/* Left 2 HUD Metric Callouts */}
          <div className="md:col-span-4 grid grid-cols-2 md:grid-cols-1 gap-4 md:gap-16 order-2 md:order-1">
            {PORTAL_STATS.filter((s) => s.side === 'left').map((stat) => (
              <div
                key={stat.label}
                className="relative md:text-right p-4 md:p-0 rounded-2xl bg-white/[0.03] md:bg-transparent border border-white/10 md:border-none"
              >
                <div className="font-serif-editorial text-3xl sm:text-5xl font-medium text-[#f4f1ea] leading-none">
                  <AnimatedStatValue
                    target={stat.target}
                    decimals={stat.decimals}
                    suffix={stat.suffix}
                    prefix={stat.prefix}
                    active={isInView}
                  />
                </div>
                <div className="mt-2 text-[10px] sm:text-[11px] font-mono uppercase tracking-[0.16em] text-[#9ec4ff]">
                  {stat.label}
                </div>
                <div className="mt-0.5 text-[10px] font-mono uppercase tracking-wider text-[#7d8da8]">
                  {stat.sublabel}
                </div>
                {/* Bent geometric leader line with glowing dot */}
                <div aria-hidden="true" className="hidden md:flex items-center justify-end mt-2.5">
                  <div className="w-24 h-px bg-gradient-to-r from-transparent via-white/25 to-[#9ec4ff]/70" />
                  <span className="w-1.5 h-1.5 rounded-full bg-[#e5f1ff] shadow-[0_0_8px_#7eb2ff]" />
                </div>
              </div>
            ))}
          </div>

          {/* Center Arched Portal with Automatic Opening & Closing 3D Double Doors */}
          <div className="md:col-span-4 flex flex-col items-center justify-center order-1 md:order-2 py-4">
            <div
              onMouseEnter={() => {
                setIsPaused(true);
                setIsOpen(true);
              }}
              onMouseLeave={() => {
                setIsPaused(false);
              }}
              className="relative flex flex-col items-center"
            >
              {/* Outer Glowing Arch Frame */}
              <div
                className="relative w-52 sm:w-60 h-72 sm:h-84 rounded-t-[130px] p-1.5 bg-gradient-to-b from-[#9dc7ff]/50 via-[#2a4d84]/40 to-[#0c1424] shadow-[0_0_70px_-10px_rgba(126,178,255,0.5)]"
                style={{ perspective: '1100px' }}
              >
                {/* Inner Sky-Blue Portal Chamber */}
                <div className="relative w-full h-full rounded-t-[124px] overflow-hidden bg-gradient-to-b from-[#3682e3] via-[#5ea0ea] to-[#9bc3f0] shadow-[inset_0_0_40px_rgba(255,255,255,0.45)] flex flex-col items-center justify-center p-6 text-center">
                  {/* Luminous Portal Core Inside Doors */}
                  <motion.div
                    animate={{ opacity: isOpen ? 1 : 0.45, scale: isOpen ? 1 : 0.94 }}
                    transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                    className="relative z-10 flex flex-col items-center justify-center space-y-3"
                  >
                    <span className="text-[9px] font-mono uppercase tracking-[0.26em] text-[#0d2240]/75">
                      • ENTER PORTFOLIO
                    </span>
                    <div className="font-serif-editorial text-2xl sm:text-3xl leading-[1.08] font-medium text-[#0c182c]">
                      Code that
                      <br />
                      earns <span className="italic text-white">real</span>
                      <br />
                      results
                    </div>
                    <button
                      type="button"
                      onClick={scrollToAbout}
                      className="mt-1 px-3.5 py-1 rounded-full bg-[#0b1526]/85 hover:bg-[#0b1526] text-[#f4f1ea] text-[10px] font-mono uppercase tracking-[0.18em] cursor-pointer transition-colors"
                    >
                      Step Inside ↓
                    </button>
                    <div className="font-signature text-2xl text-[#0c182c]/90 pt-1">
                      {PERSONAL_INFO.name}
                    </div>
                  </motion.div>

                  {/* Left Hinged Double Door Leaf */}
                  <motion.div
                    initial={false}
                    animate={{ rotateY: isOpen ? -72 : 0 }}
                    transition={{ duration: 1.35, ease: [0.22, 1, 0.36, 1] }}
                    style={{
                      transformOrigin: 'left center',
                      transformStyle: 'preserve-3d',
                      backfaceVisibility: 'hidden',
                    }}
                    className="absolute top-0 bottom-0 left-0 w-1/2 z-20 rounded-tl-[124px] bg-gradient-to-br from-[#172848] via-[#101c34] to-[#080f1e] border-r border-[#8cbaff]/45 shadow-[8px_0_24px_rgba(0,0,0,0.6)]"
                  >
                    <div className="absolute inset-3 top-6 rounded-tl-[108px] border border-[#7eb2ff]/20" />
                    <div className="absolute right-2.5 top-1/2 -translate-y-1/2 w-1 h-7 rounded-full bg-[#9ec4ff]/80 shadow-[0_0_8px_rgba(126,178,255,0.8)]" />
                  </motion.div>

                  {/* Right Hinged Double Door Leaf */}
                  <motion.div
                    initial={false}
                    animate={{ rotateY: isOpen ? 72 : 0 }}
                    transition={{ duration: 1.35, ease: [0.22, 1, 0.36, 1] }}
                    style={{
                      transformOrigin: 'right center',
                      transformStyle: 'preserve-3d',
                      backfaceVisibility: 'hidden',
                    }}
                    className="absolute top-0 bottom-0 right-0 w-1/2 z-20 rounded-tr-[124px] bg-gradient-to-bl from-[#172848] via-[#101c34] to-[#080f1e] border-l border-[#8cbaff]/45 shadow-[-8px_0_24px_rgba(0,0,0,0.6)]"
                  >
                    <div className="absolute inset-3 top-6 rounded-tr-[108px] border border-[#7eb2ff]/20" />
                    <div className="absolute left-2.5 top-1/2 -translate-y-1/2 w-1 h-7 rounded-full bg-[#9ec4ff]/80 shadow-[0_0_8px_rgba(126,178,255,0.8)]" />
                  </motion.div>
                </div>
              </div>

              {/* Volumetric Floor Light Beam Spill Synced to Door State */}
              <motion.div
                animate={{
                  opacity: isOpen ? 0.92 : 0.28,
                  scaleX: isOpen ? 1.25 : 0.72,
                }}
                transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
                className="pointer-events-none -mt-1 w-56 h-12 bg-[radial-gradient(ellipse_at_top,rgba(204,230,255,0.85)_0%,rgba(126,178,255,0.35)_45%,transparent_80%)] blur-md"
              />

              <button
                type="button"
                onClick={() => {
                  setIsPaused(true);
                  setIsOpen((prev) => !prev);
                }}
                className="mt-2 text-[10px] font-mono uppercase tracking-[0.22em] text-[#8ba0c4] hover:text-[#f4f1ea] transition-colors cursor-pointer"
              >
                {isOpen ? 'DOUBLE DOORS OPEN • CLICK TO CLOSE' : 'DOUBLE DOORS CLOSED • CLICK TO OPEN'}
              </button>
            </div>
          </div>

          {/* Right 2 HUD Metric Callouts */}
          <div className="md:col-span-4 grid grid-cols-2 md:grid-cols-1 gap-4 md:gap-16 order-3">
            {PORTAL_STATS.filter((s) => s.side === 'right').map((stat) => (
              <div
                key={stat.label}
                className="relative md:text-left p-4 md:p-0 rounded-2xl bg-white/[0.03] md:bg-transparent border border-white/10 md:border-none"
              >
                <div className="font-serif-editorial text-3xl sm:text-5xl font-medium text-[#f4f1ea] leading-none">
                  <AnimatedStatValue
                    target={stat.target}
                    decimals={stat.decimals}
                    suffix={stat.suffix}
                    prefix={stat.prefix}
                    active={isInView}
                  />
                </div>
                <div className="mt-2 text-[10px] sm:text-[11px] font-mono uppercase tracking-[0.16em] text-[#9ec4ff]">
                  {stat.label}
                </div>
                <div className="mt-0.5 text-[10px] font-mono uppercase tracking-wider text-[#7d8da8]">
                  {stat.sublabel}
                </div>
                <div aria-hidden="true" className="hidden md:flex items-center justify-start mt-2.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#e5f1ff] shadow-[0_0_8px_#7eb2ff]" />
                  <div className="w-24 h-px bg-gradient-to-l from-transparent via-white/25 to-[#9ec4ff]/70" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
