import React from 'react';
import { ArrowUp, ArrowRight, Mail } from 'lucide-react';
import { Github, Linkedin, WhatsAppIcon } from './BrandIcons';
import { useLanguage } from '../context/languageStore';
import { personalInfo, uiText } from '../data/portfolioData';

export const Footer = ({ onOpenContact }) => {
  const { t } = useLanguage();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-neutral-300 dark:border-neutral-800 bg-[#E8E8E8] dark:bg-[#0A0A0A] transition-colors duration-500">
      {/* Big CTA Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-8 py-20 sm:py-28 flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
        <div>
          <span className="text-xs font-mono font-bold uppercase tracking-widest text-neutral-500 dark:text-neutral-300 block mb-2">
            {t(uiText.footer.eyebrow)}
          </span>
          <h2 className="text-4xl sm:text-6xl md:text-7xl font-heading font-black text-neutral-950 dark:text-white leading-[1.05] tracking-tight max-w-2xl">
            {t(uiText.footer.heading)}
          </h2>
        </div>

        <button
          type="button"
          onClick={onOpenContact}
          className="group inline-flex items-center gap-3 px-8 py-5 rounded-full bg-neutral-950 text-white dark:bg-white dark:text-neutral-950 font-heading font-black text-sm uppercase tracking-wider hover:scale-105 active:scale-95 transition-all shadow-2xl shrink-0"
        >
          <span>{t(uiText.footer.cta)}</span>
          <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
        </button>
      </div>

      {/* Bottom Credits Bar */}
      <div className="border-t border-neutral-300/80 dark:border-neutral-800/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 py-8 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <div className="w-7 h-7 rounded-lg bg-neutral-950 dark:bg-white text-white dark:text-neutral-950 flex items-center justify-center font-heading font-black text-xs">
              {personalInfo.initial}
            </div>
            <span className="text-xs font-mono text-neutral-600 dark:text-neutral-400">
              © {new Date().getFullYear()} {personalInfo.name}. {t(uiText.footer.rights)}
            </span>
          </div>

          {/* Social Links */}
          <div className="flex items-center gap-3 sm:gap-4">
            <a
              href={personalInfo.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub Profile"
              className="p-2 rounded-full text-neutral-600 dark:text-neutral-400 hover:text-neutral-950 dark:hover:text-white hover:bg-black/5 dark:hover:bg-white/5 transition-colors"
            >
              <Github className="w-4 h-4" />
            </a>
            <a
              href={personalInfo.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn Profile"
              className="p-2 rounded-full text-neutral-600 dark:text-neutral-400 hover:text-neutral-950 dark:hover:text-white hover:bg-black/5 dark:hover:bg-white/5 transition-colors"
            >
              <Linkedin className="w-4 h-4" />
            </a>
            <a
              href={personalInfo.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp"
              className="p-2 rounded-full text-neutral-600 dark:text-neutral-400 hover:text-neutral-950 dark:hover:text-white hover:bg-black/5 dark:hover:bg-white/5 transition-colors"
            >
              <WhatsAppIcon className="w-4 h-4" />
            </a>
            <a
              href={`mailto:${personalInfo.email}`}
              aria-label="Send Email"
              className="p-2 rounded-full text-neutral-600 dark:text-neutral-400 hover:text-neutral-950 dark:hover:text-white hover:bg-black/5 dark:hover:bg-white/5 transition-colors"
            >
              <Mail className="w-4 h-4" />
            </a>

            {/* Back to Top */}
            <button
              type="button"
              onClick={scrollToTop}
              aria-label="Back to top"
              className="p-2.5 ml-1 sm:ml-2 rounded-full border border-neutral-300 dark:border-neutral-700 text-neutral-700 dark:text-neutral-300 hover:bg-neutral-950 hover:text-white dark:hover:bg-white dark:hover:text-neutral-950 transition-colors"
            >
              <ArrowUp className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
