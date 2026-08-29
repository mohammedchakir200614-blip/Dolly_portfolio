'use client';

import React, { useRef, useState, useEffect, memo, useCallback, useMemo } from 'react';
import Image from 'next/image';
import { motion, useMotionValue, useSpring, useTransform, AnimatePresence, Variants } from 'framer-motion';
import { FaInstagram, FaBehance, FaYoutube, FaTiktok } from 'react-icons/fa';
import { heroData, socials } from '@/app/data/data';

const socialIconMap: Record<string, React.ElementType> = {
  instagram: FaInstagram,
  behance:   FaBehance,
  youtube:   FaYoutube,
  tiktok:    FaTiktok,
};

/* ── Split Text Animation for "Hello, I'm Dolly" ── */
const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.045,
      delayChildren: 0.15,
    },
  },
};

const charVariants: Variants = {
  hidden: { opacity: 0, y: 30, rotateX: -45, scale: 0.85 },
  visible: {
    opacity: 1,
    y: 0,
    rotateX: 0,
    scale: 1,
    transition: {
      duration: 0.65,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

const line1Chars = Array.from("Hello,");
const line2CharsPrefix = Array.from("I'm ");
const line2CharsDolly = Array.from("Dolly");

const AnimatedHelloDolly = memo(function AnimatedHelloDolly() {
  const [key, setKey] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setKey((prev) => prev + 1);
    }, 7000);

    return () => clearInterval(timer);
  }, []);

  return (
    <div style={{ perspective: '1000px' }} className="mb-6">
      <AnimatePresence mode="wait">
        <motion.h1
          key={key}
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          exit="hidden"
          style={{
            fontFamily: 'var(--font-display)',
            fontSize: 'clamp(3.5rem, 6.2vw, 6.8rem)',
            fontWeight: 700,
            lineHeight: 0.98,
            letterSpacing: '-0.035em',
            color: '#fff',
          }}
        >
          {/* Line 1: Hello, */}
          <span className="inline-block whitespace-nowrap">
            {line1Chars.map((char, index) => (
              <motion.span
                key={`line1-${index}`}
                variants={charVariants}
                className="inline-block"
                style={{ transformStyle: 'preserve-3d', willChange: 'transform, opacity' }}
              >
                {char}
              </motion.span>
            ))}
          </span>

          <br className="hidden lg:block" />

          {/* Line 2: I'm Dolly */}
          <span className="inline-block whitespace-nowrap">
            {line2CharsPrefix.map((char, index) => (
              <motion.span
                key={`prefix-${index}`}
                variants={charVariants}
                className="inline-block"
                style={{ transformStyle: 'preserve-3d', willChange: 'transform, opacity' }}
              >
                {char === ' ' ? '\u00A0' : char}
              </motion.span>
            ))}
            {line2CharsDolly.map((char, index) => (
              <motion.span
                key={`dolly-${index}`}
                variants={charVariants}
                className="inline-block"
                style={{
                  color: 'var(--gold)',
                  textShadow: '0 0 30px rgba(0, 229, 201, 0.4)',
                  transformStyle: 'preserve-3d',
                  willChange: 'transform, opacity',
                }}
              >
                {char}
              </motion.span>
            ))}
          </span>
        </motion.h1>
      </AnimatePresence>
    </div>
  );
});

export default function Hero() {
  const containerRef = useRef<HTMLElement>(null);

  /* ── Mouse Parallax (Disabled on touch devices for mobile 60 FPS) ── */
  const mouseX      = useMotionValue(0);
  const mouseY      = useMotionValue(0);
  const spring      = { damping: 28, stiffness: 120, mass: 0.5 };
  const smoothX     = useSpring(mouseX, spring);
  const smoothY     = useSpring(mouseY, spring);
  const portraitX   = useTransform(smoothX, [-0.5, 0.5], [-10, 10]);
  const portraitY   = useTransform(smoothY, [-0.5, 0.5], [-10, 10]);
  const glowX       = useTransform(smoothX, [-0.5, 0.5], [-24, 24]);
  const glowY       = useTransform(smoothY, [-0.5, 0.5], [-24, 24]);

  const handleMouseMove = useCallback((e: React.MouseEvent) => {
    if (typeof window === 'undefined') return;
    if ('ontouchstart' in window || navigator.maxTouchPoints > 0) return;
    mouseX.set(e.clientX / window.innerWidth - 0.5);
    mouseY.set(e.clientY / window.innerHeight - 0.5);
  }, [mouseX, mouseY]);

  const handleMouseLeave = useCallback(() => {
    mouseX.set(0);
    mouseY.set(0);
  }, [mouseX, mouseY]);

  const scrollTo = useCallback((id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  }, []);

  const displaySocials = useMemo(
    () => socials.filter((s) => ['instagram', 'youtube', 'tiktok', 'behance'].includes(s.icon)),
    []
  );

  return (
    <section
      id="home"
      ref={containerRef}
      className="relative w-full overflow-hidden bg-[#080808]"
      style={{ minHeight: '100svh', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      {/* ── Cinematic Background Atmosphere & Grid ── */}
      <div className="absolute inset-0 pointer-events-none z-0" aria-hidden="true">
        {/* Banner Perspective Grid overlay */}
        <div className="cyan-perspective-grid" />

        {/* Center glowing light source */}
        <motion.div
          className="absolute rounded-full blur-[140px] -translate-x-1/2 -translate-y-1/2"
          style={{
            width: 580, height: 580,
            left: '50%', top: '48%',
            background: 'radial-gradient(circle, rgba(0, 229, 201, 0.22) 0%, transparent 65%)',
            x: glowX, y: glowY,
          }}
        />
        {/* Vignette */}
        <div
          className="absolute inset-0"
          style={{
            background: 'radial-gradient(ellipse 85% 85% at 50% 50%, transparent 35%, rgba(5,8,7,0.92) 100%)',
          }}
        />
        {/* Edge Gradients */}
        <div className="absolute top-0 left-0 right-0 h-36 bg-gradient-to-b from-[#050807] to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 h-36 bg-gradient-to-t from-[#050807] to-transparent" />
      </div>

      {/* ── Main 3-Column Layout ── */}
      <div
        className="relative z-10 section-container w-full"
        style={{
          paddingTop: '110px',
          paddingBottom: '70px',
        }}
      >
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.1fr_1fr] gap-8 xl:gap-12 items-center text-center lg:text-left">

          {/* ─── LEFT COLUMN: Split Text Greeting ─── */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1], delay: 0.15 }}
            className="flex flex-col items-center lg:items-start order-2 lg:order-1"
          >
            {/* Small label */}
            <div
              className="mb-4 flex items-center gap-2.5"
              style={{ fontFamily: 'var(--font-display)', fontSize: '0.7rem', letterSpacing: '0.18em', color: 'var(--gold)', fontWeight: 600, textTransform: 'uppercase' }}
            >
              <span className="w-6 h-px block" style={{ background: 'var(--gold)', opacity: 0.6 }} aria-hidden="true" />
              Filmmaker &amp; Visual Storyteller
            </div>

            {/* Split Text Animated Greeting for "Hello, I'm Dolly" */}
            <AnimatedHelloDolly />

            {/* Social links */}
            <div className="flex items-center gap-3">
              <span
                style={{ fontFamily: 'var(--font-display)', fontSize: '0.65rem', letterSpacing: '0.14em', color: 'var(--text-muted)', textTransform: 'uppercase' }}
              >
                Follow
              </span>
              {displaySocials.map((item) => {
                const Icon = socialIconMap[item.icon];
                if (!Icon) return null;
                return (
                  <motion.a
                    key={item.name}
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={item.name}
                    className="social-icon"
                    whileHover={{ scale: 1.15 }}
                    whileTap={{ scale: 0.92 }}
                  >
                    <Icon className="w-[15px] h-[15px]" aria-hidden="true" />
                  </motion.a>
                );
              })}
            </div>
          </motion.div>

          {/* ─── CENTER COLUMN: Centered Filmmaker Picture ─── */}
          <div className="flex flex-col justify-center items-center relative order-1 lg:order-2 my-4 lg:my-0">
            <motion.div
              initial={{ opacity: 0, scale: 0.92, y: 30 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1], delay: 0.25 }}
              className="relative flex flex-col items-center"
              style={{ x: portraitX, y: portraitY }}
            >
              {/* Radial glow behind portrait */}
              <div
                className="absolute rounded-full blur-[80px] pointer-events-none"
                style={{
                  width: '110%',
                  height: '110%',
                  top: '-5%',
                  left: '-5%',
                  background: 'radial-gradient(circle at 50% 60%, rgba(0, 229, 201, 0.28) 0%, transparent 60%)',
                }}
                aria-hidden="true"
              />

              {/* Portrait cutout container */}
              <div
                className="relative float-portrait"
                style={{
                  width: 'clamp(280px, 32vw, 460px)',
                  height: 'clamp(360px, 44vw, 600px)',
                }}
              >
                <Image
                  src={heroData.portraitImage}
                  alt="DOOLLY — Filmmaker & Visual Storyteller"
                  fill
                  priority
                  sizes="(max-width: 768px) 280px, (max-width: 1280px) 32vw, 460px"
                  className="object-contain object-bottom"
                  style={{ filter: 'drop-shadow(0 25px 50px rgba(212,175,55,0.2))' }}
                />
              </div>

            </motion.div>
          </div>

          {/* ─── RIGHT COLUMN: "VISUAL TERROR IN EVERY FRAME" ─── */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1], delay: 0.35 }}
            className="flex flex-col items-center lg:items-end text-center lg:text-right order-3"
          >
            {/* Top label in solid white */}
            <p
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: 'clamp(1.6rem, 2.6vw, 2.8rem)',
                fontWeight: 600,
                color: '#FFFFFF',
                letterSpacing: '-0.02em',
                lineHeight: 1.1,
                textTransform: 'uppercase',
              }}
              className="mb-1"
            >
              VISUAL
            </p>

            {/* Middle degradation gradient text */}
            <h2
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: 'clamp(3.5rem, 6.2vw, 6.6rem)',
                fontWeight: 800,
                lineHeight: 0.92,
                letterSpacing: '-0.035em',
                background: 'linear-gradient(180deg, #33FFDC 0%, rgba(0, 229, 201, 0.22) 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                textTransform: 'uppercase',
              }}
            >
              TERROR
            </h2>

            {/* Bottom line: IN in solid white, EVERY FRAME in degradation gradient fill */}
            <p
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: 'clamp(2.2rem, 3.8vw, 4.2rem)',
                fontWeight: 700,
                lineHeight: 1.05,
                letterSpacing: '-0.025em',
                textTransform: 'uppercase',
              }}
              className="mt-1"
            >
              <span style={{ color: '#FFFFFF' }}>IN </span>
              <span
                style={{
                  background: 'linear-gradient(180deg, #33FFDC 0%, rgba(0, 229, 201, 0.22) 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                }}
              >
                EVERY FRAME
              </span>
            </p>
          </motion.div>

        </div>
      </div>

      {/* ── Scroll Indicator ── */}
      <motion.button
        className="absolute bottom-6 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2 cursor-pointer"
        onClick={() => scrollTo('about')}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 0.8 }}
        aria-label="Scroll down to About"
        style={{ background: 'none', border: 'none' }}
      >
        <div className="scroll-indicator-track">
          <motion.div
            className="w-[3px] h-[6px] rounded-full mx-auto"
            style={{ background: 'var(--gold)' }}
            animate={{ y: [0, 14, 0], opacity: [0.9, 0.3, 0.9] }}
            transition={{ repeat: Infinity, duration: 1.8, ease: 'easeInOut' }}
            aria-hidden="true"
          />
        </div>
        <span
          style={{ fontFamily: 'var(--font-display)', fontSize: '0.58rem', letterSpacing: '0.2em', color: 'var(--text-muted)', textTransform: 'uppercase' }}
        >
          Scroll
        </span>
      </motion.button>
    </section>
  );
}
