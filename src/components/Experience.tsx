import React from 'react';
import { Briefcase, Calendar, MapPin, CheckCircle2 } from 'lucide-react';
import { motion } from 'framer-motion';
import { EXPERIENCES } from '../data/portfolioData';

export const Experience: React.FC = () => {
  return (
    <div id="experience" className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
        <div>
          <div className="inline-flex items-center gap-2 text-[11px] font-mono uppercase tracking-[0.22em] text-[#152847] font-semibold mb-1.5">
            <Briefcase className="w-3.5 h-3.5" />
            <span>PROFESSIONAL EXPERIENCE</span>
          </div>
          <h3 className="font-serif-editorial text-2xl sm:text-3xl font-medium text-[#0c1424]">
            Work History
          </h3>
        </div>
        <span className="text-xs font-mono text-[#172842]/80">
          {EXPERIENCES.length} Roles &bull; Enterprise &amp; Product Engineering
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {EXPERIENCES.map((exp, idx) => (
          <motion.article
            key={`${exp.company}-${exp.role}`}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: idx * 0.08 }}
            className="rounded-2xl bg-white/42 backdrop-blur-md border border-white/65 p-5 sm:p-6 shadow-[0_18px_42px_-16px_rgba(15,35,68,0.2)] flex flex-col justify-between space-y-4"
          >
            <div className="space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span
                  className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-mono font-semibold ${
                    idx === 0
                      ? 'bg-[#0f172a] text-[#f4efe4]'
                      : 'bg-white/65 text-[#132542] border border-white/80'
                  }`}
                >
                  <span
                    className={`w-1.5 h-1.5 rounded-full ${
                      idx === 0 ? 'bg-[#7eb2ff] animate-pulse' : 'bg-[#2c5ca8]'
                    }`}
                  />
                  <span>{exp.type || (idx === 0 ? 'Current' : 'Full-time')}</span>
                </span>

                <span className="inline-flex items-center gap-1.5 text-xs font-mono text-[#172842]">
                  <Calendar className="w-3.5 h-3.5 text-[#1d468a]" />
                  <span>{exp.period}</span>
                </span>
              </div>

              <div>
                <h4 className="text-lg sm:text-xl font-semibold text-[#0b1322] leading-snug">
                  {exp.role}
                </h4>
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm font-medium text-[#1b3a6f] mt-0.5">
                  <span>{exp.company}</span>
                  {exp.location && (
                    <span className="inline-flex items-center gap-1 text-xs text-[#253b5e]">
                      <MapPin className="w-3 h-3" />
                      <span>{exp.location}</span>
                    </span>
                  )}
                </div>
              </div>

              <ul className="space-y-2 pt-1">
                {exp.responsibilities.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2 text-xs sm:text-sm text-[#15253d] leading-relaxed"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#1d468a] shrink-0 mt-1" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {exp.technologies && exp.technologies.length > 0 && (
              <div className="flex flex-wrap gap-1.5 pt-3 border-t border-[#152847]/15">
                {exp.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="px-2.5 py-1 rounded-full bg-white/55 border border-white/75 text-[11px] font-mono text-[#132542]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            )}
          </motion.article>
        ))}
      </div>
    </div>
  );
};
