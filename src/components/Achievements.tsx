import React from 'react';
import { Trophy, Users } from 'lucide-react';
import { motion } from 'framer-motion';
import { ACHIEVEMENTS } from '../data/portfolioData';

export const Achievements: React.FC = () => {
  return (
    <motion.div
      id="achievements"
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.45, delay: 0.08 }}
      className="rounded-2xl bg-white/42 backdrop-blur-md border border-white/65 p-5 sm:p-6 shadow-[0_18px_42px_-16px_rgba(15,35,68,0.2)] flex flex-col justify-between space-y-4"
    >
      <div>
        <div className="inline-flex items-center gap-2 text-[11px] font-mono uppercase tracking-[0.22em] text-[#152847] font-semibold mb-1.5">
          <Trophy className="w-4 h-4 text-[#1d468a]" />
          <span>LEADERSHIP &amp; ACTIVITIES</span>
        </div>
        <h3 className="font-serif-editorial text-2xl sm:text-3xl font-medium text-[#0b1322]">
          Beyond the Code
        </h3>
      </div>

      <div className="space-y-3">
        {ACHIEVEMENTS.map((item, idx) => {
          const Icon = idx === 0 ? Users : Trophy;
          return (
            <div
              key={item.title}
              className="rounded-xl bg-white/55 border border-white/75 p-4 space-y-1.5"
            >
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <div className="w-7 h-7 rounded-lg bg-[#0f172a] text-[#f4efe4] flex items-center justify-center shrink-0">
                    <Icon className="w-3.5 h-3.5" />
                  </div>
                  <h4 className="text-sm sm:text-base font-semibold text-[#0b1322]">
                    {item.title}
                  </h4>
                </div>
                <span className="px-2.5 py-0.5 rounded-full bg-[#1d468a]/15 text-[#132c57] text-[11px] font-mono font-semibold shrink-0">
                  {item.metric}
                </span>
              </div>
              <p className="text-xs sm:text-sm text-[#172842] leading-relaxed">
                {item.description}
              </p>
            </div>
          );
        })}
      </div>
    </motion.div>
  );
};
