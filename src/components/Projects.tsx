import React, { useState } from 'react';
import { ExternalLink, ArrowUpRight } from 'lucide-react';
import { motion } from 'framer-motion';
import { PROJECTS } from '../data/portfolioData';
import { ProjectCard } from './ProjectCard';
import { MonsoonVisual } from './MonsoonVisual';
import { SmartKhanaVisual } from './SmartKhanaVisual';
import { GithubIcon } from './Icons';
import portraitGirl from '../assets/portrait-girl.png';

export const Projects: React.FC = () => {
  const [featuredIdx, setFeaturedIdx] = useState(3); // Default to CIMS College Portal
  const featured = PROJECTS[featuredIdx] || PROJECTS[0];

  return (
    <section
      id="projects"
      className="py-20 lg:py-28 relative bg-transparent overflow-hidden transition-colors duration-200"
    >
      {/* Subtle Background Girl Atmosphere Behind Projects Showcase (never blocks cards or text) */}
      <div
        aria-hidden="true"
        className="pointer-events-none select-none absolute inset-x-0 top-10 sm:top-16 flex justify-center z-0 opacity-20 dark:opacity-25"
      >
        <div className="relative w-[340px] sm:w-[460px] lg:w-[540px]">
          <div className="absolute inset-8 rounded-full bg-[radial-gradient(circle,rgba(232,155,108,0.28)_0%,rgba(126,178,255,0.2)_50%,transparent_75%)] blur-3xl" />
          <img
            src={portraitGirl}
            alt=""
            className="relative w-full h-auto object-contain blur-[0.5px]"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[var(--bg-primary)]/45 to-[var(--bg-primary)]" />
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 relative z-10 space-y-14">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <div className="inline-flex items-center gap-2 text-[11px] font-mono text-theme-accent uppercase tracking-[0.26em] mb-3">
              <span className="w-1.5 h-1.5 rounded-full bg-[#7eb2ff]" />
              <span>CORE PROJECTS</span>
            </div>
            <h2 className="font-serif-editorial section-editorial-clamp font-medium text-theme-primary">
              Things I&apos;ve <span className="italic text-theme-accent font-normal">built.</span>
            </h2>
          </div>

          <p className="text-theme-secondary max-w-md text-sm sm:text-base leading-relaxed">
            Practical full-stack applications and enterprise systems showcasing interactive state
            management, responsive interfaces, and scalable backend logic.
          </p>
        </div>

        {/* Core Projects Editorial Split Feature (matches step_54_shot_15.png) */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.55 }}
          className="card-box rounded-3xl p-6 sm:p-8 lg:p-10"
        >
          <div className="flex flex-wrap items-center justify-between gap-3 pb-5 mb-6 border-b border-theme">
            <span className="text-[11px] font-mono uppercase tracking-[0.22em] text-theme-muted">
              • INTERACTIVE PROJECT SPOTLIGHT
            </span>
            <div className="flex flex-wrap gap-1.5">
              {PROJECTS.map((p, idx) => (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => setFeaturedIdx(idx)}
                  className={`px-3 py-1 rounded-full text-[11px] font-mono transition-colors cursor-pointer ${
                    featuredIdx === idx
                      ? 'bg-[var(--accent-cream)] text-[var(--bg-primary)] font-semibold'
                      : 'bg-theme-card-subtle border border-theme text-theme-secondary hover:text-theme-primary'
                  }`}
                >
                  0{idx + 1} {p.title.split('–')[0].trim()}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-5 space-y-4">
              <div className="text-[11px] font-mono uppercase tracking-[0.22em] text-theme-accent">
                {featured.category}
              </div>
              <h3 className="font-serif-editorial text-3xl sm:text-4xl font-medium text-theme-primary leading-tight">
                {featured.title}
              </h3>
              <p className="text-sm sm:text-base text-theme-secondary leading-relaxed">
                {featured.description}
              </p>
              <div className="flex flex-wrap gap-1.5 pt-1">
                {featured.technologies.map((t) => (
                  <span
                    key={t}
                    className="px-2.5 py-1 rounded-full bg-theme-card-subtle border border-theme text-[11px] font-mono text-theme-secondary"
                  >
                    {t}
                  </span>
                ))}
              </div>
              <div className="flex flex-wrap items-center gap-3 pt-2">
                {featured.liveUrl && (
                  <a
                    href={featured.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-5 py-2.5 rounded-full bg-[var(--accent-cream)] hover:opacity-90 text-[var(--bg-primary)] font-semibold text-xs sm:text-sm inline-flex items-center gap-2 transition-all hover:-translate-y-0.5"
                  >
                    <ExternalLink className="w-4 h-4" />
                    <span>{featured.liveLabel || 'Live Application'}</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                )}
                {featured.githubUrl && (
                  <a
                    href={featured.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-5 py-2.5 rounded-full bg-theme-card-subtle border border-theme hover:border-[#7eb2ff]/50 text-theme-primary text-xs sm:text-sm inline-flex items-center gap-2 transition-all"
                  >
                    <GithubIcon className="w-4 h-4" />
                    <span>Source Code</span>
                  </a>
                )}
                {!featured.liveUrl && (
                  <div className="px-5 py-2.5 rounded-full bg-theme-card-subtle border border-theme text-theme-muted text-xs font-mono inline-flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-[#7eb2ff]" />
                    <span>Enterprise Platform Project</span>
                  </div>
                )}
              </div>
            </div>

            <div className="lg:col-span-7">
              {featured.imageSrc ? (
                <div className="rounded-2xl overflow-hidden border border-theme bg-[#ebe3d3] h-[250px] sm:h-[320px] shadow-xl">
                  <img
                    src={featured.imageSrc}
                    alt={featured.imageAlt || featured.title}
                    className="w-full h-full object-cover object-top"
                  />
                </div>
              ) : (
                <div className="rounded-2xl overflow-hidden border border-theme min-h-[290px] sm:min-h-[320px] bg-[#070c16] p-3 sm:p-4">
                  {featured.visualType === 'monsoon' ? <MonsoonVisual /> : <SmartKhanaVisual />}
                </div>
              )}
            </div>
          </div>
        </motion.div>

        {/* Full 2x2 Project Cards Grid (Preserving every existing card, visual, accordion & link) */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
          {PROJECTS.map((project, idx) => (
            <ProjectCard key={project.id} project={project} index={idx} />
          ))}
        </div>
      </div>
    </section>
  );
};
