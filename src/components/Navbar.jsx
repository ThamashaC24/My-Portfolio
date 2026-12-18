import React, { useState, useEffect, useRef } from 'react';
import { ArrowUpRight, ArrowUp, Menu, Moon, Sun, X } from 'lucide-react';

const NAV_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Expertise', href: '#focus' },
  { label: 'Tech stack', href: '#stack' },
  { label: 'Projects', href: '#projects' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar({ theme, toggleTheme }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('');
  const [scrolled, setScrolled] = useState(false);
  const [showBackToTop, setShowBackToTop] = useState(false);
  const progressRef = useRef(null);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const y = window.scrollY;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      if (progressRef.current) progressRef.current.style.transform = 'scaleX(' + (max > 0 ? Math.min(1, y / max) : 0) + ')';
      setScrolled(y > 12);
      setShowBackToTop(y > 550);
      let section = '';
      for (const link of NAV_LINKS) {
        const item = document.getElementById(link.href.slice(1));
        if (item && item.getBoundingClientRect().top <= Math.min(window.innerHeight * 0.35, 180)) section = link.href;
      }
      setActiveSection(section);
    };
    const schedule = () => { if (!frame) frame = requestAnimationFrame(update); };
    update();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    return () => {
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <header className={'site-header' + (scrolled ? ' is-scrolled' : '')}>
      <div className="page-width nav-inner">
        <a className="wordmark" href="#top" onClick={() => setMobileOpen(false)} aria-label="Thamasha, home">
          <span className="wordmark-icon">TC</span><span>Thamasha<span className="brand-period">.</span></span>
        </a>
        <nav id="site-nav" aria-label="Main navigation" className={mobileOpen ? 'navigation is-open' : 'navigation'}>
          {NAV_LINKS.map(link => (
            <a key={link.href} href={link.href} aria-current={activeSection === link.href ? 'location' : undefined} className={link.href === '#contact' ? 'nav-contact' : ''} onClick={() => setMobileOpen(false)}>
              {link.label}{link.href === '#contact' && <ArrowUpRight size={14} />}
            </a>
          ))}
        </nav>
        <div className="nav-actions">
          <button type="button" className="icon-button theme-button" aria-label={theme === 'light' ? 'Switch to dark mode' : 'Switch to light mode'} onClick={toggleTheme}>
            {theme === 'light' ? <Moon size={19} strokeWidth={1.7} /> : <Sun size={20} strokeWidth={1.7} />}
          </button>
          <button type="button" className="icon-button menu-button" aria-label={mobileOpen ? 'Close menu' : 'Open menu'} aria-expanded={mobileOpen} aria-controls="site-nav" onClick={() => setMobileOpen(!mobileOpen)}>
            {mobileOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>
      <div ref={progressRef} className="reading-progress" aria-hidden="true" />
      <button type="button" className={'back-to-top icon-button' + (showBackToTop ? ' is-visible' : '')} aria-label="Back to top" title="Back to top" tabIndex={showBackToTop ? 0 : -1} aria-hidden={!showBackToTop} onClick={() => window.scrollTo({ top: 0, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' })}>
        <ArrowUp size={19} strokeWidth={1.8} />
      </button>
    </header>
  );
}


