import React, { useEffect, useState, useCallback } from 'react';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import AboutSection from './components/AboutSection';
import EngineeringFocusSection from './components/EngineeringFocusSection';
import TechStackSection from './components/TechStackSection';
import ProjectsSection from './components/ProjectsSection';
import WorkbenchSection from './components/WorkbenchSection';
import ContactAndFooter from './components/ContactAndFooter';
import DeviceConsole from './components/DeviceConsole';

function initialTheme() {
  try {
    return localStorage.getItem('thamasha-portfolio-theme') === 'dark' ? 'dark' : 'light';
  } catch {
    return 'light';
  }
}

export default function App() {
  const [theme, setTheme] = useState(initialTheme);
  const [consoleOpen, setConsoleOpen] = useState(false);
  const toggleTheme = useCallback(() => setTheme(current => current === 'light' ? 'dark' : 'light'), []);
  const toggleConsole = useCallback(() => setConsoleOpen(open => !open), []);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    try {
      localStorage.setItem('thamasha-portfolio-theme', theme);
    } catch {
      // Storage can be unavailable in a standalone preview.
    }
  }, [theme]);

  useEffect(() => {
    if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const targets = document.querySelectorAll('.section-heading, .portrait, .about-copy, .focus-layout, .stack-tabs, .stack-content, .project-list, .lab-section, .contact-inner');
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.add('reveal-visible');
        observer.unobserve(entry.target);
      }
    }, { threshold: 0.08, rootMargin: '0px 0px 100px 0px' });
    for (const target of targets) {
      target.classList.add('reveal-on-scroll');
      observer.observe(target);
    }
    return () => {
      observer.disconnect();
      for (const target of targets) target.classList.remove('reveal-on-scroll', 'reveal-visible');
    };
  }, []);

  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <Navbar theme={theme} toggleTheme={toggleTheme} />
      <main id="main">
        <HeroSection />
        <AboutSection />
        <EngineeringFocusSection />
        <TechStackSection />
        <ProjectsSection />
        <WorkbenchSection />
        <ContactAndFooter />
      </main>
      <DeviceConsole isOpen={consoleOpen} onToggle={toggleConsole} theme={theme} toggleTheme={toggleTheme} />
    </>
  );
}


