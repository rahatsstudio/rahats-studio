import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { NAV_LINKS, STUDIO_INFO } from '../data/studioData';

export function Navbar() {
  const [activeSection, setActiveSection] = useState<string>('home');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const next = window.scrollY > 16;
      setScrolled((prev) => (prev === next ? prev : next));
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const elements = NAV_LINKS.map((link) => document.getElementById(link.id)).filter(
      (el): el is HTMLElement => el !== null
    );

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting && entry.target.id) {
            setActiveSection(entry.target.id);
          }
        }
      },
      {
        rootMargin: '-30% 0px -55% 0px',
        threshold: 0.05,
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileMenuOpen]);

  const handleNavClick = (sectionId: string) => {
    setMobileMenuOpen(false);
    setActiveSection(sectionId);
  };

  return (
    <header className="fixed inset-x-0 top-3 z-40 px-4 sm:px-6 lg:px-8 pointer-events-none">
      <div className="mx-auto max-w-6xl pointer-events-auto">
        <div
          className={`liquid-glass-nav rounded-2xl px-4 sm:px-6 h-14 flex items-center justify-between gap-8 transition-shadow duration-200 ${
            scrolled ? 'shadow-[0_12px_30px_-12px_rgba(15,23,42,0.12)]' : ''
          }`}
        >
          {/* Zone 1: Brand wordmark */}
          <a
            href="#home"
            onClick={() => handleNavClick('home')}
            className="font-display text-sm sm:text-base font-bold tracking-[0.04em] text-[#0f172a] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0284c7] rounded-md px-1 py-0.5"
          >
            {STUDIO_INFO.brandName}
          </a>

          {/* Zone 2: Primary navigation links */}
          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-6 lg:gap-7"
          >
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.id}
                  href={`#${link.id}`}
                  aria-current={isActive ? 'page' : undefined}
                  onClick={() => handleNavClick(link.id)}
                  className={`relative py-1.5 text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0284c7] rounded-md px-1 ${
                    isActive
                      ? 'text-[#0284c7]'
                      : 'text-[#475569] hover:text-[#0f172a]'
                  }`}
                >
                  {link.label}
                  <span
                    aria-hidden="true"
                    className={`absolute inset-x-1 -bottom-0.5 h-[2px] rounded-full bg-[#0284c7] transition-opacity duration-150 ${
                      isActive ? 'opacity-100' : 'opacity-0'
                    }`}
                  />
                </a>
              );
            })}
          </nav>

          {/* Zone 3: Primary action / Mobile menu button */}
          <div className="flex items-center shrink-0">
            <a
              href="#contact"
              onClick={() => handleNavClick('contact')}
              className="hidden md:inline-flex items-center justify-center btn-primary text-white text-xs sm:text-sm font-medium px-4 py-2 rounded-xl whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#0284c7]"
            >
              Contact Me
            </a>

            <button
              type="button"
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-navigation-drawer"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-xl text-[#0f172a] hover:bg-sky-50 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0284c7]"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Lightweight CSS Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <nav
            id="mobile-navigation-drawer"
            aria-label="Mobile navigation"
            className="md:hidden mt-2 bg-white/95 border border-sky-100 rounded-2xl p-2.5 shadow-[0_18px_40px_-14px_rgba(15,23,42,0.16)] modal-animate-in"
          >
            <ul className="flex flex-col divide-y divide-slate-100">
              {NAV_LINKS.map((link) => {
                const isActive = activeSection === link.id;
                return (
                  <li key={link.id}>
                    <a
                      href={`#${link.id}`}
                      aria-current={isActive ? 'page' : undefined}
                      onClick={() => handleNavClick(link.id)}
                      className={`flex items-center justify-between px-3.5 py-3 min-h-[44px] rounded-xl text-sm font-medium transition-colors ${
                        isActive
                          ? 'text-[#0284c7] bg-sky-50/70'
                          : 'text-[#334155] hover:text-[#0f172a] hover:bg-slate-50'
                      }`}
                    >
                      <span>{link.label}</span>
                      {isActive && (
                        <span className="text-xs font-medium text-[#0284c7]">
                          Active
                        </span>
                      )}
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>
        )}
      </div>
    </header>
  );
}
