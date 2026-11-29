import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, ArrowUpRight, FolderGit2, Eye } from 'lucide-react';
import { Github } from './BrandIcons';
import TypewriterText from './TypewriterText';
import { useLanguage } from '../context/languageStore';
import { featuredProjects, uiText } from '../data/portfolioData';

export const WorkGallery = ({ onNavigateArchive, onSelectProject }) => {
  const { t } = useLanguage();
  const [activeIndex, setActiveIndex] = useState(0);
  const touchStartX = useRef(null);

  const nextProject = () => {
    setActiveIndex((prev) => (prev + 1) % featuredProjects.length);
  };

  const prevProject = () => {
    setActiveIndex((prev) => (prev - 1 + featuredProjects.length) % featuredProjects.length);
  };

  const handleTouchStart = (e) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e) => {
    if (touchStartX.current === null) return;
    const deltaX = e.changedTouches[0].clientX - touchStartX.current;
    if (Math.abs(deltaX) > 45) {
      if (deltaX < 0) {
        nextProject();
      } else {
        prevProject();
      }
    }
    touchStartX.current = null;
  };

  const currentProject = featuredProjects[activeIndex];

  return (
    <section id="work" className="py-24 sm:py-32 px-4 sm:px-8 max-w-7xl mx-auto relative overflow-hidden">
      {/* Header */}
      <div className="flex flex-col items-center text-center mb-12 sm:mb-16">
        <span className="text-xs font-mono font-bold tracking-[0.25em] text-neutral-500 dark:text-neutral-300 uppercase mb-3">
          {t(uiText.workGallery.eyebrow)}
        </span>
        <TypewriterText
          text={t(uiText.workGallery.heading)}
          className="text-4xl sm:text-6xl md:text-7xl font-heading font-black tracking-tight text-neutral-950 dark:text-white"
        />
        <p className="mt-4 max-w-xl text-sm sm:text-base text-neutral-600 dark:text-neutral-300 leading-relaxed">
          {t(uiText.workGallery.subtitle)}
        </p>
      </div>

      {/* 3D-Like Carousel Container */}
      <div className="relative w-full flex flex-col items-center">
        {/* Navigation Arrow Controls */}
        <div className="absolute top-[170px] sm:top-[230px] md:top-[250px] -translate-y-1/2 left-1 sm:left-4 z-30">
          <button
            type="button"
            onClick={prevProject}
            aria-label="Previous Project"
            className="p-3 sm:p-4 rounded-full glass-card-light dark:glass-card-dark text-neutral-900 dark:text-white hover:scale-110 active:scale-95 shadow-xl border border-white/20 dark:border-white/10 transition-all duration-200"
          >
            <ChevronLeft className="w-5 h-5 sm:w-6 sm:h-6" />
          </button>
        </div>

        <div className="absolute top-[170px] sm:top-[230px] md:top-[250px] -translate-y-1/2 right-1 sm:right-4 z-30">
          <button
            type="button"
            onClick={nextProject}
            aria-label="Next Project"
            className="p-3 sm:p-4 rounded-full glass-card-light dark:glass-card-dark text-neutral-900 dark:text-white hover:scale-110 active:scale-95 shadow-xl border border-white/20 dark:border-white/10 transition-all duration-200"
          >
            <ChevronRight className="w-5 h-5 sm:w-6 sm:h-6" />
          </button>
        </div>

        {/* Carousel Cards Viewport */}
        <div
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          className="w-full max-w-5xl h-[320px] sm:h-[460px] md:h-[500px] flex items-center justify-center relative perspective-1000 overflow-visible my-4 touch-pan-y"
        >
          {featuredProjects.map((project, idx) => {
            const count = featuredProjects.length;
            let offset = idx - activeIndex;

            if (offset > count / 2) offset -= count;
            if (offset < -count / 2) offset += count;

            const isActive = offset === 0;
            const isVisible = Math.abs(offset) <= 2;

            if (!isVisible) return null;

            return (
              <motion.div
                key={project.id}
                onClick={() => {
                  if (isActive && onSelectProject) {
                    onSelectProject(project);
                  } else {
                    setActiveIndex(idx);
                  }
                }}
                className={`absolute w-[80%] sm:w-[68%] md:w-[60%] h-full rounded-3xl overflow-hidden cursor-pointer shadow-2xl transition-all duration-500 border ${
                  isActive
                    ? 'z-20 border-neutral-800/40 dark:border-white/30 ring-2 ring-accent-blue/30'
                    : 'z-10 border-neutral-300 dark:border-neutral-800 pointer-events-auto'
                }`}
                animate={{
                  x: `${offset * 58}%`,
                  scale: isActive ? 1 : 0.82,
                  rotateY: offset * -14,
                  opacity: isActive ? 1 : Math.abs(offset) === 1 ? 0.65 : 0.25,
                  filter: isActive ? 'blur(0px)' : 'blur(2px)',
                }}
                transition={{ type: 'spring', stiffness: 260, damping: 26 }}
              >
                {/* Project Screenshot Visual */}
                <div className="relative w-full h-full bg-neutral-900 group">
                  <img
                    src={project.image}
                    alt={project.title}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent" />

                  {/* Card Overlay Info */}
                  <div className="absolute top-4 sm:top-6 left-4 sm:left-6 flex items-center gap-2">
                    <span className="px-3 py-1 rounded-full text-[11px] font-mono font-bold uppercase tracking-wider bg-black/60 backdrop-blur-md text-white border border-white/20">
                      {project.number} / 0{featuredProjects.length}
                    </span>
                    <span className="px-3 py-1 rounded-full text-[11px] font-mono font-bold uppercase tracking-wider bg-accent-blue/80 backdrop-blur-md text-white border border-white/20 hidden sm:inline-block">
                      {project.category}
                    </span>
                  </div>

                  <div className="absolute bottom-4 sm:bottom-6 left-4 sm:left-6 right-4 sm:right-6">
                    <h3 className="text-xl sm:text-2xl md:text-3xl font-heading font-black text-white leading-tight">
                      {project.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-neutral-300 line-clamp-2 mt-1 hidden sm:block">
                      {t(project.shortDesc)}
                    </p>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Carousel Indicators / Pagination */}
        <div className="flex items-center gap-2.5 mt-4 mb-8">
          {featuredProjects.map((proj, i) => (
            <button
              key={proj.id}
              type="button"
              onClick={() => setActiveIndex(i)}
              aria-label={`Go to slide ${i + 1}: ${proj.title}`}
              className={`h-2 rounded-full transition-all duration-300 ${
                i === activeIndex
                  ? 'w-8 bg-neutral-900 dark:bg-white'
                  : 'w-2 bg-neutral-400 dark:bg-neutral-700 hover:bg-neutral-600'
              }`}
            />
          ))}
        </div>

        {/* Dynamic Project Details below Carousel */}
        <div className="w-full max-w-3xl mt-2 min-h-[220px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentProject.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.35, ease: 'easeOut' }}
              className="p-6 sm:p-8 rounded-3xl glass-card-light dark:glass-card-dark border shadow-xl flex flex-col md:flex-row gap-6 items-start md:items-center justify-between"
            >
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-xs font-mono font-bold text-accent-blue dark:text-accent-cyan">
                    {t(uiText.workGallery.projectLabel)} {currentProject.number}
                  </span>
                  <span className="text-xs text-neutral-400">•</span>
                  <span className="text-xs font-mono text-neutral-500 dark:text-neutral-400">
                    {currentProject.category}
                  </span>
                </div>

                <h4 className="text-2xl sm:text-3xl font-heading font-extrabold text-neutral-950 dark:text-white leading-snug">
                  {currentProject.title}
                </h4>

                <p className="mt-3 text-sm sm:text-base text-neutral-600 dark:text-neutral-300 leading-relaxed">
                  {t(currentProject.longDesc)}
                </p>

                {/* Tech Badges */}
                <div className="flex flex-wrap gap-2 mt-4">
                  {currentProject.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-xs font-mono font-semibold px-3 py-1 rounded-lg bg-black/5 dark:bg-white/10 text-neutral-800 dark:text-neutral-200 border border-neutral-300 dark:border-neutral-800"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Action Buttons: Live Demo + Details + GitHub */}
              <div className="flex flex-wrap sm:flex-nowrap md:flex-col gap-2.5 w-full md:w-44 shrink-0 pt-2 md:pt-0">
                {currentProject.liveDemo && (
                  <a
                    href={currentProject.liveDemo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 md:flex-none inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-neutral-950 text-white dark:bg-white dark:text-neutral-950 text-xs font-heading font-bold uppercase tracking-wider hover:scale-105 active:scale-95 transition-all shadow-md"
                  >
                    <span>{t(uiText.workGallery.liveDemo)}</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                )}

                <button
                  type="button"
                  onClick={() => onSelectProject && onSelectProject(currentProject)}
                  className="flex-1 md:flex-none inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full border border-neutral-300 dark:border-neutral-700 text-neutral-800 dark:text-neutral-200 text-xs font-heading font-bold uppercase tracking-wider hover:bg-black/5 dark:hover:bg-white/5 transition-all"
                >
                  <Eye className="w-4 h-4" />
                  <span>{t(uiText.workGallery.details)}</span>
                </button>

                <a
                  href={currentProject.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 md:flex-none inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full border border-neutral-300 dark:border-neutral-700 text-neutral-800 dark:text-neutral-200 text-xs font-heading font-bold uppercase tracking-wider hover:bg-black/5 dark:hover:bg-white/5 transition-all"
                >
                  <Github className="w-4 h-4" />
                  <span>GitHub</span>
                </a>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* View More Projects CTA Button */}
        <div className="mt-14 flex justify-center">
          <button
            type="button"
            onClick={() => onNavigateArchive(true)}
            id="work-view-more-projects-button"
            className="group inline-flex items-center gap-3 px-8 py-4 rounded-full border-2 border-neutral-900 dark:border-white text-neutral-950 dark:text-white font-heading font-extrabold text-sm sm:text-base uppercase tracking-wider hover:bg-neutral-950 hover:text-white dark:hover:bg-white dark:hover:text-neutral-950 transition-all duration-300 shadow-lg hover:shadow-xl hover:scale-105 active:scale-95"
          >
            <FolderGit2 className="w-5 h-5 transition-transform group-hover:-translate-y-0.5" />
            <span>{t(uiText.workGallery.viewArchive)}</span>
            <ArrowUpRight className="w-5 h-5 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
          </button>
        </div>
      </div>
    </section>
  );
};

export default WorkGallery;
