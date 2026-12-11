import React from 'react';
import { Check, MapPin, Calendar, GraduationCap } from 'lucide-react';
import { motion } from 'framer-motion';
import { PERSONAL_INFO, EDUCATION_DATA } from '../data/portfolioData';
import portraitGirl from '../assets/portrait-girl.png';

export const About: React.FC = () => {
  return (
    <section
      id="about"
      className="py-20 lg:py-28 relative bg-sky-editorial text-[#0f172a] overflow-hidden transition-colors duration-200"
    >
      {/* Subtle drifting light highlights matching the continuous background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-20 right-0 w-[460px] h-[460px] rounded-full bg-[radial-gradient(circle,rgba(255,255,255,0.34)_0%,transparent_70%)] blur-3xl"
      />

      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column: Arched Sky-Blue Portrait Frame (matches step_52_shot_11.png) */}
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5 flex justify-center"
          >
            <div className="relative w-full max-w-[360px] sm:max-w-[400px] rounded-t-[200px] rounded-b-3xl bg-white/30 backdrop-blur-md border border-white/50 p-5 sm:p-6 shadow-[0_30px_70px_-20px_rgba(15,35,68,0.28)]">
              <div className="relative rounded-t-[170px] rounded-b-2xl overflow-hidden bg-gradient-to-b from-[#256fd1] via-[#3d89e3] to-[#68a6eb] pt-6 px-3 flex items-end justify-center">
                {/* Circular Luminous Halo Behind Portrait */}
                <div
                  aria-hidden="true"
                  className="absolute top-6 left-1/2 -translate-x-1/2 w-56 h-56 sm:w-64 sm:h-64 rounded-full bg-[radial-gradient(circle,rgba(255,235,205,0.38)_0%,rgba(28,96,196,0.2)_62%,transparent_78%)]"
                />
                <img
                  src={portraitGirl}
                  alt={`${PERSONAL_INFO.name} portrait`}
                  className="relative z-10 w-full max-w-[290px] sm:max-w-[320px] h-auto object-contain drop-shadow-[0_18px_36px_rgba(10,30,68,0.35)]"
                />
              </div>

              {/* Subtle Bottom Card Tag */}
              <div className="mt-4 flex items-center justify-between text-[11px] font-mono text-[#132542] px-1">
                <span className="font-semibold uppercase tracking-wider">{PERSONAL_INFO.name}</span>
                <span className="opacity-80">{PERSONAL_INFO.shortTitle}</span>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Editorial Serif Bio + Metrics + Capabilities */}
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="lg:col-span-7 space-y-6"
          >
            <div>
              <div className="inline-flex items-center gap-2 text-[11px] font-mono uppercase tracking-[0.26em] text-[#152847] font-semibold mb-3">
                <span className="w-1.5 h-1.5 rounded-full bg-[#0f172a]" />
                <span>ABOUT ME</span>
              </div>

              <h2 className="font-serif-editorial text-3xl sm:text-4xl lg:text-[46px] font-medium text-[#0c1424] leading-[1.1] tracking-tight">
                I&apos;m {PERSONAL_INFO.name}, a Frontend &amp; Full-Stack developer turning ideas into{' '}
                <span className="italic text-[#f7faff] font-normal">calm, useful</span> products,
                from the database to the last pixel.
              </h2>
            </div>

            <p className="text-sm sm:text-base text-[#172842] leading-relaxed max-w-2xl">
              {PERSONAL_INFO.aboutBio} Whether building interfaces with React and TypeScript,
              managing data models in MongoDB and SQL, or engineering custom automation in Salesforce
              with Apex and Flows, I prioritize code clarity and user experience.
            </p>

            <div className="p-4 rounded-2xl bg-white/35 border border-white/50 text-xs sm:text-sm font-mono text-[#152640] italic">
              &ldquo;{PERSONAL_INFO.aboutPersonalNote}&rdquo;
            </div>

            {/* Key Facts Row (Zero label collision, responsive grid) */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1">
              <div className="rounded-2xl bg-white/35 backdrop-blur-sm border border-white/50 p-4">
                <div className="flex items-center gap-1.5 text-[10px] font-mono uppercase tracking-[0.18em] text-[#16315e] font-semibold">
                  <GraduationCap className="w-3.5 h-3.5" />
                  <span>Academic</span>
                </div>
                <div className="font-serif-editorial text-2xl font-semibold text-[#0b1322] mt-1">
                  {EDUCATION_DATA.score}
                </div>
                <div className="text-[11px] text-[#1e2f4b] truncate">
                  {EDUCATION_DATA.institution}
                </div>
              </div>

              <div className="rounded-2xl bg-white/35 backdrop-blur-sm border border-white/50 p-4">
                <div className="flex items-center gap-1.5 text-[10px] font-mono uppercase tracking-[0.18em] text-[#16315e] font-semibold">
                  <Calendar className="w-3.5 h-3.5" />
                  <span>Timeline</span>
                </div>
                <div className="font-serif-editorial text-2xl font-semibold text-[#0b1322] mt-1">
                  {PERSONAL_INFO.experienceTimeline}
                </div>
                <div className="text-[11px] text-[#1e2f4b]">Full Stack &amp; Salesforce</div>
              </div>

              <div className="rounded-2xl bg-white/35 backdrop-blur-sm border border-white/50 p-4">
                <div className="flex items-center gap-1.5 text-[10px] font-mono uppercase tracking-[0.18em] text-[#16315e] font-semibold">
                  <MapPin className="w-3.5 h-3.5" />
                  <span>Location</span>
                </div>
                <div className="font-serif-editorial text-2xl font-semibold text-[#0b1322] mt-1">
                  Bardhaman
                </div>
                <div className="text-[11px] text-[#1e2f4b]">West Bengal, India</div>
              </div>
            </div>

            {/* Hands-on Engineering Capabilities */}
            <div className="pt-2">
              <div className="text-[11px] uppercase tracking-[0.2em] text-[#152847]/80 font-mono font-semibold mb-2.5">
                Hands-on Engineering Capabilities
              </div>
              <div className="flex flex-wrap gap-2">
                {PERSONAL_INFO.experienceAreas.map((area) => (
                  <span
                    key={area}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/40 border border-white/60 text-xs font-medium text-[#0f172a]"
                  >
                    <Check className="w-3.5 h-3.5 text-[#173b75] shrink-0" />
                    <span>{area}</span>
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
