import React, { useState } from 'react';
import {
  Code2,
  Layout,
  Server,
  Database,
  Wrench,
  Cloud,
  Cpu,
  Search,
} from 'lucide-react';
import { motion } from 'framer-motion';
import { SKILL_CATEGORIES } from '../data/portfolioData';

const categoryIconMap: Record<string, React.ReactNode> = {
  Languages: <Code2 className="w-4 h-4 text-theme-accent" />,
  Frontend: <Layout className="w-4 h-4 text-theme-accent" />,
  Backend: <Server className="w-4 h-4 text-theme-accent" />,
  Databases: <Database className="w-4 h-4 text-theme-accent" />,
  'Software Engineering': <Cpu className="w-4 h-4 text-theme-accent" />,
  'Tools & Development': <Wrench className="w-4 h-4 text-theme-accent" />,
  'Enterprise / CRM': <Cloud className="w-4 h-4 text-theme-accent" />,
};

export const Skills: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const categories = ['All', ...SKILL_CATEGORIES.map((c) => c.category)];

  const filteredCategories = SKILL_CATEGORIES.filter((cat) => {
    if (selectedCategory !== 'All' && cat.category !== selectedCategory) {
      return false;
    }
    if (!searchQuery.trim()) return true;
    const q = searchQuery.toLowerCase();
    const hasCategoryMatch = cat.category.toLowerCase().includes(q);
    const hasSkillMatch = cat.skills.some((s) => s.name.toLowerCase().includes(q));
    return hasCategoryMatch || hasSkillMatch;
  });

  return (
    <section
      id="skills"
      className="py-20 lg:py-28 relative bg-theme-secondary border-y border-theme-subtle transition-colors duration-200"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <div className="inline-flex items-center gap-2 text-[11px] font-mono text-theme-accent uppercase tracking-[0.26em] mb-3">
              <span className="w-1.5 h-1.5 rounded-full bg-[#7eb2ff]" />
              <span>COMPETENCIES</span>
            </div>
            <h2 className="font-serif-editorial section-editorial-clamp font-medium text-theme-primary">
              Technical <span className="italic text-[#7eb2ff] font-normal">Skills.</span>
            </h2>
            <p className="mt-3 text-theme-secondary max-w-lg text-sm sm:text-base leading-relaxed">
              Core technologies, engineering practices, and tools used in active development.
            </p>
          </div>

          {/* Search Input */}
          <div className="relative w-full md:w-76">
            <Search className="w-4 h-4 text-theme-muted absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              placeholder="Search skills (e.g., React)..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              aria-label="Search technical skills"
              className="w-full pl-10 pr-4 py-2.5 text-sm bg-theme-surface/85 border border-theme rounded-full text-theme-primary placeholder-theme-muted focus:outline-none focus:border-[#7eb2ff] font-mono transition-colors"
            />
          </div>
        </div>

        {/* Category Pills Filter */}
        <div className="flex items-center gap-2 overflow-x-auto pb-3 mb-8 scrollbar-none">
          {categories.map((cat) => {
            const isActive = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-1.5 rounded-full text-xs font-mono whitespace-nowrap transition-all duration-200 cursor-pointer ${
                  isActive
                    ? 'bg-[var(--accent-cream)] text-[var(--bg-primary)] font-semibold shadow-sm'
                    : 'bg-theme-surface/75 border border-theme text-theme-secondary hover:text-theme-primary hover:border-[#7eb2ff]/40'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Skills Cards Grid */}
        {filteredCategories.length === 0 ? (
          <div className="card-box rounded-2xl p-8 text-center text-sm font-mono text-theme-muted">
            No skills matched &ldquo;{searchQuery}&rdquo;. Try clearing your filter.
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredCategories.map((catGroup, idx) => (
              <motion.div
                key={catGroup.category}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, delay: (idx % 3) * 0.06 }}
                className="card-box card-box-hover rounded-2xl p-6 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-3 mb-2.5">
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="w-9 h-9 rounded-xl bg-accent-subtle border border-theme flex items-center justify-center shrink-0">
                        {categoryIconMap[catGroup.category] || (
                          <Code2 className="w-4 h-4 text-theme-accent" />
                        )}
                      </div>
                      <h3 className="font-serif-editorial text-xl sm:text-2xl font-semibold text-theme-primary truncate">
                        {catGroup.category}
                      </h3>
                    </div>
                    <span className="text-[11px] font-mono text-theme-muted shrink-0">
                      0{idx + 1}
                    </span>
                  </div>
                  <p className="text-xs sm:text-sm text-theme-muted mb-5 leading-relaxed">
                    {catGroup.description}
                  </p>
                </div>

                {/* Skills Chips */}
                <div className="flex flex-wrap gap-2 pt-3.5 border-t border-theme-subtle">
                  {catGroup.skills.map((skill) => {
                    const isSearched =
                      searchQuery.trim().length > 0 &&
                      skill.name.toLowerCase().includes(searchQuery.toLowerCase());

                    return (
                      <span
                        key={skill.name}
                        className={`px-3 py-1 rounded-full text-xs font-mono transition-all duration-200 ${
                          isSearched
                            ? 'bg-[var(--accent-cream)] text-[var(--bg-primary)] font-bold scale-105'
                            : skill.highlight
                            ? 'bg-accent-subtle border border-theme text-theme-accent font-semibold'
                            : 'bg-theme-card-subtle border border-theme text-theme-secondary hover:text-theme-primary'
                        }`}
                      >
                        {skill.name}
                      </span>
                    );
                  })}
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};
