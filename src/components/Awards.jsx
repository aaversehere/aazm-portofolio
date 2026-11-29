import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, BookOpen, Landmark, ArrowUpRight, Calendar } from 'lucide-react';
import TypewriterText from './TypewriterText';
import { useLanguage } from '../context/languageStore';
import { awardsList, awardPhotos, uiText } from '../data/portfolioData';

const educationIcons = [GraduationCap, Landmark, BookOpen];

export const Awards = () => {
  const { t } = useLanguage();

  return (
    <section id="awards" className="py-24 sm:py-32 px-4 sm:px-8 max-w-7xl mx-auto relative">
      {/* Header */}
      <div className="flex flex-col items-center text-center mb-16 sm:mb-20">
        <span className="text-xs font-mono font-bold tracking-[0.25em] text-neutral-500 dark:text-neutral-300 uppercase mb-3">
          {t(uiText.education.eyebrow)}
        </span>
        <TypewriterText
          text={t(uiText.education.heading)}
          className="text-4xl sm:text-6xl md:text-7xl font-heading font-black tracking-tight text-neutral-950 dark:text-white"
        />
        <p className="mt-4 max-w-xl text-sm sm:text-base text-neutral-600 dark:text-neutral-300 leading-relaxed">
          {t(uiText.education.subtitle)}
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 sm:gap-12 items-start">
        {/* Photo Documentation Collage Grid (Left 7 Cols) */}
        <div className="lg:col-span-7">
          <div className="flex items-center justify-between mb-4">
            <span className="text-xs font-mono font-bold uppercase tracking-widest text-neutral-500 dark:text-neutral-300">
              {t(uiText.education.galleryLeft)}
            </span>
            <span className="text-xs font-mono text-neutral-500 dark:text-neutral-400">
              {t(uiText.education.galleryRight)}
            </span>
          </div>

          <div className="grid grid-cols-2 gap-4">
            {awardPhotos.map((item, idx) => (
              <motion.div
                key={idx}
                whileHover={{ scale: 1.02 }}
                className={`relative rounded-3xl overflow-hidden glass-card-light dark:glass-card-dark border shadow-lg group ${
                  idx === 0 ? 'col-span-2 sm:col-span-1 h-64 sm:h-72' : 'h-64 sm:h-72'
                }`}
              >
                <img
                  src={item.image}
                  alt={t(item.title)}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 filter contrast-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent" />

                <div className="absolute top-4 left-4">
                  <span className="px-3 py-1 rounded-full text-[10px] font-mono font-bold uppercase tracking-wider bg-black/60 backdrop-blur-md text-white border border-white/20">
                    {t(item.tag)}
                  </span>
                </div>

                <div className="absolute bottom-4 left-4 right-4 text-white">
                  <span className="text-[11px] font-mono text-neutral-300 block mb-0.5">
                    {t(item.date)}
                  </span>
                  <h4 className="text-sm sm:text-base font-heading font-bold leading-snug">
                    {t(item.title)}
                  </h4>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Education List (Right 5 Cols) */}
        <div className="lg:col-span-5 flex flex-col gap-6">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-mono font-bold uppercase tracking-widest text-neutral-500 dark:text-neutral-300">
              {t(uiText.education.listLeft)}
            </span>
            <span className="text-xs font-mono text-neutral-500 dark:text-neutral-400">
              {t(uiText.education.listRight)}
            </span>
          </div>

          {awardsList.map((award, idx) => {
            const IconComponent = educationIcons[idx] || GraduationCap;
            return (
              <motion.div
                key={award.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1, duration: 0.5 }}
                className="p-6 sm:p-7 rounded-3xl glass-card-light dark:glass-card-dark border shadow-md hover:shadow-xl transition-all duration-300 group relative overflow-hidden"
              >
                <div className="flex items-start justify-between gap-4 mb-3">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-2xl bg-neutral-950 text-white dark:bg-white dark:text-neutral-950 flex items-center justify-center shrink-0 shadow-md group-hover:rotate-6 transition-transform">
                      <IconComponent className="w-6 h-6" />
                    </div>
                    <div>
                      <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold uppercase tracking-wider bg-accent-blue/10 dark:bg-accent-blue/20 text-accent-blue dark:text-accent-cyan border border-accent-blue/20">
                        {t(award.badge)}
                      </span>
                      <h4 className="text-lg sm:text-xl font-heading font-extrabold text-neutral-950 dark:text-white leading-tight mt-1">
                        {award.link && award.link !== '#' ? (
                          <a
                            href={award.link}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="hover:text-accent-blue dark:hover:text-accent-cyan transition-colors inline-block"
                          >
                            {award.title}
                          </a>
                        ) : (
                          award.title
                        )}
                      </h4>
                    </div>
                  </div>

                  {award.link && award.link !== '#' ? (
                    <a
                      href={award.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Open ${award.title}`}
                      className="p-2.5 rounded-full bg-black/5 dark:bg-white/5 hover:bg-neutral-950 hover:text-white dark:hover:bg-white dark:hover:text-neutral-950 transition-colors shrink-0"
                    >
                      <ArrowUpRight className="w-4 h-4" />
                    </a>
                  ) : (
                    <div
                      aria-hidden="true"
                      className="p-2.5 rounded-full bg-black/5 dark:bg-white/5 text-neutral-400 dark:text-neutral-600 opacity-40 shrink-0 cursor-default"
                    >
                      <ArrowUpRight className="w-4 h-4" />
                    </div>
                  )}
                </div>

                <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-neutral-500 dark:text-neutral-400 mb-3">
                  <span>{t(award.institution)}</span>
                  <span>•</span>
                  <span className="flex items-center gap-1">
                    <Calendar className="w-3 h-3" />
                    {t(award.year)}
                  </span>
                </div>

                <p className="text-xs sm:text-sm text-neutral-600 dark:text-neutral-300 leading-relaxed">
                  {t(award.description)}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Awards;
