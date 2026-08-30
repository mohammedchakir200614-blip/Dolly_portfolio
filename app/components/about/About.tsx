'use client';

import React, { useRef, useEffect, useState, memo } from 'react';
import Image from 'next/image';
import { motion, useInView } from 'framer-motion';
import { aboutData } from '@/app/data/data';

/* ── Throttled animated counter hook (~30 FPS) ── */
function useCountUp(target: string, isActive: boolean) {
  const [display, setDisplay] = useState('0');
  useEffect(() => {
    if (!isActive) return;
    const num = parseFloat(target.replace(/[^0-9.]/g, ''));
    const suffix = target.replace(/[0-9.]/g, '');
    if (isNaN(num)) { setDisplay(target); return; }
    let start = 0;
    const duration = 1800;
    const step = 33; // Throttled step (30 FPS)
    const increment = num / (duration / step);
    const timer = setInterval(() => {
      start = Math.min(start + increment, num);
      setDisplay(`${Math.floor(start)}${suffix}`);
      if (start >= num) clearInterval(timer);
    }, step);
    return () => clearInterval(timer);
  }, [target, isActive]);
  return display;
}

/* ── Stat card ── */
const StatCard = memo(function StatCard({ stat, delay }: { stat: { value: string; label: string }; delay: number }) {
  const ref       = useRef<HTMLDivElement>(null);
  const inView    = useInView(ref, { once: true, margin: '-80px' });
  const displayed = useCountUp(stat.value, inView);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay, duration: 0.6 }}
      className="flex flex-col items-center lg:items-start text-center lg:text-left"
    >
      <p
        style={{
          fontFamily: 'var(--font-display)',
          fontSize: 'clamp(2.2rem, 3.6vw, 3.2rem)',
          fontWeight: 700,
          color: 'var(--gold)',
          lineHeight: 1.1,
          letterSpacing: '-0.02em',
        }}
      >
        {displayed}
      </p>
      <p
        style={{
          fontFamily: 'var(--font-body)',
          fontSize: '0.82rem',
          color: 'var(--text-secondary)',
          marginTop: '0.6rem',
          letterSpacing: '0.03em',
          lineHeight: 1.5,
        }}
      >
        {stat.label}
      </p>
    </motion.div>
  );
});

/* ── Segments for typing animation ── */
const paragraphSegments = [
  { text: "I’m ", highlight: false },
  { text: "Dolly.", highlight: true },
  { text: " To me, ", highlight: false },
  { text: "visual art", highlight: true },
  { text: " is the bridge between what is felt and what can actually be seen. I take abstract ideas, silent emotions, and quiet thoughts, transforming them into ", highlight: false },
  { text: "visual stories that resonate deeply.", highlight: true },
  { text: " My focus is simple to create moments that don't just ask to be looked at, but demand to be felt shaping human emotion through ", highlight: false },
  { text: "narrative, pacing, and presence.", highlight: true },
];

/* Total length of text across all segments */
const TOTAL_CHARS = paragraphSegments.reduce((sum, seg) => sum + seg.text.length, 0);

const TypingParagraph = memo(function TypingParagraph() {
  const ref = useRef<HTMLParagraphElement>(null);
  const inView = useInView(ref, { once: true, margin: '-60px' });
  const [charCount, setCharCount] = useState(0);

  useEffect(() => {
    if (!inView) return;
    let current = 0;
    const stepMs = 36; // ~30 FPS frame rate
    const charsPerStep = 2; // Batched 2 characters per frame to maintain identical visual typing speed while cutting re-renders by 50%
    const timer = setInterval(() => {
      current += charsPerStep;
      setCharCount(Math.min(current, TOTAL_CHARS));
      if (current >= TOTAL_CHARS) {
        clearInterval(timer);
      }
    }, stepMs);

    return () => clearInterval(timer);
  }, [inView]);

  let charsRevealed = 0;

  return (
    <p
      ref={ref}
      style={{
        fontFamily: 'var(--font-display)',
        fontSize: 'clamp(1.2rem, 2.1vw, 1.65rem)',
        color: 'rgba(255, 255, 255, 0.85)',
        lineHeight: 1.55,
        fontWeight: 400,
        letterSpacing: '-0.015em',
        minHeight: '12rem',
      }}
      className="mb-12"
    >
      {paragraphSegments.map((segment, segIdx) => {
        const segLen = segment.text.length;
        const availableForSeg = Math.max(0, Math.min(segLen, charCount - charsRevealed));
        charsRevealed += segLen;

        if (availableForSeg === 0) return null;

        const visibleText = segment.text.slice(0, availableForSeg);

        return (
          <span
            key={segIdx}
            style={
              segment.highlight
                ? { color: 'var(--gold)', fontWeight: 600 }
                : undefined
            }
          >
            {visibleText}
          </span>
        );
      })}

      {/* Blinking cyan cursor while typing */}
      {charCount < TOTAL_CHARS && (
        <span
          className="inline-block animate-pulse font-bold ml-0.5"
          style={{ color: 'var(--gold)', opacity: 0.9 }}
          aria-hidden="true"
        >
          |
        </span>
      )}
    </p>
  );
});

export default function About() {
  return (
    <section
      id="about"
      className="relative overflow-hidden"
      style={{ background: 'var(--bg-base)', minHeight: '100svh', display: 'flex', alignItems: 'center' }}
    >
      {/* Background atmosphere */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        <div
          className="absolute blur-[50px] md:blur-[120px] rounded-full"
          style={{
            width: '50%', height: '60%',
            left: '-10%', top: '20%',
            background: 'radial-gradient(circle, rgba(0, 229, 201, 0.08) 0%, transparent 65%)',
          }}
        />
        <div
          className="absolute blur-[40px] md:blur-[100px] rounded-full"
          style={{
            width: '40%', height: '50%',
            right: '0', top: '30%',
            background: 'radial-gradient(circle, rgba(0, 229, 201, 0.05) 0%, transparent 65%)',
          }}
        />
      </div>

      <div className="section-container relative z-10 py-20 lg:py-28 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 xl:gap-24 items-center">

          {/* ─── LEFT: Portrait (/dolly-png.png) ─── */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="relative flex justify-center items-center"
          >
            <div
              className="relative w-full overflow-hidden group"
              style={{
                aspectRatio: '4/5',
                maxHeight: '72vh',
              }}
            >
              <Image
                src="/dolly-png.png"
                alt="DOOLLY — Filmmaker & Visual Storyteller"
                fill
                loading="lazy"
                className="object-contain object-center scale-105 group-hover:scale-110 transition-transform duration-700"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
          </motion.div>

          {/* ─── RIGHT: Animated Typing Paragraph Bio ─── */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col"
          >
            {/* Section Label */}
            <div className="section-label flex items-center gap-2.5 mb-6">
              <span className="w-5 h-px block" style={{ background: 'var(--gold)', opacity: 0.6 }} aria-hidden="true" />
              {aboutData.title}
            </div>

            {/* Typing Paragraph Component */}
            <TypingParagraph />

            {/* Stats row */}
            <div
              className="pt-8 grid grid-cols-3 gap-6"
              style={{ borderTop: '1px solid rgba(0, 229, 201, 0.18)' }}
            >
              {aboutData.stats.map((stat, idx) => (
                <StatCard key={idx} stat={stat} delay={idx * 0.1} />
              ))}
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
