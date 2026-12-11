import React from 'react';
import { GraduationCap, Users, Trophy } from 'lucide-react';
import { motion } from 'framer-motion';
import { ACHIEVEMENTS, EDUCATION_DATA } from '../data/portfolioData';

export const Recognition: React.FC = () => {
  const clubCoordinator = ACHIEVEMENTS[0];
  const basketballCaptain = ACHIEVEMENTS[1];

  const cards = [
    {
      id: 'academic-dgpa',
      eyebrow: 'B.TECH ACADEMIC RECORD',
      stat: '7.33',
      unit: 'DGPA / 10',
      title: EDUCATION_DATA.institution,
      subtitle: `${EDUCATION_DATA.degree} (2021 – 2025)`,
      detail:
        'Consistent four-year undergraduate engineering foundation combining electronics instrumentation, software engineering principles, and practical system development.',
      icon: GraduationCap,
      accent: 'text-[#7eb2ff]',
      glow: 'from-[#7eb2ff]/25',
    },
    {
      id: 'club-coordinator',
      eyebrow: 'STUDENT LEADERSHIP',
      stat: '200+',
      unit: clubCoordinator?.metric || 'Students Mentored',
      title: clubCoordinator?.title || 'Club Coordinator',
      subtitle: 'Technical Workshops & Campus Community',
      detail:
        clubCoordinator?.description ||
        'Coordinated student coding clubs, peer workshops, and campus technical events impacting over 200 peers.',
      icon: Users,
      accent: 'text-[#e89b6c]',
      glow: 'from-[#e89b6c]/25',
    },
    {
      id: 'basketball-captain',
      eyebrow: 'VARSITY ATHLETICS',
      stat: '12',
      unit: basketballCaptain?.metric || 'Team Finalist',
      title: basketballCaptain?.title || 'College Basketball Captain',
      subtitle: 'Inter-College Tournament Finalist',
      detail:
        basketballCaptain?.description ||
        'Led the 12-member college basketball squad with tactical court communication and disciplined team preparation.',
      icon: Trophy,
      accent: 'text-[#a7ccff]',
      glow: 'from-[#a7ccff]/25',
    },
  ];

  return (
    <section
      id="recognition"
      className="py-20 lg:py-24 relative bg-transparent overflow-hidden transition-colors duration-200"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 relative z-10 space-y-12">
        {/* Editorial Heading (matches reel step_56_shot_1.png) */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <div className="inline-flex items-center gap-2 text-[11px] font-mono text-theme-accent uppercase tracking-[0.26em] mb-3">
              <span className="w-1.5 h-1.5 rounded-full bg-[#7eb2ff]" />
              <span>RECOGNITION</span>
            </div>
            <h2 className="font-serif-editorial section-editorial-clamp font-medium text-theme-primary">
              The numbers{' '}
              <span className="italic text-theme-accent font-normal">and the paper.</span>
            </h2>
          </div>

          <p className="text-sm sm:text-base text-theme-secondary max-w-md">
            Measurable milestones across academic rigor, technical community leadership, and varsity
            team captaincy.
          </p>
        </div>

        {/* 3 Recognition Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {cards.map((card, idx) => {
            const Icon = card.icon;
            return (
              <motion.article
                key={card.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
                className="card-box card-box-hover rounded-2xl p-6 sm:p-7 flex flex-col justify-between relative overflow-hidden"
              >
                <div
                  aria-hidden="true"
                  className={`pointer-events-none absolute -top-12 -right-12 w-36 h-36 rounded-full bg-gradient-to-br ${card.glow} to-transparent blur-2xl`}
                />

                <div className="space-y-5 relative z-10">
                  <div className="flex items-center justify-between gap-3">
                    <span className="text-[10px] font-mono uppercase tracking-[0.22em] text-theme-muted">
                      {card.eyebrow}
                    </span>
                    <div className="w-9 h-9 rounded-xl bg-theme-surface/90 border border-theme flex items-center justify-center">
                      <Icon className={`w-4 h-4 ${card.accent}`} />
                    </div>
                  </div>

                  <div>
                    <div className="flex items-baseline gap-2.5">
                      <span className="font-serif-editorial text-5xl sm:text-6xl font-medium tracking-tight text-theme-primary leading-none">
                        {card.stat}
                      </span>
                      <span className={`text-xs font-mono uppercase tracking-wider ${card.accent}`}>
                        {card.unit}
                      </span>
                    </div>
                  </div>

                  <div className="space-y-1.5 pt-2 border-t border-theme-subtle">
                    <h3 className="text-base sm:text-lg font-semibold text-theme-primary leading-snug">
                      {card.title}
                    </h3>
                    <div className="text-xs font-mono text-theme-accent">{card.subtitle}</div>
                    <p className="text-xs sm:text-sm text-theme-secondary leading-relaxed pt-1">
                      {card.detail}
                    </p>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
