'use client';

import React, { useEffect, useRef, useState } from 'react';
import { RESUME_DATA } from '@/lib/resume-data';
import { Menu, X } from 'lucide-react';

const MENU_LINKS = [
  { label: 'Home', href: '#home', id: 'home' },
  { label: 'Work', href: '#work', id: 'work' },
  { label: 'About', href: '#about', id: 'about' },
  { label: 'FAQ', href: '#faq', id: 'faq' },
];

export function Navbar() {
  const [pastHero, setPastHero] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeId, setActiveId] = useState('home');
  const toggleRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      const hero = document.getElementById('home');
      const heroBottom = hero ? hero.offsetTop + hero.offsetHeight - 140 : 520;
      setPastHero(window.scrollY > heroBottom);

      const scrollPos = window.scrollY + 220;
      let current = 'home';
      for (let i = MENU_LINKS.length - 1; i >= 0; i--) {
        const el = document.querySelector(MENU_LINKS[i].href) as HTMLElement | null;
        if (el && el.offsetTop <= scrollPos) {
          current = MENU_LINKS[i].id;
          break;
        }
      }
      setActiveId(current);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && mobileOpen) {
        setMobileOpen(false);
        toggleRef.current?.focus();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  return (
    <header className="fixed inset-x-0 top-5 z-50 flex flex-col items-center px-4 pointer-events-none">
      {/* Desktop floating centered pill */}
      <nav
        aria-label="Primary"
        className="pointer-events-auto hidden sm:inline-flex items-center gap-1 rounded-full border border-white/15 bg-[#162734]/75 p-1.5 backdrop-blur-xl"
      >
        {MENU_LINKS.map((item) => {
          const isActive = activeId === item.id;
          return (
            <a
              key={item.id}
              href={item.href}
              aria-current={isActive ? 'location' : undefined}
              className={`whitespace-nowrap shrink-0 rounded-full px-4 py-2 text-sm font-medium transition-colors duration-150 ${
                isActive
                  ? 'bg-white/10 text-white'
                  : 'text-white/75 hover:text-white'
              }`}
            >
              {item.label}
            </a>
          );
        })}

        {pastHero && (
          <a
            href={`mailto:${RESUME_DATA.email}`}
            id="nav-lets-talk-btn"
            className="ml-1 whitespace-nowrap shrink-0 rounded-full bg-white px-4 py-2 text-sm font-semibold text-[#081822] transition-opacity duration-150 hover:opacity-90"
          >
            Let&apos;s talk
          </a>
        )}
      </nav>

      {/* Mobile floating pill trigger */}
      <div className="pointer-events-auto flex sm:hidden items-center gap-2 rounded-full border border-white/15 bg-[#162734]/80 px-4 py-2 backdrop-blur-xl">
        <a
          href="#home"
          className="whitespace-nowrap text-sm font-serif text-white"
        >
          {RESUME_DATA.name}
        </a>
        {pastHero && (
          <a
            href={`mailto:${RESUME_DATA.email}`}
            className="whitespace-nowrap rounded-full bg-white px-3 py-1 text-xs font-semibold text-[#081822]"
          >
            Let&apos;s talk
          </a>
        )}
        <button
          ref={toggleRef}
          type="button"
          id="mobile-menu-toggle"
          aria-expanded={mobileOpen}
          aria-controls="mobile-pill-menu"
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          onClick={() => setMobileOpen((prev) => !prev)}
          className="inline-flex h-11 w-11 min-h-[44px] min-w-[44px] shrink-0 items-center justify-center rounded-full border border-white/15 text-white hover:bg-white/10"
        >
          {mobileOpen ? (
            <X className="h-4 w-4" aria-hidden="true" />
          ) : (
            <Menu className="h-4 w-4" aria-hidden="true" />
          )}
        </button>
      </div>

      {/* Mobile dropdown panel */}
      {mobileOpen && (
        <nav
          id="mobile-pill-menu"
          aria-label="Mobile navigation"
          className="pointer-events-auto mt-3 flex w-full max-w-xs flex-col rounded-[24px] border border-white/15 bg-[#162734]/95 p-3 backdrop-blur-xl sm:hidden"
        >
          {MENU_LINKS.map((item) => (
            <a
              key={item.id}
              href={item.href}
              onClick={() => setMobileOpen(false)}
              className={`rounded-[10px] px-4 py-2.5 text-sm font-medium transition-colors ${
                activeId === item.id
                  ? 'bg-white/10 text-white'
                  : 'text-white/75 hover:bg-white/5 hover:text-white'
              }`}
            >
              {item.label}
            </a>
          ))}
          <a
            href={`mailto:${RESUME_DATA.email}`}
            onClick={() => setMobileOpen(false)}
            className="mt-2 rounded-[10px] bg-white px-4 py-2.5 text-center text-sm font-semibold text-[#081822]"
          >
            Let&apos;s talk
          </a>
        </nav>
      )}
    </header>
  );
}
