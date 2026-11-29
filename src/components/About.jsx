import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Download,
  Hammer,
  Compass,
  GraduationCap,
  Sparkles,
  ShieldCheck
} from 'lucide-react';
import TypewriterText from './TypewriterText';
import { useLanguage } from '../context/languageStore';
import { personalInfo, uiText } from '../data/portfolioData';

export const About = () => {
  const { lang, t } = useLanguage();
  const [currentTraitIndex, setCurrentTraitIndex] = useState(0);
  const localizedTraits = personalInfo.traits[lang] || personalInfo.traits.id;

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTraitIndex((prev) => (prev + 1) % localizedTraits.length);
    }, 2400);
    return () => clearInterval(interval);
  }, [localizedTraits.length]);

  const currentlyIcons = [Hammer, Compass, GraduationCap];

  return (
    <section id="about" className="py-24 sm:py-32 px-4 sm:px-8 max-w-7xl mx-auto relative">
      {/* Small Section Tag */}
      <div className="flex justify-center sm:justify-start mb-3">
        <span className="text-xs font-mono font-bold tracking-[0.25em] text-neutral-500 dark:text-neutral-300 uppercase">
          {t(uiText.about.eyebrow)}
        </span>
      </div>

      {/* Main Big Heading */}
      <div className="mb-14 sm:mb-16">
        <TypewriterText
          text={t(personalInfo.title)}
          className="text-4xl sm:text-6xl md:text-7xl font-heading font-black tracking-tight text-neutral-950 dark:text-white leading-[1.08]"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 sm:gap-12 items-start">
        {/* Left Column: Avatar + Verified + Stats + Resume */}
        <div className="lg:col-span-5 flex flex-col gap-8">
          {/* Avatar Card */}
          <div className="p-8 rounded-3xl glass-card-light dark:glass-card-dark border shadow-xl flex flex-col sm:flex-row lg:flex-col items-center sm:items-start lg:items-center text-center sm:text-left lg:text-center gap-6">
            <div className="relative">
              <div className="w-32 h-32 sm:w-36 sm:h-36 rounded-full overflow-hidden p-1 border-2 border-neutral-950 dark:border-white shadow-2xl">
                <img
                  src={personalInfo.avatar}
                  alt={personalInfo.name}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full rounded-full object-cover object-top bg-neutral-100 dark:bg-neutral-800"
                />
              </div>
              <div
                className="absolute bottom-1 right-1 bg-accent-blue text-white p-2 rounded-full shadow-lg ring-4 ring-[#E8E8E8] dark:ring-[#0A0A0A]"
                title={t(uiText.about.verifiedTitle)}
              >
                <ShieldCheck className="w-5 h-5 fill-current text-white" />
              </div>
            </div>

            <div>
              <div className="flex items-center justify-center sm:justify-start lg:justify-center gap-2">
                <h3 className="text-2xl font-heading font-black text-neutral-950 dark:text-white">
                  {personalInfo.name}
                </h3>
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              </div>
              <p className="text-xs font-mono font-bold text-neutral-500 dark:text-neutral-300 mt-1 uppercase tracking-wider">
                {t(personalInfo.title)}
              </p>
              <p className="text-xs text-neutral-600 dark:text-neutral-300 mt-2 max-w-xs">
                {t(uiText.about.campusShort)}
              </p>
            </div>
          </div>

          {/* Key Statistics Grid */}
          <div className="grid grid-cols-3 gap-3">
            {personalInfo.stats.map((stat, idx) => (
              <div
                key={idx}
                className="p-4 sm:p-5 rounded-2xl glass-card-light dark:glass-card-dark border text-center shadow-sm flex flex-col justify-center"
              >
                <span className="text-2xl sm:text-3xl font-heading font-black text-neutral-950 dark:text-white">
                  {stat.value}
                </span>
                <span className="text-[10px] sm:text-xs font-mono font-bold tracking-wider text-neutral-500 dark:text-neutral-300 mt-1">
                  {t(stat.label)}
                </span>
              </div>
            ))}
          </div>

          {/* Download Resume Button */}
          <a
            href={personalInfo.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            download="CV_Abdullah_Azzam.pdf"
            className="group flex items-center justify-center gap-3 w-full py-4 px-6 rounded-2xl bg-neutral-950 text-white dark:bg-white dark:text-neutral-950 font-heading font-bold text-sm uppercase tracking-wider hover:scale-[1.02] active:scale-[0.98] transition-all shadow-lg"
          >
            <Download className="w-4 h-4 transition-transform group-hover:-translate-y-0.5" />
            <span>{t(uiText.about.downloadResume)}</span>
          </a>
        </div>

        {/* Right Column: Bio Paragraph + Currently + Trait Widget */}
        <div className="lg:col-span-7 flex flex-col gap-8">
          {/* Bio Box */}
          <div className="p-8 sm:p-10 rounded-3xl glass-card-light dark:glass-card-dark border shadow-xl">
            <h4 className="text-xl sm:text-2xl font-heading font-black text-neutral-950 dark:text-white mb-4">
              {t(uiText.about.bioTitle)}
            </h4>
            <div className="space-y-4 text-neutral-700 dark:text-neutral-300 leading-relaxed text-sm sm:text-base">
              <p>{t(uiText.about.bioP1)}</p>
              <p>{t(uiText.about.bioP2)}</p>
            </div>
          </div>

          {/* Currently Section */}
          <div className="p-8 rounded-3xl glass-card-light dark:glass-card-dark border shadow-xl">
            <div className="flex items-center gap-2 mb-6">
              <Sparkles className="w-4 h-4 text-accent-blue dark:text-accent-cyan" />
              <span className="text-xs font-mono font-bold uppercase tracking-widest text-neutral-500 dark:text-neutral-300">
                {t(uiText.about.currentlyEyebrow)}
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {personalInfo.currently.map((item, idx) => {
                const Icon = currentlyIcons[idx] || Sparkles;
                return (
                  <div
                    key={idx}
                    className="p-5 rounded-2xl bg-black/[0.02] dark:bg-white/[0.03] border border-neutral-200/80 dark:border-neutral-800/80 flex flex-col gap-2"
                  >
                    <div className="w-8 h-8 rounded-lg bg-neutral-950 text-white dark:bg-white dark:text-neutral-950 flex items-center justify-center">
                      <Icon className="w-4 h-4" />
                    </div>
                    <span className="text-xs font-mono font-bold text-accent-blue dark:text-accent-cyan uppercase mt-1">
                      {t(item.label)}
                    </span>
                    <p className="text-xs text-neutral-600 dark:text-neutral-200 leading-snug">
                      {t(item.description)}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Trait Widget */}
          <div className="p-6 sm:p-8 rounded-3xl bg-neutral-950 text-white dark:bg-neutral-900 border border-neutral-800 shadow-2xl flex flex-col sm:flex-row items-center justify-between gap-6">
            <div>
              <span className="text-[10px] font-mono font-bold tracking-[0.2em] text-neutral-400 uppercase">
                {t(uiText.about.traitEyebrow)}
              </span>
              <p className="text-xs text-neutral-400 mt-0.5">
                {t(uiText.about.traitDesc)}
              </p>
            </div>

            <div className="h-14 min-w-[220px] px-6 rounded-2xl bg-white/10 dark:bg-white/5 border border-white/15 flex items-center justify-center overflow-hidden">
              <AnimatePresence mode="wait">
                <motion.span
                  key={`${lang}-${currentTraitIndex}`}
                  initial={{ y: 24, opacity: 0, rotateX: -60 }}
                  animate={{ y: 0, opacity: 1, rotateX: 0 }}
                  exit={{ y: -24, opacity: 0, rotateX: 60 }}
                  transition={{ duration: 0.35, ease: 'easeOut' }}
                  className="font-heading font-black text-base sm:text-lg text-white whitespace-nowrap tracking-wide flex items-center gap-2"
                >
                  <span className="w-2 h-2 rounded-full bg-accent-cyan" />
                  {localizedTraits[currentTraitIndex % localizedTraits.length]}
                </motion.span>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
