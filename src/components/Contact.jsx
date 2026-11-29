import React from 'react';
import { motion } from 'framer-motion';
import { Mail, ArrowRight, Download, Send, ArrowUpRight } from 'lucide-react';
import { Github, Linkedin, WhatsAppIcon } from './BrandIcons';
import { useLanguage } from '../context/languageStore';
import { personalInfo, uiText } from '../data/portfolioData';

export const Contact = ({ onOpenMessageModal }) => {
  const { t } = useLanguage();

  const contactChannels = [
    {
      num: "01",
      name: "EMAIL",
      label: personalInfo.email,
      href: `mailto:${personalInfo.email}`,
      icon: Mail,
      external: false
    },
    {
      num: "02",
      name: "WHATSAPP",
      label: personalInfo.phone,
      href: personalInfo.whatsapp,
      icon: WhatsAppIcon,
      external: true
    },
    {
      num: "03",
      name: "GITHUB",
      label: "github.com/aaversehere",
      href: personalInfo.github,
      icon: Github,
      external: true
    },
    {
      num: "04",
      name: "LINKEDIN",
      label: "linkedin.com/in/abdullah-azzam",
      href: personalInfo.linkedin,
      icon: Linkedin,
      external: true
    }
  ];

  return (
    <section id="contact" className="py-24 sm:py-36 px-4 sm:px-8 max-w-7xl mx-auto relative">
      {/* Giant Typography Heading */}
      <div className="mb-8 sm:mb-12">
        <motion.span
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-xs font-mono font-bold tracking-[0.25em] text-neutral-500 dark:text-neutral-300 uppercase block mb-3"
        >
          {t(uiText.contact.eyebrow)}
        </motion.span>
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-5xl sm:text-7xl md:text-8xl lg:text-[7.2vw] font-heading font-black tracking-tighter text-neutral-950 dark:text-white uppercase leading-[0.92] select-none"
        >
          {t(uiText.contact.heading)}
        </motion.h2>
        <p className="mt-6 text-lg sm:text-2xl font-heading font-semibold text-neutral-600 dark:text-neutral-300">
          {t(uiText.contact.subHeading)}
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        {/* Left Col: CTAs (Send Message + Download Resume) */}
        <div className="lg:col-span-5 flex flex-col gap-6">
          <p className="text-sm sm:text-base text-neutral-600 dark:text-neutral-300 leading-relaxed">
            {t(uiText.contact.body)}
          </p>

          <div className="flex flex-col sm:flex-row lg:flex-col gap-4 pt-2">
            <button
              type="button"
              onClick={onOpenMessageModal}
              id="contact-send-message-button"
              className="group inline-flex items-center justify-between px-7 py-4 rounded-2xl bg-neutral-950 text-white dark:bg-white dark:text-neutral-950 font-heading font-black text-sm uppercase tracking-wider hover:scale-[1.02] active:scale-[0.98] transition-all shadow-xl"
            >
              <div className="flex items-center gap-3">
                <Send className="w-4 h-4" />
                <span>{t(uiText.contact.sendBtn)}</span>
              </div>
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </button>

            <a
              href={personalInfo.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              download="CV_Abdullah_Azzam.pdf"
              id="contact-download-resume-button"
              className="group inline-flex items-center justify-between px-7 py-4 rounded-2xl border-2 border-neutral-900 dark:border-white text-neutral-950 dark:text-white font-heading font-black text-sm uppercase tracking-wider hover:bg-neutral-950 hover:text-white dark:hover:bg-white dark:hover:text-neutral-950 transition-all shadow-md"
            >
              <div className="flex items-center gap-3">
                <Download className="w-4 h-4" />
                <span>{t(uiText.contact.resumeBtn)}</span>
              </div>
              <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </div>

          <div className="p-6 rounded-2xl glass-card-light dark:glass-card-dark border mt-4">
            <span className="text-xs font-mono font-bold text-accent-blue dark:text-accent-cyan uppercase">
              {t(uiText.contact.locTitle)}
            </span>
            <p className="text-xs sm:text-sm font-medium text-neutral-800 dark:text-neutral-200 mt-1">
              {t(uiText.contact.locDesc)}
            </p>
          </div>
        </div>

        {/* Right Col: Contact Cards */}
        <div className="lg:col-span-7 flex flex-col gap-4">
          {contactChannels.map((channel) => {
            const Icon = channel.icon;
            return (
              <motion.a
                key={channel.num}
                href={channel.href}
                target={channel.external ? '_blank' : undefined}
                rel={channel.external ? 'noopener noreferrer' : undefined}
                whileHover={{ x: 6 }}
                className="p-5 sm:p-6 rounded-3xl glass-card-light dark:glass-card-dark border shadow-md hover:shadow-xl transition-all duration-200 group flex items-center justify-between gap-4"
              >
                <div className="flex items-center gap-4 sm:gap-5 min-w-0">
                  <div className="w-12 h-12 rounded-2xl bg-neutral-950 text-white dark:bg-white dark:text-neutral-950 flex items-center justify-center shadow-md group-hover:rotate-6 transition-transform shrink-0">
                    <Icon className="w-5 h-5" />
                  </div>
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="text-[11px] font-mono font-bold text-accent-blue dark:text-accent-cyan">
                        {channel.num}
                      </span>
                      <span className="text-[11px] font-mono font-bold text-neutral-500 dark:text-neutral-400 uppercase tracking-wider">
                        {channel.name}
                      </span>
                    </div>
                    <h4 className="text-base sm:text-lg font-heading font-bold text-neutral-950 dark:text-white mt-0.5 truncate">
                      {channel.label}
                    </h4>
                  </div>
                </div>

                <div className="p-3 rounded-full bg-black/5 dark:bg-white/5 text-neutral-700 dark:text-neutral-300 group-hover:bg-neutral-950 group-hover:text-white dark:group-hover:bg-white dark:group-hover:text-neutral-950 transition-colors shrink-0">
                  <ArrowUpRight className="w-5 h-5" />
                </div>
              </motion.a>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Contact;
