import React, { useState, useEffect, useCallback } from 'react';
import { ThemeProvider } from './context/ThemeContext';
import { LanguageProvider } from './context/LanguageContext';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import WorkGallery from './components/WorkGallery';
import WhatICanDo from './components/WhatICanDo';
import About from './components/About';
import Awards from './components/Awards';
import Trainings from './components/Trainings';
import Contact from './components/Contact';
import Footer from './components/Footer';
import ContactModal from './components/ContactModal';
import ProjectArchive from './components/ProjectArchive';
import ProjectDetailModal from './components/ProjectDetailModal';

const getInitialViewFromPath = () => {
  const path = window.location.pathname.replace(/\/+$/, '');
  return path === '/archive' || path === '/work' ? 'archive' : 'home';
};

export function PortfolioContent() {
  const [currentView, setCurrentView] = useState(getInitialViewFromPath);
  const [isContactModalOpen, setIsContactModalOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState(null);

  useEffect(() => {
    const handlePopState = () => {
      setCurrentView(getInitialViewFromPath());
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const handleNavigateArchive = useCallback((toArchive) => {
    const nextView = toArchive ? 'archive' : 'home';
    const nextPath = toArchive ? '/archive' : '/';

    if (window.location.pathname !== nextPath) {
      window.history.pushState({}, '', nextPath);
    }

    setCurrentView(nextView);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  return (
    <div className="min-h-screen relative text-neutral-900 dark:text-neutral-100 selection:bg-neutral-900 selection:text-white dark:selection:bg-white dark:selection:text-neutral-900 transition-colors duration-500">
      <Navbar
        currentView={currentView}
        onNavigateArchive={handleNavigateArchive}
        onOpenContact={() => setIsContactModalOpen(true)}
      />

      <main>
        {currentView === 'home' ? (
          <>
            <Hero />
            <WorkGallery
              onNavigateArchive={() => handleNavigateArchive(true)}
              onSelectProject={(proj) => setSelectedProject(proj)}
            />
            <WhatICanDo />
            <About />
            <Awards />
            <Trainings />
            <Contact onOpenMessageModal={() => setIsContactModalOpen(true)} />
          </>
        ) : (
          <ProjectArchive onBackToHome={() => handleNavigateArchive(false)} />
        )}
      </main>

      <Footer onOpenContact={() => setIsContactModalOpen(true)} />

      <ContactModal
        isOpen={isContactModalOpen}
        onClose={() => setIsContactModalOpen(false)}
      />

      <ProjectDetailModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </div>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <LanguageProvider>
        <PortfolioContent />
      </LanguageProvider>
    </ThemeProvider>
  );
}
