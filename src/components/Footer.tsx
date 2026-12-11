import React, { useEffect, useState } from 'react';
import { ArrowUp, Clock } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';
import { GithubIcon, LinkedinIcon } from './Icons';

interface ClockSnapshot {
  time: string;
  year: number;
}

function getIstSnapshot(): ClockSnapshot {
  const now = new Date();
  const time = now.toLocaleTimeString('en-IN', {
    timeZone: 'Asia/Kolkata',
    hour: '2-digit',
    minute: '2-digit',
    hour12: true,
  });
  return {
    time,
    year: now.getFullYear(),
  };
}

export const Footer: React.FC = () => {
  const [clock, setClock] = useState<ClockSnapshot>(() => getIstSnapshot());

  useEffect(() => {
    const intervalId = window.setInterval(() => {
      setClock(getIstSnapshot());
    }, 30000);
    return () => window.clearInterval(intervalId);
  }, []);

  const handleBackToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative z-10 border-t border-theme bg-theme-surface/90 backdrop-blur-md text-theme-secondary">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 py-8">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          {/* Brand + Copyright */}
          <div className="space-y-1">
            <a
              href="#home"
              className="inline-flex items-baseline gap-0.5 font-serif-editorial text-2xl font-semibold text-theme-primary tracking-tight"
            >
              <span>sweety</span>
              <span className="text-[#7eb2ff]">.</span>
            </a>
            <p className="text-xs font-mono text-theme-muted">
              &copy; {clock.year} {PERSONAL_INFO.name} &bull; Frontend &amp; Software Developer
            </p>
          </div>

          {/* Utility Links */}
          <nav
            aria-label="Footer navigation"
            className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-mono"
          >
            <a href="#about" className="hover:text-theme-primary transition-colors">
              About
            </a>
            <a href="#work" className="hover:text-theme-primary transition-colors">
              Work
            </a>
            <a href="#projects" className="hover:text-theme-primary transition-colors">
              Projects
            </a>
            <a href="#skills" className="hover:text-theme-primary transition-colors">
              Skills
            </a>
            <a href="#journey" className="hover:text-theme-primary transition-colors">
              Journey
            </a>
            <a href="#contact" className="hover:text-theme-primary transition-colors">
              Contact
            </a>
          </nav>

          {/* Local Time IST + Socials + Back to Top */}
          <div className="flex flex-wrap items-center gap-3 w-full md:w-auto justify-between md:justify-end">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-theme-card-subtle border border-theme text-[11px] font-mono text-theme-secondary">
              <Clock className="w-3.5 h-3.5 text-theme-accent" />
              <span>LOCAL TIME: {clock.time} IST</span>
            </div>

            <div className="flex items-center gap-2">
              <a
                href={PERSONAL_INFO.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub profile"
                className="p-2 rounded-full border border-theme hover:border-[#7eb2ff] text-theme-secondary hover:text-theme-primary transition-colors"
              >
                <GithubIcon className="w-3.5 h-3.5" />
              </a>
              <a
                href={PERSONAL_INFO.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn profile"
                className="p-2 rounded-full border border-theme hover:border-[#7eb2ff] text-theme-secondary hover:text-theme-primary transition-colors"
              >
                <LinkedinIcon className="w-3.5 h-3.5" />
              </a>
              <button
                type="button"
                onClick={handleBackToTop}
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[var(--accent-cream)] text-[var(--bg-primary)] hover:opacity-90 text-[11px] font-mono font-semibold transition-colors cursor-pointer"
              >
                <span>BACK TO TOP</span>
                <ArrowUp className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};
