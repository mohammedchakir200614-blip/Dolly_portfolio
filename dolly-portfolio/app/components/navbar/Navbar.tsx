'use client';

import React, { useState, useEffect, useCallback } from 'react';
import { motion, useScroll, useMotionValueEvent, AnimatePresence } from 'framer-motion';

const navItems = [
  { name: 'Home',       href: '#home' },
  { name: 'About',      href: '#about' },
  { name: 'Experience', href: '#experience' },
  { name: 'Services',   href: '#services' },
  { name: 'Portfolio',  href: '#portfolio' },
  { name: 'Contact',    href: '#contact' },
];

export default function Navbar() {
  const [isScrolled, setIsScrolled]           = useState(false);
  const [activeSection, setActiveSection]     = useState('home');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, 'change', (latest) => {
    const scrolled = latest > 40;
    setIsScrolled((prev) => (prev !== scrolled ? scrolled : prev));
  });

  /* Active section tracking */
  useEffect(() => {
    const sections = document.querySelectorAll('section[id]');
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.id;
            setActiveSection((prev) => (prev !== id ? id : prev));
          }
        });
      },
      { threshold: 0.25, rootMargin: '-80px 0px 0px 0px' }
    );
    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  /* Close mobile menu on resize */
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024) setIsMobileMenuOpen(false);
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  /* Lock body scroll when mobile menu is open */
  useEffect(() => {
    document.body.style.overflow = isMobileMenuOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [isMobileMenuOpen]);

  const scrollToSection = useCallback((e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const targetId = href.replace('#', '');
    const element  = document.getElementById(targetId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setActiveSection(targetId);
      setIsMobileMenuOpen(false);
    }
  }, []);

  return (
    <>
      <motion.nav
        id="navbar"
        initial={{ y: -100, opacity: 0, x: '-50%' }}
        animate={{ y: 0, opacity: 1, x: '-50%' }}
        transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
        style={{
          background: isScrolled
            ? 'rgba(8, 8, 8, 0.94)'
            : 'rgba(255, 255, 255, 0.038)',
          borderColor: isScrolled
            ? 'rgba(212, 175, 55, 0.28)'
            : 'rgba(255, 255, 255, 0.09)',
          boxShadow: isScrolled
            ? '0 16px 50px rgba(0,0,0,0.75), 0 1px 0 rgba(212,175,55,0.08) inset'
            : 'none',
          backdropFilter: 'blur(24px) saturate(1.4)',
          WebkitBackdropFilter: 'blur(24px) saturate(1.4)',
          transition: 'background 0.4s ease, border-color 0.4s ease, box-shadow 0.4s ease',
        }}
        className="fixed top-4 left-1/2 z-50 w-[calc(100%-2.5rem)] max-w-[1320px] rounded-full border px-6 sm:px-10 lg:px-14"
        role="navigation"
        aria-label="Main navigation"
      >
        {/* Main inner container with generous horizontal padding stepping elements back from outer rounded border */}
        <div className="flex h-[70px] items-center justify-between px-2 sm:px-4 lg:px-6">

          {/* DOLLY Logo — Stepped back from left outer border edge */}
          <a
            href="#home"
            id="nav-logo"
            onClick={(e) => scrollToSection(e, '#home')}
            className="relative z-10 flex items-center group"
            aria-label="DOLLY — back to top"
          >
            <span
              style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '1.4rem', letterSpacing: '0.12em' }}
              className="text-white"
            >
              DOLLY
            </span>
            <span
              style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '1.55rem', color: 'var(--gold)' }}
              className="group-hover:scale-125 transition-transform duration-300 inline-block"
            >
              .
            </span>
          </a>

          {/* Desktop Nav Links */}
          <div className="hidden lg:flex items-center gap-3 xl:gap-6 mx-auto">
            {navItems.map((item) => {
              const isActive = activeSection === item.href.replace('#', '');
              return (
                <a
                  key={item.name}
                  id={`nav-${item.name.toLowerCase()}`}
                  href={item.href}
                  onClick={(e) => scrollToSection(e, item.href)}
                  style={{ fontFamily: 'var(--font-display)', fontSize: '0.92rem' }}
                  className={`relative px-4 py-2.5 font-medium transition-colors duration-300 rounded-full ${
                    isActive
                      ? 'text-white font-semibold'
                      : 'text-white/60 hover:text-white'
                  }`}
                >
                  {isActive && (
                    <motion.div
                      layoutId="navbar-active-pill"
                      className="absolute inset-0 rounded-full -z-10"
                      style={{
                        background: 'rgba(212,175,55,0.14)',
                        border: '1px solid rgba(212,175,55,0.32)',
                      }}
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  )}
                  {item.name}
                </a>
              );
            })}
          </div>

          {/* Let's Talk CTA — Stepped back from right outer border edge */}
          <div className="hidden lg:block">
            <a
              href="#contact"
              id="nav-cta"
              onClick={(e) => scrollToSection(e, '#contact')}
              className="btn-shine inline-flex items-center gap-2.5 rounded-full px-6 py-2.5 text-black font-semibold transition-all hover:scale-105"
              style={{
                background: 'var(--gold)',
                fontFamily: 'var(--font-display)',
                fontSize: '0.9rem',
                letterSpacing: '0.02em',
                boxShadow: '0 4px 22px rgba(212,175,55,0.32)',
              }}
            >
              <span>Let's Talk</span>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </a>
          </div>

          {/* Hamburger */}
          <button
            id="nav-mobile-toggle"
            className="lg:hidden relative z-50 flex h-10 w-10 flex-col items-center justify-center gap-[5px] focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label={isMobileMenuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={isMobileMenuOpen}
          >
            <motion.span
              animate={isMobileMenuOpen ? { rotate: 45, y: 7 } : { rotate: 0, y: 0 }}
              transition={{ duration: 0.25 }}
              className="block h-[1.5px] w-6 bg-white rounded-full"
            />
            <motion.span
              animate={isMobileMenuOpen ? { opacity: 0, scaleX: 0 } : { opacity: 1, scaleX: 1 }}
              transition={{ duration: 0.2 }}
              className="block h-[1.5px] w-6 bg-white rounded-full"
            />
            <motion.span
              animate={isMobileMenuOpen ? { rotate: -45, y: -7 } : { rotate: 0, y: 0 }}
              transition={{ duration: 0.25 }}
              className="block h-[1.5px] w-6 bg-white rounded-full"
            />
          </button>

        </div>
      </motion.nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
            className="fixed left-4 right-4 top-[84px] z-40 lg:hidden overflow-hidden rounded-3xl border shadow-2xl"
            style={{
              background: 'rgba(8,8,8,0.97)',
              borderColor: 'rgba(212,175,55,0.28)',
              backdropFilter: 'blur(30px)',
            }}
            role="dialog"
            aria-label="Mobile navigation"
          >
            <div className="flex flex-col p-6 space-y-1.5">
              {navItems.map((item, index) => {
                const isActive = activeSection === item.href.replace('#', '');
                return (
                  <motion.div
                    key={item.name}
                    initial={{ opacity: 0, x: -16 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -16 }}
                    transition={{ delay: index * 0.04, duration: 0.28 }}
                  >
                    <a
                      href={item.href}
                      id={`mobile-nav-${item.name.toLowerCase()}`}
                      onClick={(e) => scrollToSection(e, item.href)}
                      className={`block py-3.5 px-5 rounded-2xl text-[1rem] font-medium transition-all ${
                        isActive
                          ? 'font-semibold'
                          : 'text-white/65 hover:bg-white/5 hover:text-white'
                      }`}
                      style={{
                        background: isActive ? 'rgba(212,175,55,0.12)' : undefined,
                        color: isActive ? 'var(--gold)' : undefined,
                        border: isActive ? '1px solid rgba(212,175,55,0.28)' : '1px solid transparent',
                        fontFamily: 'var(--font-display)',
                      }}
                    >
                      {item.name}
                    </a>
                  </motion.div>
                );
              })}

              <div className="pt-5 mt-3 border-t border-white/8">
                <a
                  href="#contact"
                  id="mobile-nav-cta"
                  onClick={(e) => scrollToSection(e, '#contact')}
                  className="flex w-full items-center justify-center gap-2.5 rounded-full py-3.5 text-[0.95rem] font-semibold text-black transition-all"
                  style={{ background: 'var(--gold)', fontFamily: 'var(--font-display)' }}
                >
                  Let's Talk
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
                    <path d="M5 12h14M12 5l7 7-7 7" />
                  </svg>
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
