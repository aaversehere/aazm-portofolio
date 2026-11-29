import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, ArrowUpRight, Code2, Sparkles, Search, X } from 'lucide-react';
import { Github } from './BrandIcons';
import TypewriterText from './TypewriterText';
import { useLanguage } from '../context/languageStore';
import { allTechnicalProjects, digitalWorks, uiText } from '../data/portfolioData';

export const ProjectArchive = ({ onBackToHome }) => {
  const { t } = useLanguage();
  const [activeTab, setActiveTab] = useState('technical'); // 'technical' | 'digital'
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedDigital, setSelectedDigital] = useState(null);

  useEffect(() => {
    if (!selectedDigital) return undefined;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setSelectedDigital(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [selectedDigital]);

  const filteredTechProjects = allTechnicalProjects.filter((proj) => {
    const q = searchQuery.toLowerCase();
    const localizedDesc = t(proj.desc).toLowerCase();
    return (
      proj.title.toLowerCase().includes(q) ||
      localizedDesc.includes(q) ||
      proj.num.includes(q) ||
      proj.stack.some((s) => s.toLowerCase().includes(q))
    );
  });

  return (
    <div className="min-h-screen pt-28 pb-32 px-4 sm:px-8 max-w-7xl mx-auto">
      {/* Top Bar Navigation */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 pb-8 border-b border-neutral-300 dark:border-neutral-800 mb-10">
        <button
          type="button"
          onClick={onBackToHome}
          className="group inline-flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-widest text-neutral-600 dark:text-neutral-400 hover:text-neutral-950 dark:hover:text-white transition-colors"
        >
          <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" />
          <span>{t(uiText.archive.backBtn)}</span>
        </button>

        {/* Tab Toggle: TECHNICAL | SOLUTIONS */}
        <div className="flex items-center p-1.5 rounded-full bg-neutral-200 dark:bg-neutral-800/80 border border-neutral-300 dark:border-neutral-700/80 shadow-inner self-start sm:self-auto">
          <button
            type="button"
            onClick={() => {
              setActiveTab('technical');
              setSearchQuery('');
            }}
            className={`flex items-center gap-2 px-5 py-2 rounded-full text-xs font-heading font-extrabold uppercase tracking-wider transition-all duration-300 ${
              activeTab === 'technical'
                ? 'bg-neutral-950 text-white dark:bg-white dark:text-neutral-950 shadow-md'
                : 'text-neutral-600 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-white'
            }`}
          >
            <Code2 className="w-3.5 h-3.5" />
            <span>{t(uiText.archive.tabTech)}</span>
          </button>

          <button
            type="button"
            onClick={() => {
              setActiveTab('digital');
              setSearchQuery('');
            }}
            className={`flex items-center gap-2 px-5 py-2 rounded-full text-xs font-heading font-extrabold uppercase tracking-wider transition-all duration-300 ${
              activeTab === 'digital'
                ? 'bg-neutral-950 text-white dark:bg-white dark:text-neutral-950 shadow-md'
                : 'text-neutral-600 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-white'
            }`}
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>{t(uiText.archive.tabDigital)}</span>
          </button>
        </div>
      </div>

      {/* Tab 1: TECHNICAL PROJECTS */}
      {activeTab === 'technical' && (
        <div>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <span className="text-xs font-mono font-bold tracking-[0.25em] text-accent-blue dark:text-accent-cyan uppercase block mb-2">
                {t(uiText.archive.techEyebrow)}
              </span>
              <TypewriterText
                key="tech-heading"
                text={t(uiText.archive.techHeading)}
                className="text-4xl sm:text-6xl md:text-7xl font-heading font-black tracking-tight text-neutral-950 dark:text-white"
              />
              <p className="mt-3 text-sm sm:text-base text-neutral-600 dark:text-neutral-300 max-w-2xl">
                {t(uiText.archive.techSubtitle)}
              </p>
            </div>

            {/* Quick Search */}
            <div className="relative w-full md:w-72 shrink-0">
              <Search className="w-4 h-4 text-neutral-400 absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="search"
                aria-label={t(uiText.archive.searchPlaceholder)}
                placeholder={t(uiText.archive.searchPlaceholder)}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-11 pr-4 py-2.5 rounded-full bg-white/70 dark:bg-neutral-900/80 border border-neutral-300 dark:border-neutral-700 text-xs text-neutral-900 dark:text-white placeholder-neutral-400 focus:outline-none focus:ring-2 focus:ring-neutral-950 dark:focus:ring-white transition-all shadow-sm"
              />
            </div>
          </div>

          {/* Vertical Numbered List 01-08 */}
          <div className="space-y-4">
            {filteredTechProjects.map((proj, idx) => (
              <motion.div
                key={proj.num}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.03, duration: 0.3 }}
                className="p-5 sm:p-6 rounded-3xl glass-card-light dark:glass-card-dark border shadow-sm hover:shadow-lg transition-all duration-200 group flex flex-col lg:flex-row lg:items-center justify-between gap-4"
              >
                {/* Number & Info */}
                <div className="flex items-start sm:items-center gap-4 sm:gap-6 flex-1">
                  <span className="font-mono font-black text-lg sm:text-2xl text-neutral-400 dark:text-neutral-500 group-hover:text-accent-blue dark:group-hover:text-accent-cyan transition-colors shrink-0">
                    {proj.num}
                  </span>

                  <div className="flex-1">
                    <h3 className="text-lg sm:text-xl font-heading font-bold text-neutral-950 dark:text-white leading-snug group-hover:translate-x-1 transition-transform">
                      {proj.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-neutral-600 dark:text-neutral-400 mt-1 line-clamp-2">
                      {t(proj.desc)}
                    </p>
                  </div>
                </div>

                {/* Tech Stack Badges + Demo & Code Links */}
                <div className="flex flex-wrap items-center justify-between lg:justify-end gap-3 shrink-0 pt-2 lg:pt-0 border-t lg:border-t-0 border-neutral-200 dark:border-neutral-800">
                  <div className="flex flex-wrap gap-1.5 max-w-sm">
                    {proj.stack.map((tech) => (
                      <span
                        key={tech}
                        className="text-[10px] sm:text-xs font-mono font-medium px-2.5 py-0.5 rounded-md bg-black/5 dark:bg-white/5 text-neutral-700 dark:text-neutral-300 border border-neutral-200 dark:border-neutral-800"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    {proj.liveDemo && (
                      <a
                        href={proj.liveDemo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-neutral-950 text-white dark:bg-white dark:text-neutral-950 text-xs font-heading font-bold uppercase tracking-wider hover:scale-105 active:scale-95 transition-all shadow-sm"
                      >
                        <span>{t(uiText.archive.liveBtn)}</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </a>
                    )}

                    <a
                      href={proj.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full border border-neutral-300 dark:border-neutral-700 text-neutral-800 dark:text-neutral-200 text-xs font-heading font-bold uppercase tracking-wider hover:bg-black/5 dark:hover:bg-white/5 transition-all"
                    >
                      <Github className="w-3.5 h-3.5" />
                      <span>{t(uiText.archive.codeBtn)}</span>
                    </a>
                  </div>
                </div>
              </motion.div>
            ))}

            {filteredTechProjects.length === 0 && (
              <div className="text-center py-16 text-neutral-500">
                <p className="text-sm font-mono">
                  {t(uiText.archive.noMatch)}: &ldquo;{searchQuery}&rdquo;
                </p>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Tab 2: DIGITAL HEALTH & EDTECH PILLARS */}
      {activeTab === 'digital' && (
        <div>
          <div className="mb-12">
            <span className="text-xs font-mono font-bold tracking-[0.25em] text-accent-blue dark:text-accent-cyan uppercase block mb-2">
              {t(uiText.archive.digitalEyebrow)}
            </span>
            <TypewriterText
              key="digital-heading"
              text={t(uiText.archive.digitalHeading)}
              className="text-4xl sm:text-6xl md:text-7xl font-heading font-black tracking-tight text-neutral-950 dark:text-white"
            />
            <p className="mt-3 text-sm sm:text-base text-neutral-600 dark:text-neutral-300 max-w-2xl">
              {t(uiText.archive.digitalSubtitle)}
            </p>
          </div>

          {/* Grid Gallery Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {digitalWorks.map((work) => (
              <motion.div
                key={work.id}
                whileHover={{ y: -6 }}
                onClick={() => setSelectedDigital(work)}
                className="rounded-3xl overflow-hidden glass-card-light dark:glass-card-dark border shadow-lg hover:shadow-2xl transition-all duration-300 cursor-pointer flex flex-col group"
              >
                {/* Visual */}
                <div className="relative h-56 bg-neutral-900 overflow-hidden">
                  <img
                    src={work.image}
                    alt={t(work.title)}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                  <div className="absolute top-4 left-4">
                    <span className="px-3 py-1 rounded-full text-[10px] font-mono font-bold uppercase tracking-wider bg-black/70 backdrop-blur-md text-white border border-white/20">
                      {work.platform}
                    </span>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="text-xl font-heading font-bold text-neutral-950 dark:text-white leading-snug group-hover:text-accent-blue dark:group-hover:text-accent-cyan transition-colors">
                      {t(work.title)}
                    </h3>
                    <p className="text-xs sm:text-sm text-neutral-600 dark:text-neutral-400 mt-2 line-clamp-3 leading-relaxed">
                      {t(work.desc)}
                    </p>
                  </div>

                  <div className="flex items-center justify-between pt-4 mt-4 border-t border-neutral-200 dark:border-neutral-800">
                    <div className="flex flex-wrap gap-1.5">
                      {work.tags.map((tag) => (
                        <span
                          key={tag}
                          className="text-[10px] font-mono px-2 py-0.5 rounded bg-black/5 dark:bg-white/5 text-neutral-600 dark:text-neutral-400"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                    <span className="text-xs font-mono font-bold text-neutral-900 dark:text-white flex items-center gap-1 group-hover:translate-x-1 transition-transform shrink-0">
                      {t(uiText.archive.inspect)} <ArrowUpRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      )}

      {/* Lightbox / Preview Modal for Digital Solutions */}
      <AnimatePresence>
        {selectedDigital && (
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="digital-preview-title"
            className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedDigital(null)}
              className="fixed inset-0 bg-black/75 backdrop-blur-md"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="relative max-w-3xl w-full rounded-3xl overflow-hidden bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 shadow-2xl z-10 my-auto"
            >
              <button
                type="button"
                onClick={() => setSelectedDigital(null)}
                aria-label={t(uiText.archive.closePreview)}
                className="absolute top-4 right-4 z-20 p-2.5 rounded-full bg-black/60 text-white hover:bg-black/80 backdrop-blur-md transition-colors"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="relative h-72 sm:h-96 w-full bg-neutral-950">
                <img
                  src={selectedDigital.image}
                  alt={t(selectedDigital.title)}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-6 sm:p-8">
                <span className="text-xs font-mono font-bold uppercase tracking-widest text-accent-blue dark:text-accent-cyan">
                  {selectedDigital.platform}
                </span>
                <h3
                  id="digital-preview-title"
                  className="text-2xl font-heading font-black text-neutral-950 dark:text-white mt-1"
                >
                  {t(selectedDigital.title)}
                </h3>
                <p className="text-sm text-neutral-600 dark:text-neutral-300 mt-3 leading-relaxed">
                  {t(selectedDigital.desc)}
                </p>
                <div className="mt-6 flex justify-end">
                  <button
                    type="button"
                    onClick={() => setSelectedDigital(null)}
                    className="px-6 py-2.5 rounded-full bg-neutral-950 text-white dark:bg-white dark:text-neutral-950 text-xs font-heading font-bold uppercase tracking-wider"
                  >
                    {t(uiText.archive.closePreview)}
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default ProjectArchive;
