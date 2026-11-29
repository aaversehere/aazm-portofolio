import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Calendar, Building2, CheckCircle2 } from 'lucide-react';
import TypewriterText from './TypewriterText';
import { useLanguage } from '../context/languageStore';
import { trainingsList, uiText } from '../data/portfolioData';

export const Trainings = () => {
  const { t } = useLanguage();

  return (
    <section id="trainings" className="py-24 sm:py-32 px-4 sm:px-8 max-w-7xl mx-auto relative">
      {/* Header */}
      <div className="flex flex-col items-center text-center mb-16 sm:mb-24">
        <span className="text-xs font-mono font-bold tracking-[0.25em] text-neutral-500 dark:text-neutral-300 uppercase mb-3">
          {t(uiText.experience.eyebrow)}
        </span>
        <TypewriterText
          text={t(uiText.experience.heading)}
          className="text-4xl sm:text-6xl md:text-7xl font-heading font-black tracking-tight text-neutral-950 dark:text-white"
        />
        <p className="mt-4 max-w-xl text-sm sm:text-base text-neutral-600 dark:text-neutral-300 leading-relaxed">
          {t(uiText.experience.subtitle)}
        </p>
      </div>

      {/* Zig-Zag Alternating Layout */}
      <div className="relative">
        {/* Center Timeline Spine Line for desktop */}
        <div className="hidden lg:block absolute left-1/2 top-8 bottom-8 w-0.5 bg-neutral-300 dark:bg-neutral-800 -translate-x-1/2" />

        <div className="space-y-12 sm:space-y-16">
          {trainingsList.map((item, idx) => {
            const isEven = idx % 2 === 0;

            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.6, ease: 'easeOut' }}
                className={`flex flex-col lg:flex-row items-center gap-8 lg:gap-16 ${
                  isEven ? 'lg:flex-row' : 'lg:flex-row-reverse'
                }`}
              >
                {/* Text Content Box */}
                <div className="w-full lg:w-1/2 flex flex-col">
                  <div
                    className={`p-8 sm:p-10 rounded-3xl glass-card-light dark:glass-card-dark border shadow-xl relative ${
                      isEven ? 'lg:text-right' : 'lg:text-left'
                    }`}
                  >
                    {/* Badge */}
                    <div
                      className={`flex items-center gap-2 mb-3 ${
                        isEven ? 'lg:justify-end' : 'lg:justify-start'
                      }`}
                    >
                      <span className="px-3 py-1 rounded-full text-[11px] font-mono font-bold uppercase tracking-wider bg-accent-blue/10 dark:bg-accent-blue/20 text-accent-blue dark:text-accent-cyan border border-accent-blue/20">
                        {t(item.badge)}
                      </span>
                    </div>

                    <h3 className="text-2xl sm:text-3xl font-heading font-black text-neutral-950 dark:text-white leading-tight">
                      {t(item.title)}
                    </h3>

                    <div
                      className={`flex flex-wrap items-center gap-3 text-xs font-mono text-neutral-500 dark:text-neutral-400 mt-2 mb-4 ${
                        isEven ? 'lg:justify-end' : 'lg:justify-start'
                      }`}
                    >
                      <span className="flex items-center gap-1 font-semibold text-neutral-800 dark:text-neutral-200">
                        <Building2 className="w-3.5 h-3.5" />
                        {item.organizer}
                      </span>
                      <span>•</span>
                      <span className="flex items-center gap-1">
                        <Calendar className="w-3.5 h-3.5" />
                        {item.date}
                      </span>
                    </div>

                    <p className="text-sm text-neutral-600 dark:text-neutral-300 leading-relaxed mb-6">
                      {t(item.description)}
                    </p>

                    {/* Certificate Link / Status */}
                    <div
                      className={`flex items-center ${
                        isEven ? 'lg:justify-end' : 'lg:justify-start'
                      }`}
                    >
                      {item.certificateLink && item.certificateLink !== '#' ? (
                        <a
                          href={item.certificateLink}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 text-xs font-heading font-extrabold uppercase tracking-wider text-neutral-950 dark:text-white hover:text-accent-blue dark:hover:text-accent-cyan transition-colors group"
                        >
                          <span>{t(uiText.experience.certLink)}</span>
                          <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                        </a>
                      ) : (
                        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-mono font-medium text-neutral-600 dark:text-neutral-300 bg-black/5 dark:bg-white/5 border border-neutral-200 dark:border-neutral-800">
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
                          <span>{t(uiText.experience.verifiedExp)}</span>
                        </div>
                      )}
                    </div>
                  </div>
                </div>

                {/* Center Node Indicator */}
                <div className="hidden lg:flex w-10 h-10 rounded-full bg-neutral-950 text-white dark:bg-white dark:text-neutral-950 items-center justify-center font-mono font-bold text-xs shadow-lg z-10 shrink-0 border-4 border-[#E8E8E8] dark:border-[#0A0A0A]">
                  0{idx + 1}
                </div>

                {/* Activity Photo Thumbnail */}
                <div className="w-full lg:w-1/2">
                  {item.images && item.images.length > 1 ? (
                    <div className="grid grid-cols-2 gap-3 sm:gap-4 h-64 sm:h-80">
                      {item.images.slice(0, 2).map((imgUrl, imgIdx) => (
                        <div
                          key={imgUrl}
                          className="relative rounded-3xl overflow-hidden glass-card-light dark:glass-card-dark border shadow-xl h-full group"
                        >
                          <img
                            src={imgUrl}
                            alt={`${t(item.title)} — ${t(uiText.experience.photoLabel)} ${imgIdx + 1}`}
                            loading="lazy"
                            decoding="async"
                            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 filter contrast-105"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                          <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between text-white">
                            <span className="text-[11px] font-mono font-semibold tracking-wider truncate">
                              {item.organizer}
                            </span>
                            <span className="text-[10px] font-mono opacity-80 shrink-0">
                              {t(uiText.experience.photoLabel)} {imgIdx + 1}
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="relative rounded-3xl overflow-hidden glass-card-light dark:glass-card-dark border shadow-xl h-64 sm:h-80 group">
                      <img
                        src={item.image}
                        alt={t(item.title)}
                        loading="lazy"
                        decoding="async"
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 filter contrast-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                      <div className="absolute bottom-4 left-6 right-6 flex items-center justify-between text-white">
                        <span className="text-xs font-mono font-semibold tracking-wider">
                          {item.organizer}
                        </span>
                        <span className="text-xs font-mono opacity-80">{item.date}</span>
                      </div>
                    </div>
                  )}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Trainings;
