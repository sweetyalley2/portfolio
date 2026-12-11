import React from 'react';
import { ArrowDown, ArrowUpRight, Mail, MapPin } from 'lucide-react';
import { motion } from 'framer-motion';
import { GithubIcon, LinkedinIcon } from './Icons';
import { PERSONAL_INFO } from '../data/portfolioData';
import portraitGirl from '../assets/portrait-girl.png';
import swaadPreview from '../assets/projects/swaad-preview.png';
import cimsPreview from '../assets/projects/cims-preview.png';

interface MarqueeCard {
  id: string;
  tag: string;
  title: string;
  subtitle: string;
  tone: 'cream' | 'obsidian' | 'crimson' | 'image';
  image?: string;
  targetId: string;
}

const MARQUEE_CARDS: MarqueeCard[] = [
  {
    id: 'editorial',
    tag: 'PORTFOLIO • 2026',
    title: 'FRONTEND & SOFTWARE DEVELOPER.',
    subtitle: 'Sweety Alley • React • TypeScript • Node.js',
    tone: 'cream',
    targetId: 'about',
  },
  {
    id: 'cims',
    tag: '01 • COLLEGE PORTAL',
    title: 'CIMS – College Website',
    subtitle: 'Next.js • MongoDB • Admissions',
    tone: 'image',
    image: cimsPreview,
    targetId: 'projects',
  },
  {
    id: 'portfolio',
    tag: 'LIVE DEPLOYMENT',
    title: 'PORTFOLIO',
    subtitle: 'sweety-alley-portfolio.vercel.app',
    tone: 'obsidian',
    targetId: 'work',
  },
  {
    id: 'swaad',
    tag: '02 • CLOUD KITCHEN',
    title: 'Swaad – Cloud Kitchen',
    subtitle: '84-Item Menu • Live Cart & Delivery',
    tone: 'image',
    image: swaadPreview,
    targetId: 'projects',
  },
  {
    id: 'monsoon',
    tag: '03 • MUSIC WEB APP',
    title: 'MONSOON 90s CAFÉ',
    subtitle: 'React • Vite • Audio & Sound Waves',
    tone: 'crimson',
    targetId: 'projects',
  },
  {
    id: 'smartkhana',
    tag: '04 • ENTERPRISE CRM',
    title: 'SMARTKHANA',
    subtitle: 'Salesforce Apex • SOQL • Flows',
    tone: 'obsidian',
    targetId: 'work',
  },
];

export const Hero: React.FC = () => {
  const handleScrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const renderMarqueeCard = (card: MarqueeCard, keyPrefix: string) => {
    return (
      <button
        key={`${keyPrefix}-${card.id}`}
        type="button"
        onClick={() => handleScrollTo(card.targetId)}
        className={`group relative w-60 sm:w-72 md:w-80 h-38 sm:h-44 md:h-48 rounded-xl overflow-hidden shrink-0 border text-left transition-all duration-300 hover:-translate-y-1 cursor-pointer ${
          card.tone === 'cream'
            ? 'bg-[#efeae0] text-[#11151e] border-white/50 shadow-[0_24px_50px_-14px_rgba(0,0,0,0.65)]'
            : card.tone === 'crimson'
            ? 'bg-gradient-to-br from-[#350d13] via-[#1c0b13] to-[#0b101b] text-[#f4f1ea] border-[#ff735c]/30 shadow-[0_24px_50px_-14px_rgba(0,0,0,0.72)]'
            : 'bg-gradient-to-br from-[#141e33] via-[#0d1424] to-[#080c15] text-[#f4f1ea] border-white/14 shadow-[0_24px_50px_-14px_rgba(0,0,0,0.72)]'
        }`}
      >
        {card.image ? (
          <>
            <img
              src={card.image}
              alt={card.title}
              className="absolute inset-0 w-full h-full object-cover object-top opacity-80 group-hover:scale-105 transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#070b13] via-[#070b13]/40 to-transparent" />
            <div className="relative h-full p-4 flex flex-col justify-between">
              <span className="text-[10px] font-mono tracking-widest uppercase text-[#9cc4ff]">
                {card.tag}
              </span>
              <div>
                <div className="font-serif-editorial text-xl sm:text-2xl font-semibold text-[#f4f1ea] leading-tight">
                  {card.title}
                </div>
                <div className="text-[11px] text-[#c7d3e8] truncate">{card.subtitle}</div>
              </div>
            </div>
          </>
        ) : (
          <div className="relative h-full p-4 sm:p-5 flex flex-col justify-between">
            <div className="flex items-center justify-between">
              <span
                className={`text-[10px] font-mono tracking-widest uppercase ${
                  card.tone === 'cream' ? 'text-[#555e70]' : 'text-[#8cbaff]'
                }`}
              >
                {card.tag}
              </span>
              <ArrowUpRight
                className={`w-3.5 h-3.5 opacity-60 group-hover:opacity-100 transition-opacity ${
                  card.tone === 'cream' ? 'text-[#b54738]' : 'text-[#7eb2ff]'
                }`}
              />
            </div>

            {card.tone === 'cream' ? (
              <div className="flex items-end justify-between gap-2">
                <div className="min-w-0">
                  <div className="font-extrabold tracking-tight leading-none text-lg sm:text-xl text-[#b54738] mb-1">
                    {card.title}
                  </div>
                  <div className="text-[10px] font-mono truncate text-[#394150]">
                    {card.subtitle}
                  </div>
                </div>
                <img
                  src={portraitGirl}
                  alt=""
                  aria-hidden="true"
                  className="w-16 h-20 object-cover object-top rounded-lg opacity-90 shrink-0"
                />
              </div>
            ) : (
              <div>
                <div
                  className={`font-extrabold tracking-tight leading-none mb-1.5 ${
                    card.tone === 'crimson'
                      ? 'font-serif-editorial text-2xl sm:text-3xl text-[#f4f1ea]'
                      : 'text-xl sm:text-2xl tracking-[0.22em] text-[#f4f1ea]'
                  }`}
                >
                  {card.title}
                </div>
                <div className="text-[11px] font-mono truncate text-[#9aa9c4]">{card.subtitle}</div>
              </div>
            )}
          </div>
        )}
      </button>
    );
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex flex-col justify-between pt-22 sm:pt-24 pb-10 lg:pb-14 overflow-hidden bg-transparent"
    >
      {/* Warm Editorial Portrait Rim Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-[28%] left-1/2 -translate-x-1/2 w-[min(92vw,720px)] h-[480px] rounded-full bg-[radial-gradient(circle,rgba(232,155,108,0.18)_0%,rgba(126,178,255,0.14)_45%,transparent_72%)] blur-3xl z-0"
      />

      {/* Tilted Background Showcase Marquee (Behind Portrait, drifting leftward) */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        className="relative z-10 w-full pt-3 sm:pt-5 pb-2 overflow-hidden"
      >
        <div className="-rotate-[1.75deg] scale-[1.03] marquee-wrapper opacity-80 hover:opacity-100 transition-opacity duration-300">
          <div className="marquee-track gap-4 sm:gap-6 px-4">
            {MARQUEE_CARDS.map((c) => renderMarqueeCard(c, 'a'))}
            {MARQUEE_CARDS.map((c) => renderMarqueeCard(c, 'b'))}
          </div>
        </div>
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 w-10 sm:w-28 bg-gradient-to-r from-[var(--bg-primary)] to-transparent z-10"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 w-10 sm:w-28 bg-gradient-to-l from-[var(--bg-primary)] to-transparent z-10"
        />
      </motion.div>

      {/* Main Hero Lower Stage: Girl Foreground Portrait Overlapping Marquee + Bottom Editorial Split */}
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 w-full relative z-20 -mt-12 sm:-mt-20 lg:-mt-24">
        <div className="relative grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-4 items-end">
          {/* Bottom-Left: Eyebrow + Editorial Serif Display + CTA */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.15 }}
            className="lg:col-span-4 flex flex-col items-start text-left order-2 lg:order-1 pb-2"
          >
            <div className="inline-flex flex-wrap items-center gap-2 px-3 py-1 rounded-full bg-theme-surface/80 border border-theme text-[11px] font-mono mb-4 backdrop-blur-md">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span className="text-emerald-600 dark:text-emerald-300 font-semibold">
                {PERSONAL_INFO.status}
              </span>
              <span className="text-theme-muted">•</span>
              <span className="text-theme-secondary inline-flex items-center gap-1">
                <MapPin className="w-3 h-3 text-theme-accent" />
                <span>Bardhaman, India</span>
              </span>
            </div>

            <div className="text-[11px] font-mono uppercase tracking-[0.26em] text-theme-muted mb-2">
              HI, I&apos;M {PERSONAL_INFO.name.toUpperCase()}
            </div>

            <h1 className="font-serif-editorial hero-editorial-clamp font-medium text-theme-primary mb-5">
              Frontend &amp;
              <br />
              <span className="italic text-theme-accent font-normal">Software Developer</span>
            </h1>

            <div className="flex flex-wrap items-center gap-2.5 w-full sm:w-auto">
              <button
                type="button"
                onClick={() => handleScrollTo('portal')}
                className="px-5 py-2.5 rounded-full bg-[var(--accent-cream)] text-[var(--bg-primary)] hover:opacity-90 font-semibold text-xs sm:text-sm inline-flex items-center gap-2 transition-all hover:-translate-y-0.5 shadow-lg shadow-black/25 cursor-pointer"
              >
                <span>Scroll to Explore</span>
                <ArrowDown className="w-3.5 h-3.5" />
              </button>

              <button
                type="button"
                onClick={() => handleScrollTo('projects')}
                className="px-5 py-2.5 rounded-full bg-theme-surface/85 border border-theme hover:border-[#7eb2ff]/55 text-theme-primary font-medium text-xs sm:text-sm inline-flex items-center gap-2 transition-all cursor-pointer"
              >
                <span>View Projects</span>
              </button>
            </div>
          </motion.div>

          {/* Center Foreground: Warm-lit Girl Portrait Rising in Front of Marquee */}
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.75, delay: 0.08 }}
            className="lg:col-span-4 flex justify-center items-end order-1 lg:order-2 relative"
          >
            {/* Atmospheric Warm Amber + Cool Sky Aura Behind Girl */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute bottom-6 left-1/2 -translate-x-1/2 w-[280px] sm:w-[340px] h-[340px] rounded-full bg-[radial-gradient(circle_at_55%_38%,rgba(244,177,118,0.34)_0%,rgba(126,178,255,0.22)_46%,transparent_72%)] blur-2xl"
            />
            <div className="relative w-[260px] sm:w-[330px] lg:w-[375px] select-none pointer-events-none">
              <img
                src={portraitGirl}
                alt={`${PERSONAL_INFO.name} editorial portrait`}
                style={{
                  maskImage: 'linear-gradient(to bottom, black 74%, transparent 100%)',
                  WebkitMaskImage: 'linear-gradient(to bottom, black 74%, transparent 100%)',
                }}
                className="w-full h-auto object-contain drop-shadow-[0_24px_48px_rgba(0,0,0,0.65)]"
              />
            </div>
          </motion.div>

          {/* Bottom-Right: Editorial Quote Statement + Profile Links + Cursive Signature */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.22 }}
            className="lg:col-span-4 flex flex-col lg:items-end lg:text-right order-3 space-y-3.5 pb-2"
          >
            <p className="text-xs sm:text-sm text-theme-secondary leading-relaxed max-w-sm">
              &ldquo;{PERSONAL_INFO.heroHeadline}&rdquo;
            </p>

            <div className="text-[11px] font-mono text-theme-accent tracking-wide">
              {PERSONAL_INFO.heroWorkWith}
            </div>

            <div className="flex flex-wrap lg:justify-end gap-1.5">
              {PERSONAL_INFO.heroStackBadges.map((badge) => (
                <span
                  key={badge}
                  className="px-2.5 py-0.5 rounded-full bg-theme-surface/75 border border-theme text-[11px] font-mono text-theme-secondary"
                >
                  {badge}
                </span>
              ))}
            </div>

            <div className="pt-1 flex flex-wrap items-center lg:justify-end gap-4 w-full">
              <div className="flex items-center gap-3.5 text-[11px] font-mono text-theme-muted">
                <a
                  href={PERSONAL_INFO.github}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 hover:text-theme-accent transition-colors"
                  aria-label="GitHub Profile"
                >
                  <GithubIcon className="w-3.5 h-3.5" />
                  <span>GITHUB</span>
                </a>
                <a
                  href={PERSONAL_INFO.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 hover:text-theme-accent transition-colors"
                  aria-label="LinkedIn Profile"
                >
                  <LinkedinIcon className="w-3.5 h-3.5" />
                  <span>LINKEDIN</span>
                </a>
                <a
                  href={`mailto:${PERSONAL_INFO.email}`}
                  className="inline-flex items-center gap-1 hover:text-theme-accent transition-colors"
                  aria-label="Send Email"
                >
                  <Mail className="w-3.5 h-3.5" />
                  <span>EMAIL</span>
                </a>
              </div>

              <span className="font-signature text-3xl sm:text-4xl text-theme-primary/90 select-none">
                {PERSONAL_INFO.name}
              </span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
