import React, { useState, useEffect } from 'react';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import ThemeToggle from './ThemeToggle';
import LanguageToggle from './LanguageToggle';
import { useTheme } from '../context/themeStore';
import { useLanguage } from '../context/languageStore';
import { personalInfo, uiText } from '../data/portfolioData';

export const Navbar = ({ onOpenContact, onNavigateArchive, currentView }) => {
  const { isDark } = useTheme();
  const { t } = useLanguage();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');

  const navLinks = [
    { id: 'work', label: t(uiText.navbar.projects), href: '#work' },
    { id: 'what-i-can-do', label: t(uiText.navbar.skills), href: '#what-i-can-do' },
    { id: 'about', label: t(uiText.navbar.about), href: '#about' },
    { id: 'awards', label: t(uiText.navbar.education), href: '#awards' },
    { id: 'trainings', label: t(uiText.navbar.experience), href: '#trainings' },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);

      if (window.scrollY < 240) {
        setActiveSection('hero');
        return;
      }

      const sections = ['work', 'what-i-can-do', 'about', 'awards', 'trainings', 'contact'];
      const scrollPos = window.scrollY + 220;

      for (const sectionId of sections) {
        const el = document.getElementById(sectionId);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPos >= top && scrollPos < top + height) {
            setActiveSection(sectionId);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && mobileMenuOpen) {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileMenuOpen]);

  const handleLinkClick = (e, href) => {
    e.preventDefault();
    setMobileMenuOpen(false);

    if (currentView !== 'home') {
      onNavigateArchive(false);
      setTimeout(() => {
        const target = document.querySelector(href);
        if (target) target.scrollIntoView({ behavior: 'smooth' });
      }, 120);
      return;
    }

    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleLogoClick = (e) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    if (currentView !== 'home') {
      onNavigateArchive(false);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 flex justify-center px-3 sm:px-4 py-4 sm:py-6 pointer-events-none">
      <nav
        aria-label="Primary Navigation"
        className={`pointer-events-auto w-full max-w-6xl rounded-full transition-all duration-300 px-3.5 sm:px-5 py-2.5 flex items-center justify-between gap-2 shadow-lg ${
          isDark
            ? 'glass-nav-dark text-neutral-200 border-neutral-800/80 shadow-black/40'
            : 'glass-nav-light text-neutral-800 border-white/60 shadow-neutral-500/10'
        } ${isScrolled ? 'backdrop-blur-xl scale-[0.99]' : ''}`}
      >
        {/* Brand / Logo */}
        <a
          href="/"
          onClick={handleLogoClick}
          aria-label={`${personalInfo.name} — Home`}
          className="flex items-center gap-2.5 group cursor-pointer shrink-0"
          id="navbar-brand-logo"
        >
          <span className="w-8 h-8 rounded-full bg-neutral-950 text-white dark:bg-white dark:text-neutral-950 flex items-center justify-center font-heading font-black text-sm shadow-sm group-hover:scale-105 transition-transform">
            {personalInfo.initial}
          </span>
          <span className="hidden lg:inline-block font-heading font-extrabold text-xs tracking-[0.18em] text-neutral-950 dark:text-white uppercase">
            {personalInfo.shortName}
          </span>
        </a>

        {/* Desktop Navigation Links */}
        <div className="hidden md:flex items-center gap-1 lg:gap-1.5">
          {navLinks.map((link) => {
            const isActive = activeSection === link.id && currentView === 'home';
            return (
              <a
                key={link.id}
                href={link.href}
                onClick={(e) => handleLinkClick(e, link.href)}
                className={`text-[11px] lg:text-xs font-semibold tracking-wider px-2.5 lg:px-3 py-1.5 rounded-full transition-all duration-200 whitespace-nowrap ${
                  isActive
                    ? isDark
                      ? 'bg-white/15 text-white'
                      : 'bg-black/10 text-neutral-950'
                    : 'text-neutral-600 dark:text-neutral-400 hover:text-neutral-950 dark:hover:text-white hover:bg-black/5 dark:hover:bg-white/5'
                }`}
              >
                {link.label}
              </a>
            );
          })}

          {/* Quick toggle to Archive / Home */}
          <button
            type="button"
            onClick={() => onNavigateArchive(currentView !== 'archive')}
            className={`text-[11px] lg:text-xs font-semibold tracking-wider px-2.5 lg:px-3 py-1.5 rounded-full transition-all duration-200 whitespace-nowrap ${
              currentView === 'archive'
                ? 'bg-accent-blue text-white shadow-sm'
                : 'text-neutral-600 dark:text-neutral-400 hover:text-neutral-950 dark:hover:text-white hover:bg-black/5 dark:hover:bg-white/5'
            }`}
          >
            {currentView === 'archive' ? t(uiText.navbar.home) : t(uiText.navbar.archive)}
          </button>
        </div>

        {/* Right Actions: Language Toggle + Theme Toggle + Hire Me button */}
        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          <LanguageToggle />
          <ThemeToggle />

          <button
            type="button"
            onClick={onOpenContact}
            id="navbar-hire-me-button"
            className={`hidden sm:inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-bold tracking-wider uppercase transition-all duration-300 border hover:scale-105 active:scale-95 whitespace-nowrap ${
              isDark
                ? 'border-neutral-400 text-white hover:bg-white hover:text-neutral-950 hover:border-white shadow-sm shadow-white/5'
                : 'border-neutral-800 text-neutral-950 hover:bg-neutral-950 hover:text-white hover:border-neutral-950 shadow-sm'
            }`}
          >
            <span>{t(uiText.navbar.hireMe)}</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </button>

          {/* Mobile menu toggle button */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 rounded-full text-neutral-700 dark:text-neutral-300 hover:bg-black/5 dark:hover:bg-white/5"
            aria-label="Toggle navigation menu"
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </nav>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div
          className={`pointer-events-auto md:hidden fixed top-20 left-4 right-4 rounded-3xl p-6 shadow-2xl border transition-all duration-300 ${
            isDark
              ? 'bg-neutral-900/95 backdrop-blur-2xl border-neutral-800 text-white'
              : 'bg-white/95 backdrop-blur-2xl border-neutral-200 text-neutral-900'
          }`}
        >
          <div className="flex flex-col gap-2.5">
            {navLinks.map((link) => (
              <a
                key={link.id}
                href={link.href}
                onClick={(e) => handleLinkClick(e, link.href)}
                className="text-sm font-bold tracking-wider py-2.5 px-4 rounded-xl hover:bg-black/5 dark:hover:bg-white/5 transition-colors"
              >
                {link.label}
              </a>
            ))}
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onNavigateArchive(currentView !== 'archive');
              }}
              className="text-left text-sm font-bold tracking-wider py-2.5 px-4 rounded-xl hover:bg-black/5 dark:hover:bg-white/5 transition-colors text-accent-blue dark:text-accent-cyan"
            >
              {currentView === 'archive'
                ? t(uiText.navbar.backToHome)
                : t(uiText.navbar.viewAllArchives)}
            </button>
            <div className="pt-3 mt-1 border-t border-neutral-200 dark:border-neutral-800 flex items-center justify-between gap-3">
              <span className="text-xs font-semibold text-neutral-500">
                {t(uiText.navbar.available)}
              </span>
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenContact();
                }}
                className="px-4 py-2 rounded-full bg-neutral-950 text-white dark:bg-white dark:text-neutral-950 text-xs font-bold uppercase tracking-wider shrink-0"
              >
                {t(uiText.navbar.contactNow)}
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
