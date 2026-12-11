import React, { useEffect, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  ArrowUpRight,
  X,
  Check,
  ExternalLink,
  Award,
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { PROJECTS, SKILL_CATEGORIES, ACHIEVEMENTS, PERSONAL_INFO } from '../data/portfolioData';
import { MonsoonVisual } from './MonsoonVisual';
import { SmartKhanaVisual } from './SmartKhanaVisual';
import { GithubIcon } from './Icons';
import portraitGirl from '../assets/portrait-girl.png';

interface ScreeningSlide {
  id: string;
  eyebrow: string;
  title: string;
  description: string;
  theme: 'obsidian' | 'cream' | 'crimson' | 'matrix';
  projectIndex?: number;
}

const SCREENING_SLIDES: ScreeningSlide[] = [
  {
    id: 'cims',
    eyebrow: 'EDUCATIONAL INSTITUTION PORTAL',
    title: 'CIMS – College Website',
    description:
      'Responsive multi-page Next.js App Router portal covering 4 academic programs, online admission enquiries, placements, training videos, and campus gallery.',
    theme: 'cream',
    projectIndex: 3,
  },
  {
    id: 'skills-matrix',
    eyebrow: 'TECHNICAL STACK MATRIX',
    title: 'My Skillset Matrix',
    description:
      'Categorized engineering matrix covering JavaScript, TypeScript, React.js, Node.js, MongoDB, SQL, Git/Vercel, and Salesforce Apex automation.',
    theme: 'matrix',
  },
  {
    id: 'swaad',
    eyebrow: 'FOOD ORDERING WEB APP',
    title: 'Swaad – Cloud Kitchen',
    description:
      '84-item menu across 14 categories with instant pill filtering, interactive Honest Prices carousel, live cart drawer, and GPS delivery detection.',
    theme: 'cream',
    projectIndex: 2,
  },
  {
    id: 'crimson-services',
    eyebrow: 'PERSONAL PORTFOLIO & LEADERSHIP',
    title: 'Services & Impact',
    description:
      'Bold crimson-and-black showcase pairing full-stack & Salesforce engineering with campus event leadership and varsity basketball captaincy.',
    theme: 'crimson',
  },
  {
    id: 'monsoon',
    eyebrow: 'FULL STACK MUSIC APP',
    title: 'Monsoon 90s Café',
    description:
      "Responsive music web app inspired by Kolkata's monsoon atmosphere with live sound wave visualizations, playlists, and seamless playback.",
    theme: 'obsidian',
    projectIndex: 0,
  },
  {
    id: 'smartkhana',
    eyebrow: 'ENTERPRISE CRM SYSTEM',
    title: 'SmartKhana Platform',
    description:
      'Salesforce-based food inventory, request lifecycle, dynamic allocation, and delivery tracking built with Apex, SOQL, Flows, and Validation Rules.',
    theme: 'obsidian',
    projectIndex: 1,
  },
];

export const SelectedWork: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const total = SCREENING_SLIDES.length;
  const activeSlide = SCREENING_SLIDES[activeIndex];
  const activeProject =
    activeSlide.projectIndex !== undefined ? PROJECTS[activeSlide.projectIndex] : undefined;

  const prevSlide = () => setActiveIndex((prev) => (prev - 1 + total) % total);
  const nextSlide = () => setActiveIndex((prev) => (prev + 1) % total);

  // Close Full-Screen Modal on Escape key
  useEffect(() => {
    if (!isModalOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsModalOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isModalOpen]);

  const formatCounter = (n: number) => `0${n + 1}`;

  const renderSlidePreview = (slide: ScreeningSlide) => {
    if (slide.projectIndex !== undefined) {
      const proj = PROJECTS[slide.projectIndex];
      if (proj.imageSrc) {
        return (
          <div className="w-full h-full flex flex-col bg-[#f4efe4] text-[#11151e] overflow-hidden">
            <div className="px-4 py-3 border-b border-black/10 flex items-center justify-between bg-[#ede6d8]">
              <span className="font-serif-editorial text-lg sm:text-xl font-semibold truncate">
                {proj.title}
              </span>
              <span className="text-[10px] font-mono uppercase tracking-widest px-2.5 py-0.5 rounded-full bg-[#11151e] text-[#f4efe4] shrink-0">
                Live App
              </span>
            </div>
            <div className="relative flex-1 overflow-hidden bg-[#ebe3d3]">
              <img
                src={proj.imageSrc}
                alt={proj.imageAlt || proj.title}
                className="w-full h-full object-cover object-top"
              />
            </div>
          </div>
        );
      }
      if (proj.visualType === 'monsoon') {
        return (
          <div className="w-full h-full p-3 sm:p-4 bg-[#070c16]">
            <MonsoonVisual />
          </div>
        );
      }
      return (
        <div className="w-full h-full p-3 sm:p-4 bg-[#070c16]">
          <SmartKhanaVisual />
        </div>
      );
    }

    if (slide.theme === 'matrix') {
      return (
        <div className="w-full h-full p-4 sm:p-6 bg-[#080b12] text-[#f4f1ea] flex flex-col justify-between">
          <div className="flex items-center justify-between border-b border-white/10 pb-2.5">
            <span className="font-serif-editorial text-lg font-medium">{PERSONAL_INFO.name}</span>
            <span className="text-[10px] font-mono uppercase tracking-widest text-[#e89b6c]">
              MY SKILLSET
            </span>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 my-auto py-2">
            {SKILL_CATEGORIES.slice(0, 6).map((cat) => (
              <div
                key={cat.category}
                className="p-2.5 rounded-lg bg-white/[0.03] border border-white/10 space-y-1.5"
              >
                <div className="text-[9px] font-mono uppercase tracking-wider text-[#9db4d8] truncate">
                  {cat.category}
                </div>
                {cat.skills.slice(0, 3).map((sk, idx) => (
                  <div key={sk.name} className="space-y-0.5">
                    <div className="text-[10px] text-[#f4f1ea] truncate">{sk.name}</div>
                    <div className="h-[2px] w-full bg-white/10 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-[#ff6b4a] to-[#e89b6c]"
                        style={{ width: `${92 - idx * 11}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            ))}
          </div>
          <div className="flex justify-between text-[10px] font-mono text-[#7c8da8] border-t border-white/10 pt-2">
            <span>{SKILL_CATEGORIES.length} Core Domains</span>
            <span>Full Stack &amp; Salesforce</span>
          </div>
        </div>
      );
    }

    // Crimson & Black card featuring portrait + red radial glow (matches step_6.png & step_54_shot_13.png)
    return (
      <div className="relative w-full h-full p-5 sm:p-7 bg-gradient-to-br from-[#1f080d] via-[#0c0c14] to-[#080b12] text-[#f4f1ea] flex flex-col justify-between overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-56 h-56 rounded-full bg-[radial-gradient(circle,rgba(220,58,48,0.42)_0%,transparent_72%)] blur-xl"
        />
        <div className="relative flex items-center justify-between text-[10px] font-mono uppercase tracking-widest text-[#f59c90]">
          <span>{PERSONAL_INFO.name}</span>
          <span>Services &amp; Leadership</span>
        </div>

        <div className="relative grid grid-cols-12 gap-3 items-center my-auto">
          <div className="col-span-7 space-y-2.5">
            <div className="font-serif-editorial text-2xl sm:text-3xl font-semibold leading-none">
              Services
            </div>
            <div className="space-y-1.5 text-[11px] text-[#e1d8d8]">
              <div className="p-2 rounded-lg bg-black/45 border border-white/10">
                Full-Stack Web Development (React, Node.js, MongoDB)
              </div>
              <div className="p-2 rounded-lg bg-black/45 border border-white/10">
                Salesforce CRM &amp; Apex Automation
              </div>
              <div className="flex items-center gap-1.5 text-[10px] font-mono text-[#ff8470] pt-0.5">
                <Award className="w-3.5 h-3.5" />
                <span>{ACHIEVEMENTS[0].metric} • {ACHIEVEMENTS[1].metric}</span>
              </div>
            </div>
          </div>

          <div className="col-span-5 flex justify-center">
            <img
              src={portraitGirl}
              alt=""
              aria-hidden="true"
              className="w-32 sm:w-36 h-auto object-contain drop-shadow-[0_12px_28px_rgba(220,58,48,0.35)]"
            />
          </div>
        </div>

        <div className="relative flex items-center justify-between text-[10px] font-mono text-[#a3acb9] border-t border-white/10 pt-2">
          <span>JadeQuest • Capgemini</span>
          <span>{PERSONAL_INFO.experienceTimeline}</span>
        </div>
      </div>
    );
  };

  return (
    <section
      id="work"
      className="py-20 lg:py-28 relative bg-[#060a13]/92 text-[#f4f1ea] overflow-hidden border-y border-white/10"
    >
      {/* Ambient Radial Stage Spotlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[min(95vw,880px)] h-[460px] rounded-full bg-[radial-gradient(circle,rgba(126,178,255,0.14)_0%,rgba(232,155,108,0.06)_48%,transparent_75%)] blur-3xl"
      />

      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 relative z-10">
        {/* Top Screening Bar */}
        <div className="flex items-center justify-between gap-4 mb-10 sm:mb-14">
          <div className="inline-flex items-center gap-2 text-[11px] font-mono uppercase tracking-[0.26em] text-[#8cbaff]">
            <span className="w-1.5 h-1.5 rounded-full bg-[#8cbaff]" />
            <span>SELECTED WORK</span>
          </div>

          <div className="hidden sm:inline-flex items-center gap-2 text-[11px] font-mono uppercase tracking-[0.26em] text-[#8696b2]">
            <span className="w-1.5 h-1.5 rounded-full bg-[#e89b6c] animate-pulse" />
            <span>NOW SCREENING</span>
          </div>

          <div className="font-serif-editorial text-2xl sm:text-4xl font-light tracking-tight text-[#f4f1ea]">
            <span>{formatCounter(activeIndex)}</span>
            <span className="text-[#697894] mx-1">/</span>
            <span className="text-[#697894] text-xl sm:text-2xl">0{total}</span>
          </div>
        </div>

        {/* 3D Curved Perspective Carousel Stage */}
        <div className="relative" style={{ perspective: '1300px' }}>
          {/* Desktop 3-Card Stage */}
          <div className="hidden md:flex items-center justify-center relative h-[350px] lg:h-[390px]">
            {SCREENING_SLIDES.map((slide, idx) => {
              let offset = idx - activeIndex;
              if (offset > total / 2) offset -= total;
              if (offset < -total / 2) offset += total;

              const isCenter = offset === 0;
              if (Math.abs(offset) > 1) return null;

              return (
                <motion.div
                  key={slide.id}
                  initial={false}
                  animate={{
                    x: offset === 0 ? '0%' : offset < 0 ? '-68%' : '68%',
                    scale: isCenter ? 1 : 0.78,
                    rotateY: offset === 0 ? 0 : offset < 0 ? 22 : -22,
                    opacity: isCenter ? 1 : 0.56,
                    zIndex: isCenter ? 20 : 10,
                  }}
                  transition={{ type: 'spring', stiffness: 210, damping: 24 }}
                  onClick={() => {
                    if (!isCenter) setActiveIndex(idx);
                  }}
                  className={`absolute w-[520px] lg:w-[600px] h-[310px] lg:h-[350px] rounded-2xl overflow-hidden border shadow-[0_30px_70px_-15px_rgba(0,0,0,0.85)] ${
                    isCenter
                      ? 'border-white/25 cursor-default'
                      : 'border-white/10 cursor-pointer hover:opacity-85'
                  }`}
                >
                  {renderSlidePreview(slide)}
                </motion.div>
              );
            })}
          </div>

          {/* Mobile Single-Card Stage */}
          <div className="md:hidden">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeSlide.id}
                initial={{ opacity: 0, x: 24 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -24 }}
                transition={{ duration: 0.25 }}
                className="w-full h-[290px] sm:h-[340px] rounded-2xl overflow-hidden border border-white/20 shadow-2xl"
              >
                {renderSlidePreview(activeSlide)}
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Glossy Mirror Floor Horizon + Reflection */}
          <div className="relative mt-2 h-16 sm:h-24 overflow-hidden pointer-events-none select-none">
            <div className="w-full h-px bg-gradient-to-r from-transparent via-white/30 to-transparent" />
            <div
              aria-hidden="true"
              className="mx-auto w-full max-w-[600px] h-28 origin-top -scale-y-100 opacity-45 blur-[2px] reflection-mask"
            >
              {renderSlidePreview(activeSlide)}
            </div>
          </div>
        </div>

        {/* Bottom Caption, Navigation Controls & WATCH FULL SCREEN CTA */}
        <div className="mt-4 pt-6 border-t border-white/10 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          <div className="lg:col-span-4">
            <div className="text-[10px] font-mono uppercase tracking-[0.24em] text-[#8cbaff] mb-1">
              {activeSlide.eyebrow}
            </div>
            <h3 className="font-serif-editorial text-2xl sm:text-3xl font-medium text-[#f4f1ea]">
              {activeSlide.title}
            </h3>
          </div>

          <div className="lg:col-span-4">
            <p className="text-xs sm:text-sm text-[#aebad0] leading-relaxed">
              {activeSlide.description}
            </p>
          </div>

          <div className="lg:col-span-4 flex flex-wrap items-center lg:justify-end gap-3">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={prevSlide}
                className="w-9 h-9 rounded-full border border-white/15 bg-white/5 hover:bg-white/15 flex items-center justify-center text-[#f4f1ea] transition-colors cursor-pointer"
                aria-label="Previous screening slide"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={nextSlide}
                className="w-9 h-9 rounded-full border border-white/15 bg-white/5 hover:bg-white/15 flex items-center justify-center text-[#f4f1ea] transition-colors cursor-pointer"
                aria-label="Next screening slide"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>

            <button
              type="button"
              onClick={() => setIsModalOpen(true)}
              className="px-5 py-2.5 rounded-full bg-white/10 hover:bg-[#f4efe4] text-[#f4f1ea] hover:text-[#0c1220] border border-white/20 text-[11px] font-mono uppercase tracking-[0.18em] font-semibold inline-flex items-center gap-2 transition-all cursor-pointer"
            >
              <span>WATCH FULL SCREEN</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Slide Indicator Dots */}
        <div className="mt-6 flex items-center justify-center gap-2">
          {SCREENING_SLIDES.map((s, idx) => (
            <button
              key={s.id}
              type="button"
              onClick={() => setActiveIndex(idx)}
              aria-label={`Select slide ${idx + 1}: ${s.title}`}
              className={`h-1.5 rounded-full transition-all cursor-pointer ${
                idx === activeIndex ? 'w-8 bg-[#7eb2ff]' : 'w-2 bg-white/20 hover:bg-white/40'
              }`}
            />
          ))}
        </div>
      </div>

      {/* High z-index Full-Screen Screening Modal (Above Navbar, supports Escape & backdrop close) */}
      <AnimatePresence>
        {isModalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsModalOpen(false)}
            className="fixed inset-0 z-[100] bg-black/85 backdrop-blur-md flex items-center justify-center p-4 sm:p-6"
            role="dialog"
            aria-modal="true"
            aria-label={`${activeSlide.title} full screen details`}
          >
            <motion.div
              initial={{ scale: 0.96, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.96, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-3xl bg-[#0b111d] border border-white/15 shadow-2xl text-[#f4f1ea]"
            >
              <div className="sticky top-0 z-10 flex items-center justify-between px-6 py-4 bg-[#0b111d]/95 backdrop-blur-md border-b border-white/10">
                <div>
                  <div className="text-[10px] font-mono uppercase tracking-[0.22em] text-[#8cbaff]">
                    {activeSlide.eyebrow} • {formatCounter(activeIndex)} / 0{total}
                  </div>
                  <h3 className="font-serif-editorial text-2xl sm:text-3xl font-medium">
                    {activeSlide.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="p-2 rounded-full bg-white/10 hover:bg-white/20 text-[#f4f1ea] cursor-pointer"
                  aria-label="Close full screen modal"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="p-6 sm:p-8 space-y-6">
                <div className="h-[280px] sm:h-[380px] rounded-2xl overflow-hidden border border-white/12">
                  {renderSlidePreview(activeSlide)}
                </div>

                <p className="text-sm sm:text-base text-[#c5d0e3] leading-relaxed">
                  {activeProject ? activeProject.description : activeSlide.description}
                </p>

                {activeProject && (
                  <>
                    <div className="flex flex-wrap gap-2">
                      {activeProject.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="px-3 py-1 rounded-full bg-white/5 border border-white/12 text-xs font-mono text-[#c8d5ea]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <div className="rounded-2xl bg-white/[0.03] border border-white/10 p-5 space-y-2.5">
                      <div className="text-xs font-mono uppercase tracking-wider text-[#8cbaff] mb-2">
                        Architecture &amp; Deliverables
                      </div>
                      {activeProject.features.map((feat, i) => (
                        <div key={i} className="flex items-start gap-2.5 text-sm text-[#d4dced]">
                          <Check className="w-4 h-4 text-[#7eb2ff] shrink-0 mt-0.5" />
                          <span>{feat}</span>
                        </div>
                      ))}
                    </div>

                    <div className="flex flex-wrap gap-3 pt-2">
                      {activeProject.liveUrl && (
                        <a
                          href={activeProject.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="px-6 py-3 rounded-full bg-[#f4efe4] text-[#0c1220] hover:bg-white font-semibold text-sm inline-flex items-center gap-2"
                        >
                          <ExternalLink className="w-4 h-4" />
                          <span>{activeProject.liveLabel || 'View Live Application'}</span>
                        </a>
                      )}
                      {activeProject.githubUrl && (
                        <a
                          href={activeProject.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="px-6 py-3 rounded-full bg-white/10 hover:bg-white/20 border border-white/15 text-sm font-medium inline-flex items-center gap-2"
                        >
                          <GithubIcon className="w-4 h-4" />
                          <span>Source Code</span>
                        </a>
                      )}
                    </div>
                  </>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
