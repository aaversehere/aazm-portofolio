import React from 'react';
import { motion } from 'framer-motion';
import { ArrowDown } from 'lucide-react';
import { useLanguage } from '../context/languageStore';
import { personalInfo, uiText } from '../data/portfolioData';

export const Hero = () => {
  const { t } = useLanguage();
  const marqueeText = personalInfo.heroMarquee;
  const secondaryMarquee = t(uiText.hero.secondaryMarquee);

  return (
    <section
      id="hero"
      className="relative min-h-[100svh] w-full flex flex-col justify-end items-center overflow-hidden pt-24 pb-0 transition-colors duration-500 bg-[#E8E8E8] dark:bg-[#0A0A0A]"
    >
      {/* Background Ambience / Subtle Grid Lines */}
      <div className="absolute inset-0 pointer-events-none opacity-[0.03] dark:opacity-[0.05] bg-[radial-gradient(#000000_1px,transparent_1px)] dark:bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:24px_24px]" />

      {/* Marquee Background Outline Typography */}
      <div
        aria-hidden="true"
        className="absolute top-1/2 -translate-y-1/2 left-0 w-full overflow-hidden whitespace-nowrap z-0 flex select-none pointer-events-none"
      >
        <div className="animate-marquee flex flex-row">
          <span className="text-stroke-marquee text-7xl sm:text-9xl md:text-[13vw] font-heading font-black tracking-tighter whitespace-nowrap leading-none pr-8">
            {marqueeText}
          </span>
          <span className="text-stroke-marquee text-7xl sm:text-9xl md:text-[13vw] font-heading font-black tracking-tighter whitespace-nowrap leading-none pr-8">
            {marqueeText}
          </span>
        </div>
      </div>

      {/* Secondary Reverse Marquee for depth */}
      <div
        aria-hidden="true"
        className="absolute top-[32%] -translate-y-1/2 left-0 w-full overflow-hidden whitespace-nowrap z-0 flex select-none pointer-events-none opacity-20 dark:opacity-20"
      >
        <div className="animate-marquee-reverse flex flex-row">
          <span className="text-stroke-marquee text-5xl sm:text-7xl md:text-[8vw] font-heading font-black tracking-tighter whitespace-nowrap leading-none pr-8">
            {secondaryMarquee}
          </span>
          <span className="text-stroke-marquee text-5xl sm:text-7xl md:text-[8vw] font-heading font-black tracking-tighter whitespace-nowrap leading-none pr-8">
            {secondaryMarquee}
          </span>
        </div>
      </div>

      {/* Accessible Screen-Reader Main Heading */}
      <h1 className="sr-only">
        {personalInfo.name} — {t(personalInfo.title)}
      </h1>

      {/* Center-Bottom Portrait Photo */}
      <div className="relative z-10 w-full max-w-3xl lg:max-w-4xl flex flex-col items-center justify-end pointer-events-none">
        <motion.div
          initial={{ opacity: 0, y: 80, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="relative max-h-[88vh] flex items-end justify-center"
        >
          <div className="relative group">
            <img
              src={personalInfo.heroPortrait}
              alt={`${personalInfo.name} — ${t(personalInfo.title)}`}
              className="h-[62vh] sm:h-[75vh] md:h-[84vh] lg:h-[88vh] w-auto object-contain object-bottom drop-shadow-2xl filter contrast-105"
              loading="eager"
              fetchPriority="high"
              decoding="async"
            />
            {/* Gradient Bottom Fade for seamless integration */}
            <div className="absolute bottom-0 left-0 right-0 h-24 sm:h-32 bg-gradient-to-t from-[#E8E8E8] dark:from-[#0A0A0A] to-transparent pointer-events-none" />
          </div>

          {/* Floating Role Pill Badge in Hero */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.6, duration: 0.5 }}
            className="absolute top-12 sm:top-20 -left-2 sm:-left-10 lg:-left-16 pointer-events-auto px-4 py-2 rounded-2xl glass-card-light dark:glass-card-dark shadow-xl border backdrop-blur-md flex items-center gap-2"
          >
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
            <span className="text-xs font-heading font-bold tracking-wide text-neutral-900 dark:text-white uppercase">
              {t(uiText.hero.openCollab)}
            </span>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.8, duration: 0.5 }}
            className="absolute bottom-16 sm:bottom-20 -right-2 sm:-right-8 lg:-right-14 pointer-events-auto px-4 py-2 rounded-2xl glass-card-light dark:glass-card-dark shadow-xl border backdrop-blur-md hidden sm:flex items-center gap-2"
          >
            <span className="text-xs font-mono font-medium text-neutral-600 dark:text-neutral-300">
              {t(uiText.hero.rolePill)}
            </span>
          </motion.div>
        </motion.div>
      </div>

      {/* Vertical SCROLL DOWN Indicator at Bottom-Right */}
      <div className="absolute right-6 sm:right-10 bottom-10 z-20 flex flex-col items-center gap-3 select-none">
        <a
          href="#work"
          className="flex flex-col items-center gap-2 text-neutral-600 dark:text-neutral-400 hover:text-neutral-950 dark:hover:text-white transition-colors group cursor-pointer"
          aria-label={t(uiText.hero.scrollDown)}
        >
          <span className="text-[10px] sm:text-xs font-heading font-bold uppercase tracking-[0.25em] rotate-90 translate-y-6 group-hover:translate-y-8 transition-transform whitespace-nowrap">
            {t(uiText.hero.scrollDown)}
          </span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
            className="mt-14 w-8 h-8 rounded-full border border-neutral-400 dark:border-neutral-700 flex items-center justify-center text-neutral-700 dark:text-neutral-300 group-hover:border-neutral-950 dark:group-hover:border-white transition-colors"
          >
            <ArrowDown className="w-3.5 h-3.5" />
          </motion.div>
        </a>
      </div>

      {/* Bottom Left Quick Intro Hook */}
      <div className="absolute left-6 sm:left-12 bottom-8 z-20 hidden md:block max-w-xs">
        <p className="text-xs font-mono text-neutral-500 dark:text-neutral-300 leading-relaxed uppercase tracking-wider">
          {t(uiText.hero.introTag)}
        </p>
        <p className="text-sm font-semibold text-neutral-900 dark:text-neutral-200 mt-1">
          {t(uiText.hero.introHeadline)}
        </p>
      </div>
    </section>
  );
};

export default Hero;
