import React from 'react';
import { GraduationCap, Calendar, Award, BookOpen } from 'lucide-react';
import { motion } from 'framer-motion';
import { EDUCATION_DATA } from '../data/portfolioData';

export const Education: React.FC = () => {
  return (
    <motion.div
      id="education"
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.45 }}
      className="rounded-2xl bg-white/42 backdrop-blur-md border border-white/65 p-5 sm:p-6 shadow-[0_18px_42px_-16px_rgba(15,35,68,0.2)] flex flex-col justify-between space-y-5"
    >
      <div className="space-y-3">
        <div className="flex items-center justify-between gap-2">
          <div className="inline-flex items-center gap-2 text-[11px] font-mono uppercase tracking-[0.22em] text-[#152847] font-semibold">
            <GraduationCap className="w-4 h-4 text-[#1d468a]" />
            <span>EDUCATION</span>
          </div>
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#0f172a] text-[#f4efe4] text-[11px] font-mono font-semibold">
            <Award className="w-3 h-3 text-[#e89b6c]" />
            <span>{EDUCATION_DATA.score}</span>
          </span>
        </div>

        <div>
          <h3 className="font-serif-editorial text-2xl sm:text-3xl font-medium text-[#0b1322] leading-snug">
            {EDUCATION_DATA.degree}
          </h3>
          <p className="text-sm sm:text-base font-medium text-[#1b3a6f] mt-1">
            {EDUCATION_DATA.institution}
          </p>
        </div>

        <div className="inline-flex items-center gap-2 text-xs font-mono text-[#1e3252]">
          <Calendar className="w-3.5 h-3.5 text-[#1d468a]" />
          <span>{EDUCATION_DATA.period}</span>
        </div>
      </div>

      {EDUCATION_DATA.highlights && EDUCATION_DATA.highlights.length > 0 && (
        <div className="space-y-2 pt-3 border-t border-[#152847]/15">
          <div className="inline-flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-wider text-[#17315a]">
            <BookOpen className="w-3.5 h-3.5" />
            <span>Academic Focus &amp; Coursework</span>
          </div>
          <ul className="space-y-1.5">
            {EDUCATION_DATA.highlights.map((item) => (
              <li key={item} className="text-xs sm:text-sm text-[#15253d] leading-relaxed">
                &bull; {item}
              </li>
            ))}
          </ul>
        </div>
      )}
    </motion.div>
  );
};
