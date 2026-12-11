import React, { useState } from 'react';
import { ExternalLink, ChevronDown, ChevronUp, Layers, Check } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import type { Project } from '../types';
import { GithubIcon } from './Icons';
import { MonsoonVisual } from './MonsoonVisual';
import { SmartKhanaVisual } from './SmartKhanaVisual';

interface ProjectCardProps {
  project: Project;
  index: number;
}

export const ProjectCard: React.FC<ProjectCardProps> = ({ project, index }) => {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.5, delay: (index % 2) * 0.08 }}
      className="card-box card-box-hover rounded-2xl overflow-hidden flex flex-col group"
    >
      {/* Visual Canvas Area */}
      <div className="relative w-full min-h-[270px] sm:min-h-[296px] p-3 sm:p-4 bg-theme-card-subtle border-b border-theme">
        {project.imageSrc ? (
          <div className="w-full h-[248px] sm:h-[264px] rounded-xl border border-theme overflow-hidden bg-theme-surface shadow-sm">
            <img
              src={project.imageSrc}
              alt={project.imageAlt || `${project.title} preview`}
              width={1024}
              height={640}
              loading="lazy"
              decoding="async"
              className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
            />
          </div>
        ) : project.visualType === 'monsoon' ? (
          <MonsoonVisual />
        ) : (
          <SmartKhanaVisual />
        )}
      </div>

      {/* Card Body */}
      <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between space-y-6">
        <div>
          <div className="flex items-center justify-between gap-2 mb-2.5">
            <span className="text-[11px] font-mono font-semibold text-theme-accent uppercase tracking-[0.2em]">
              {project.category}
            </span>
            <span className="text-xs font-mono text-theme-muted font-bold">0{index + 1}</span>
          </div>

          <h3 className="font-serif-editorial text-2xl sm:text-3xl font-semibold text-theme-primary tracking-tight">
            {project.title}
          </h3>

          <p className="mt-2.5 text-theme-secondary text-sm sm:text-base leading-relaxed">
            {project.description}
          </p>

          <div className="flex flex-wrap gap-1.5 mt-4">
            {project.technologies.map((tech) => (
              <span
                key={tech}
                className="px-2.5 py-1 rounded-full bg-theme-card-subtle border border-theme text-[11px] font-mono text-theme-secondary"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        {/* Expandable Key Features Section */}
        <div className="pt-3.5 border-t border-theme-subtle">
          <button
            type="button"
            onClick={() => setIsExpanded(!isExpanded)}
            aria-expanded={isExpanded}
            className="w-full flex items-center justify-between text-xs sm:text-sm font-mono text-theme-muted hover:text-theme-accent py-1 transition-colors cursor-pointer"
          >
            <span className="flex items-center gap-2 font-medium">
              <Layers className="w-4 h-4" />
              {isExpanded ? 'Hide Architecture & Features' : 'View Architecture & Features'} (
              {project.features.length})
            </span>
            {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
          </button>

          <AnimatePresence>
            {isExpanded && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.25 }}
                className="overflow-hidden"
              >
                <div className="mt-3.5 space-y-2.5 text-xs sm:text-sm text-theme-secondary bg-theme-card-subtle rounded-xl p-4 border border-theme">
                  <div className="text-[11px] font-mono text-theme-muted uppercase tracking-wider mb-1 font-semibold">
                    Key Features &amp; Deliverables:
                  </div>
                  {project.features.map((feat, i) => (
                    <div key={i} className="flex items-start gap-2.5">
                      <Check className="w-4 h-4 text-theme-accent shrink-0 mt-0.5" />
                      <span className="leading-relaxed">{feat}</span>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Action Buttons Footer */}
        <div className="flex flex-wrap items-center gap-3 pt-1">
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 min-w-[140px] px-5 py-2.5 rounded-full bg-[var(--accent-cream)] hover:opacity-90 text-[var(--bg-primary)] font-semibold text-xs sm:text-sm flex items-center justify-center gap-2 shadow-sm transition-all hover:-translate-y-0.5"
            >
              <ExternalLink className="w-4 h-4" />
              <span>{project.liveLabel || 'Live Application'}</span>
            </a>
          )}

          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 min-w-[140px] px-5 py-2.5 rounded-full bg-theme-card-subtle border border-theme hover:border-[#7eb2ff]/50 text-theme-primary font-medium text-xs sm:text-sm flex items-center justify-center gap-2 transition-all hover:-translate-y-0.5"
            >
              <GithubIcon className="w-4 h-4" />
              <span>Source Code</span>
            </a>
          )}

          {!project.liveUrl && (
            <div className="flex-1 px-5 py-2.5 rounded-full bg-theme-card-subtle border border-theme text-theme-muted text-xs font-mono flex items-center justify-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#7eb2ff]" />
              <span>Enterprise Platform Project</span>
            </div>
          )}
        </div>
      </div>
    </motion.article>
  );
};
