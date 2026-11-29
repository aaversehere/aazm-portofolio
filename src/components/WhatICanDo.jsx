import React from 'react';
import { motion } from 'framer-motion';
import { Code2, Cpu, CheckCircle2, Workflow } from 'lucide-react';
import {
  ReactIcon,
  TypeScriptIcon,
  JavaScriptIcon,
  TailwindIcon,
  HtmlCssIcon,
  ViteIcon,
  SupabaseIcon,
  PostgresIcon,
  ChartJsIcon,
  GitIcon,
  Github,
  VercelIcon,
  DockerIcon,
  VSCodeIcon,
  AiStudioIcon,
  Figma,
  RestApiIcon,
  PwaIcon
} from './BrandIcons';
import TypewriterText from './TypewriterText';
import { useLanguage } from '../context/languageStore';
import { whatICanDo, uiText } from '../data/portfolioData';

const brandConfigs = {
  "React.js": {
    Icon: ReactIcon,
    accent: "#00D8FF",
    glowClass: "hover:shadow-[0_14px_35px_-8px_rgba(0,216,255,0.35)] hover:border-[#00D8FF]/60",
    bgClass: "from-[#00D8FF]/15 via-[#00D8FF]/5 to-transparent",
    iconBg: "bg-[#00D8FF]/10 text-[#00D8FF] shadow-[0_0_15px_rgba(0,216,255,0.2)]",
    dotColor: "#00D8FF"
  },
  "TypeScript": {
    Icon: TypeScriptIcon,
    accent: "#3178C6",
    glowClass: "hover:shadow-[0_14px_35px_-8px_rgba(49,120,198,0.35)] hover:border-[#3178C6]/60",
    bgClass: "from-[#3178C6]/15 via-[#3178C6]/5 to-transparent",
    iconBg: "bg-[#3178C6]/10 text-[#3178C6] shadow-[0_0_15px_rgba(49,120,198,0.2)]",
    dotColor: "#3178C6"
  },
  "JavaScript": {
    Icon: JavaScriptIcon,
    accent: "#F7DF1E",
    glowClass: "hover:shadow-[0_14px_35px_-8px_rgba(247,223,30,0.35)] hover:border-[#F7DF1E]/60",
    bgClass: "from-[#F7DF1E]/15 via-[#F7DF1E]/5 to-transparent",
    iconBg: "bg-[#F7DF1E]/15 text-[#E5A900] shadow-[0_0_15px_rgba(247,223,30,0.25)]",
    dotColor: "#E5A900"
  },
  "Tailwind CSS": {
    Icon: TailwindIcon,
    accent: "#38BDF8",
    glowClass: "hover:shadow-[0_14px_35px_-8px_rgba(56,189,248,0.35)] hover:border-[#38BDF8]/60",
    bgClass: "from-[#38BDF8]/15 via-[#38BDF8]/5 to-transparent",
    iconBg: "bg-[#38BDF8]/10 text-[#38BDF8] shadow-[0_0_15px_rgba(56,189,248,0.2)]",
    dotColor: "#38BDF8"
  },
  "HTML5 & CSS3": {
    Icon: HtmlCssIcon,
    accent: "#E34F26",
    glowClass: "hover:shadow-[0_14px_35px_-8px_rgba(227,79,38,0.35)] hover:border-[#E34F26]/60",
    bgClass: "from-[#E34F26]/15 via-[#E34F26]/5 to-transparent",
    iconBg: "bg-[#E34F26]/10 text-[#E34F26] shadow-[0_0_15px_rgba(227,79,38,0.2)]",
    dotColor: "#E34F26"
  },
  "Vite": {
    Icon: ViteIcon,
    accent: "#BD34FE",
    glowClass: "hover:shadow-[0_14px_35px_-8px_rgba(189,52,254,0.35)] hover:border-[#BD34FE]/60",
    bgClass: "from-[#BD34FE]/15 via-[#FFD427]/5 to-transparent",
    iconBg: "bg-[#BD34FE]/10 text-[#BD34FE] shadow-[0_0_15px_rgba(189,52,254,0.2)]",
    dotColor: "#BD34FE"
  },
  "Supabase": {
    Icon: SupabaseIcon,
    accent: "#3ECF8E",
    glowClass: "hover:shadow-[0_14px_35px_-8px_rgba(62,207,142,0.35)] hover:border-[#3ECF8E]/60",
    bgClass: "from-[#3ECF8E]/15 via-[#3ECF8E]/5 to-transparent",
    iconBg: "bg-[#3ECF8E]/10 text-[#3ECF8E] shadow-[0_0_15px_rgba(62,207,142,0.2)]",
    dotColor: "#3ECF8E"
  },
  "PostgreSQL": {
    Icon: PostgresIcon,
    accent: "#336791",
    glowClass: "hover:shadow-[0_14px_35px_-8px_rgba(51,103,145,0.35)] hover:border-[#336791]/60",
    bgClass: "from-[#336791]/15 via-[#336791]/5 to-transparent",
    iconBg: "bg-[#336791]/10 text-[#336791] shadow-[0_0_15px_rgba(51,103,145,0.2)]",
    dotColor: "#336791"
  },
  "Chart.js": {
    Icon: ChartJsIcon,
    accent: "#FF6384",
    glowClass: "hover:shadow-[0_14px_35px_-8px_rgba(255,99,132,0.35)] hover:border-[#FF6384]/60",
    bgClass: "from-[#FF6384]/15 via-[#FF6384]/5 to-transparent",
    iconBg: "bg-[#FF6384]/10 text-[#FF6384] shadow-[0_0_15px_rgba(255,99,132,0.2)]",
    dotColor: "#FF6384"
  },
  "Git": {
    Icon: GitIcon,
    accent: "#F05032",
    glowClass: "hover:shadow-[0_14px_35px_-8px_rgba(240,80,50,0.35)] hover:border-[#F05032]/60",
    bgClass: "from-[#F05032]/15 via-[#F05032]/5 to-transparent",
    iconBg: "bg-[#F05032]/10 text-[#F05032] shadow-[0_0_15px_rgba(240,80,50,0.2)]",
    dotColor: "#F05032"
  },
  "GitHub": {
    Icon: Github,
    accent: "#A855F7",
    glowClass: "hover:shadow-[0_14px_35px_-8px_rgba(168,85,247,0.35)] hover:border-neutral-500",
    bgClass: "from-purple-600/15 via-purple-600/5 to-transparent",
    iconBg: "bg-black/5 dark:bg-white/10 text-neutral-900 dark:text-white shadow-[0_0_15px_rgba(168,85,247,0.2)]",
    dotColor: "#A855F7"
  },
  "Vercel": {
    Icon: VercelIcon,
    accent: "#000000",
    glowClass: "hover:shadow-[0_14px_35px_-8px_rgba(0,0,0,0.3)] dark:hover:shadow-[0_14px_35px_-8px_rgba(255,255,255,0.25)] hover:border-neutral-500",
    bgClass: "from-neutral-500/15 via-neutral-500/5 to-transparent",
    iconBg: "bg-black/5 dark:bg-white/10 text-neutral-900 dark:text-white shadow-[0_0_15px_rgba(0,0,0,0.15)]",
    dotColor: "#71717A"
  },
  "Docker": {
    Icon: DockerIcon,
    accent: "#2496ED",
    glowClass: "hover:shadow-[0_14px_35px_-8px_rgba(36,150,237,0.35)] hover:border-[#2496ED]/60",
    bgClass: "from-[#2496ED]/15 via-[#2496ED]/5 to-transparent",
    iconBg: "bg-[#2496ED]/10 text-[#2496ED] shadow-[0_0_15px_rgba(36,150,237,0.2)]",
    dotColor: "#2496ED"
  },
  "VS Code": {
    Icon: VSCodeIcon,
    accent: "#007ACC",
    glowClass: "hover:shadow-[0_14px_35px_-8px_rgba(0,122,204,0.35)] hover:border-[#007ACC]/60",
    bgClass: "from-[#007ACC]/15 via-[#007ACC]/5 to-transparent",
    iconBg: "bg-[#007ACC]/10 text-[#007ACC] shadow-[0_0_15px_rgba(0,122,204,0.2)]",
    dotColor: "#007ACC"
  },
  "AI Studio": {
    Icon: AiStudioIcon,
    accent: "#8E51FF",
    glowClass: "hover:shadow-[0_14px_35px_-8px_rgba(142,81,255,0.35)] hover:border-[#8E51FF]/60",
    bgClass: "from-[#8E51FF]/15 via-[#1B73E8]/5 to-transparent",
    iconBg: "bg-[#8E51FF]/10 text-[#8E51FF] shadow-[0_0_15px_rgba(142,81,255,0.2)]",
    dotColor: "#8E51FF"
  },
  "Figma": {
    Icon: Figma,
    accent: "#F24E1E",
    glowClass: "hover:shadow-[0_14px_35px_-8px_rgba(242,78,30,0.35)] hover:border-[#A259FF]/60",
    bgClass: "from-[#A259FF]/15 via-[#F24E1E]/5 to-transparent",
    iconBg: "bg-[#A259FF]/10 text-[#A259FF] shadow-[0_0_15px_rgba(162,89,255,0.2)]",
    dotColor: "#F24E1E"
  },
  "REST APIs": {
    Icon: RestApiIcon,
    accent: "#10B981",
    glowClass: "hover:shadow-[0_14px_35px_-8px_rgba(16,185,129,0.35)] hover:border-[#10B981]/60",
    bgClass: "from-[#10B981]/15 via-[#10B981]/5 to-transparent",
    iconBg: "bg-[#10B981]/10 text-[#10B981] shadow-[0_0_15px_rgba(16,185,129,0.2)]",
    dotColor: "#10B981"
  },
  "PWA": {
    Icon: PwaIcon,
    accent: "#5A0FC8",
    glowClass: "hover:shadow-[0_14px_35px_-8px_rgba(90,15,200,0.35)] hover:border-[#5A0FC8]/60",
    bgClass: "from-[#5A0FC8]/15 via-[#9C27B0]/5 to-transparent",
    iconBg: "bg-[#5A0FC8]/10 text-[#5A0FC8] shadow-[0_0_15px_rgba(90,15,200,0.2)]",
    dotColor: "#7C3AED"
  }
};

export const WhatICanDo = () => {
  const { t } = useLanguage();

  return (
    <section id="what-i-can-do" className="py-24 sm:py-32 px-4 sm:px-8 max-w-7xl mx-auto relative">
      {/* Header */}
      <div className="flex flex-col items-center text-center mb-16 sm:mb-20">
        <span className="text-xs font-mono font-bold tracking-[0.25em] text-neutral-500 dark:text-neutral-300 uppercase mb-3">
          {t(uiText.whatICanDo.eyebrow)}
        </span>
        <TypewriterText
          text={t(uiText.whatICanDo.heading)}
          className="text-4xl sm:text-6xl md:text-7xl font-heading font-black tracking-tight text-neutral-950 dark:text-white"
        />
        <p className="mt-4 max-w-xl text-sm sm:text-base text-neutral-600 dark:text-neutral-300 leading-relaxed">
          {t(uiText.whatICanDo.subtitle)}
        </p>
      </div>

      {/* Two Large Side-by-Side Cards (01 and 02) */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16">
        {/* CARD 01 */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative rounded-3xl p-8 sm:p-10 glass-card-light dark:glass-card-dark border shadow-xl hover:shadow-2xl transition-all duration-300 group flex flex-col justify-between overflow-hidden"
        >
          <div className="absolute top-4 right-6 text-7xl sm:text-9xl font-heading font-black text-black/[0.04] dark:text-white/[0.04] select-none pointer-events-none group-hover:scale-105 transition-transform">
            01
          </div>

          <div>
            <div className="flex items-center gap-4 mb-6">
              <div className="w-14 h-14 rounded-2xl bg-neutral-950 text-white dark:bg-white dark:text-neutral-950 flex items-center justify-center shrink-0 shadow-lg group-hover:rotate-6 transition-transform">
                <Code2 className="w-7 h-7" />
              </div>
              <div>
                <span className="text-xs font-mono font-bold text-accent-blue dark:text-accent-cyan uppercase tracking-wider">
                  {t(uiText.whatICanDo.card01Badge)}
                </span>
                <h3 className="text-2xl sm:text-3xl font-heading font-black text-neutral-950 dark:text-white leading-tight">
                  {t(whatICanDo.card01.title)}
                </h3>
              </div>
            </div>

            <p className="text-sm sm:text-base text-neutral-600 dark:text-neutral-300 leading-relaxed mb-8">
              {t(whatICanDo.card01.description)}
            </p>

            <div className="flex flex-wrap gap-2.5">
              {whatICanDo.card01.skills.map((skill) => (
                <span
                  key={skill}
                  className="px-3.5 py-1.5 rounded-full text-xs font-semibold bg-neutral-900/5 dark:bg-white/10 text-neutral-800 dark:text-neutral-200 border border-neutral-300 dark:border-neutral-700/80 hover:border-neutral-950 dark:hover:border-white transition-colors"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>

          <div className="mt-8 pt-6 border-t border-neutral-200 dark:border-neutral-800 flex items-center justify-between gap-2 text-xs font-mono text-neutral-500 dark:text-neutral-400">
            <span>{t(uiText.whatICanDo.card01FooterLeft)}</span>
            <span className="flex items-center gap-1 text-emerald-500 shrink-0">
              <CheckCircle2 className="w-3.5 h-3.5" /> {t(uiText.whatICanDo.card01FooterRight)}
            </span>
          </div>
        </motion.div>

        {/* CARD 02 */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="relative rounded-3xl p-8 sm:p-10 glass-card-light dark:glass-card-dark border shadow-xl hover:shadow-2xl transition-all duration-300 group flex flex-col justify-between overflow-hidden"
        >
          <div className="absolute top-4 right-6 text-7xl sm:text-9xl font-heading font-black text-black/[0.04] dark:text-white/[0.04] select-none pointer-events-none group-hover:scale-105 transition-transform">
            02
          </div>

          <div>
            <div className="flex items-center gap-4 mb-6">
              <div className="w-14 h-14 rounded-2xl bg-neutral-950 text-white dark:bg-white dark:text-neutral-950 flex items-center justify-center shrink-0 shadow-lg group-hover:rotate-6 transition-transform">
                <Workflow className="w-7 h-7" />
              </div>
              <div>
                <span className="text-xs font-mono font-bold text-accent-blue dark:text-accent-cyan uppercase tracking-wider">
                  {t(uiText.whatICanDo.card02Badge)}
                </span>
                <h3 className="text-2xl sm:text-3xl font-heading font-black text-neutral-950 dark:text-white leading-tight">
                  {t(whatICanDo.card02.title)}
                </h3>
              </div>
            </div>

            <p className="text-sm sm:text-base text-neutral-600 dark:text-neutral-300 leading-relaxed mb-8">
              {t(whatICanDo.card02.description)}
            </p>

            <div className="flex flex-wrap gap-2.5">
              {whatICanDo.card02.skills.map((skill) => (
                <span
                  key={skill}
                  className="px-3.5 py-1.5 rounded-full text-xs font-semibold bg-neutral-900/5 dark:bg-white/10 text-neutral-800 dark:text-neutral-200 border border-neutral-300 dark:border-neutral-700/80 hover:border-neutral-950 dark:hover:border-white transition-colors"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>

          <div className="mt-8 pt-6 border-t border-neutral-200 dark:border-neutral-800 flex items-center justify-between gap-2 text-xs font-mono text-neutral-500 dark:text-neutral-400">
            <span>{t(uiText.whatICanDo.card02FooterLeft)}</span>
            <span className="flex items-center gap-1 text-emerald-500 shrink-0">
              <CheckCircle2 className="w-3.5 h-3.5" /> {t(uiText.whatICanDo.card02FooterRight)}
            </span>
          </div>
        </motion.div>
      </div>

      {/* Bottom Grid: 18 Tools & Technologies */}
      <div className="mt-8 p-8 sm:p-10 rounded-3xl glass-card-light dark:glass-card-dark border shadow-xl relative overflow-hidden">
        <div className="absolute -top-32 -left-32 w-80 h-80 bg-accent-blue/10 dark:bg-accent-blue/5 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-32 -right-32 w-80 h-80 bg-purple-500/10 dark:bg-purple-500/5 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-10">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="w-2 h-2 rounded-full bg-accent-blue animate-pulse" />
              <span className="text-xs font-mono font-bold tracking-widest text-accent-blue dark:text-accent-cyan uppercase">
                {t(uiText.whatICanDo.toolkitEyebrow)}
              </span>
            </div>
            <h4 className="text-2xl sm:text-3xl font-heading font-black text-neutral-950 dark:text-white">
              {t(uiText.whatICanDo.toolkitHeading)}
            </h4>
          </div>
          <span className="text-xs font-mono text-neutral-600 dark:text-neutral-300 bg-neutral-900/5 dark:bg-white/10 px-3.5 py-1.5 rounded-full border border-neutral-200 dark:border-neutral-800 self-start sm:self-auto backdrop-blur-md">
            {t(uiText.whatICanDo.toolkitCount)}
          </span>
        </div>

        <div className="relative z-10 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-4 sm:gap-5">
          {whatICanDo.techIcons.map((tool) => {
            const config = brandConfigs[tool.name] || {
              Icon: Cpu,
              accent: "#3B82F6",
              glowClass: "hover:shadow-[0_10px_25px_-5px_rgba(59,130,246,0.3)] hover:border-blue-500/50",
              bgClass: "from-blue-500/10 to-transparent",
              iconBg: "bg-blue-500/10 text-blue-500",
              dotColor: "#3B82F6"
            };
            const IconComp = config.Icon;

            return (
              <motion.div
                key={tool.name}
                whileHover={{ y: -6, scale: 1.03 }}
                transition={{ type: "spring", stiffness: 450, damping: 22 }}
                className={`relative p-5 rounded-2xl bg-white/85 dark:bg-neutral-900/85 backdrop-blur-xl border border-neutral-200/90 dark:border-neutral-800/90 flex flex-col items-center text-center justify-between gap-3.5 group transition-all duration-300 shadow-sm hover:shadow-xl overflow-hidden cursor-default ${config.glowClass}`}
              >
                <div
                  className={`absolute inset-0 bg-gradient-to-b ${config.bgClass} opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none`}
                />

                <div
                  className="absolute top-0 left-3 right-3 h-[2.5px] opacity-0 group-hover:opacity-100 transition-all duration-300 rounded-full"
                  style={{ backgroundColor: config.accent }}
                />

                <div
                  className={`relative w-14 h-14 rounded-2xl flex items-center justify-center p-2.5 transition-all duration-300 group-hover:scale-110 shadow-sm ${config.iconBg}`}
                >
                  <IconComp className="w-7 h-7 transition-transform duration-300 group-hover:rotate-6 drop-shadow-sm" />
                </div>

                <div className="relative z-10 w-full flex flex-col items-center">
                  <span className="text-xs sm:text-[13px] font-heading font-extrabold text-neutral-900 dark:text-white transition-colors leading-tight group-hover:text-neutral-950 dark:group-hover:text-white">
                    {tool.name}
                  </span>
                  <div className="mt-1.5 flex items-center justify-center gap-1.5 max-w-full">
                    <span
                      className="w-1.5 h-1.5 rounded-full shrink-0 shadow-sm"
                      style={{ backgroundColor: config.dotColor }}
                    />
                    <span className="text-[10px] font-mono text-neutral-500 dark:text-neutral-400 truncate max-w-[105px]">
                      {tool.category}
                    </span>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default WhatICanDo;
