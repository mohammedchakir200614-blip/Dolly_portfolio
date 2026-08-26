'use client';

import React, { useState, useEffect, useCallback } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { Play, X, ArrowUpRight } from 'lucide-react';
import { projects, ProjectItem } from '@/app/data/data';

function getEmbedUrl(url: string): string {
  if (!url) return '';
  if (url.includes('tiktok.com')) {
    const match = url.match(/video\/(\d+)/);
    if (match && match[1]) {
      return `https://www.tiktok.com/embed/v2/${match[1]}`;
    }
  }
  if (url.includes('youtube.com/shorts/') || url.includes('youtu.be/')) {
    const match = url.match(/shorts\/([a-zA-Z0-9_-]+)/) || url.match(/youtu\.be\/([a-zA-Z0-9_-]+)/);
    if (match && match[1]) {
      return `https://www.youtube.com/embed/${match[1]}?autoplay=1`;
    }
  }
  return url;
}

export default function Portfolio() {
  const [selected, setSelected] = useState<ProjectItem | null>(null);

  /* ── ESC to close + body scroll lock ── */
  const close = useCallback(() => setSelected(null), []);

  useEffect(() => {
    if (!selected) { document.body.style.overflow = ''; return; }
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') close(); };
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [selected, close]);

  return (
    <section
      id="portfolio"
      className="relative overflow-hidden"
      style={{ background: 'var(--bg-base)', minHeight: '100svh', display: 'flex', alignItems: 'center' }}
    >
      {/* Background atmosphere */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        <div
          className="absolute blur-[130px] rounded-full"
          style={{
            width: '50%', height: '55%',
            right: '-5%', bottom: '10%',
            background: 'radial-gradient(circle, rgba(212,175,55,0.055) 0%, transparent 65%)',
          }}
        />
      </div>

      <div className="section-container relative z-10 py-24 lg:py-32 w-full">

        {/* ── Header ── */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mb-12 lg:mb-16"
        >
          <div className="section-label flex items-center gap-3 mb-5">
            <span className="w-6 h-px block" style={{ background: 'var(--gold)', opacity: 0.6 }} aria-hidden="true" />
            Featured Portfolio
          </div>
          <h2
            className="section-heading"
            style={{ fontSize: 'clamp(2.2rem, 3.8vw, 4rem)' }}
          >
            All{' '}
            <span style={{ color: 'var(--gold)' }}>Projects</span>
          </h2>
        </motion.div>

        {/* ── 3-column grid with generous top spacing ── */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 mt-12 lg:mt-16">
          {projects.map((project, idx) => (
            <motion.article
              key={project.id}
              id={`project-${project.id}`}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="portfolio-card group glass-card rounded-2xl overflow-hidden flex flex-col"
              style={{
                border: '1px solid rgba(255, 255, 255, 0.12)',
                background: 'rgba(255, 255, 255, 0.03)',
                backdropFilter: 'blur(20px)',
                WebkitBackdropFilter: 'blur(20px)',
                boxShadow: '0 12px 36px rgba(0, 0, 0, 0.4), inset 0 1px 0 rgba(255, 255, 255, 0.12)',
              }}
              onMouseEnter={(e) => {
                const el = e.currentTarget as HTMLElement;
                el.style.borderColor = 'rgba(0, 229, 201, 0.45)';
                el.style.background  = 'rgba(0, 229, 201, 0.04)';
                el.style.boxShadow   = '0 20px 50px rgba(0, 229, 201, 0.18), inset 0 1px 0 rgba(0, 229, 201, 0.3)';
              }}
              onMouseLeave={(e) => {
                const el = e.currentTarget as HTMLElement;
                el.style.borderColor = 'rgba(255, 255, 255, 0.12)';
                el.style.background  = 'rgba(255, 255, 255, 0.03)';
                el.style.boxShadow   = '0 12px 36px rgba(0, 0, 0, 0.4), inset 0 1px 0 rgba(255, 255, 255, 0.12)';
              }}
            >
              {/* Thumbnail — dominant element */}
              <div
                className="relative overflow-hidden cursor-pointer"
                style={{ aspectRatio: '16/10', flexShrink: 0 }}
                onClick={() => setSelected(project)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') setSelected(project); }}
                aria-label={`Watch ${project.title} — ${project.subtitle}`}
              >
                <Image
                  src={project.image}
                  alt={`${project.title} — ${project.subtitle}`}
                  fill
                  className="portfolio-card-img object-cover"
                  sizes="(max-width: 640px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  loading="lazy"
                />

                {/* Gradient overlay */}
                <div
                  className="absolute inset-0 transition-opacity duration-500 group-hover:opacity-70"
                  style={{ background: 'linear-gradient(to top, rgba(8,8,8,0.85) 0%, rgba(8,8,8,0.25) 50%, transparent 100%)', opacity: 0.85 }}
                  aria-hidden="true"
                />

                {/* Play button */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <motion.div
                    className="w-14 h-14 rounded-full flex items-center justify-center"
                    style={{
                      background: 'var(--gold)',
                      color: '#000',
                      boxShadow: '0 0 30px rgba(212,175,55,0.4)',
                    }}
                    whileHover={{ scale: 1.12 }}
                    whileTap={{ scale: 0.95 }}
                    transition={{ duration: 0.25 }}
                  >
                    <Play className="w-5 h-5 fill-current translate-x-0.5" aria-hidden="true" />
                  </motion.div>
                </div>

                {/* Category badge */}
                <span
                  className="absolute top-4 left-4 rounded-full"
                  style={{
                    padding: '0.35rem 0.85rem',
                    background: 'rgba(8,8,8,0.75)',
                    border: '1px solid rgba(255,255,255,0.14)',
                    backdropFilter: 'blur(10px)',
                    fontFamily: 'var(--font-display)',
                    fontSize: '0.68rem',
                    fontWeight: 600,
                    color: 'rgba(255,255,255,0.88)',
                    letterSpacing: '0.08em',
                    textTransform: 'uppercase',
                  }}
                >
                  {project.tag}
                </span>
              </div>

              {/* Card body — compact */}
              <div
                className="flex flex-col flex-1"
                style={{ padding: '1.3rem 1.5rem 1.5rem' }}
              >
                <h3
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: '1.05rem',
                    fontWeight: 600,
                    color: 'var(--text-primary)',
                    lineHeight: 1.25,
                    letterSpacing: '-0.01em',
                  }}
                >
                  {project.title}
                </h3>
                <p
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: '0.75rem',
                    fontWeight: 500,
                    color: 'var(--gold)',
                    marginTop: '0.2rem',
                    letterSpacing: '0.02em',
                  }}
                >
                  {project.subtitle}
                </p>
                <p
                  style={{
                    fontFamily: 'var(--font-body)',
                    fontSize: '0.82rem',
                    color: 'var(--text-secondary)',
                    marginTop: '0.55rem',
                    lineHeight: 1.55,
                  }}
                >
                  {project.description}
                </p>

                <button
                  id={`project-watch-${project.id}`}
                  onClick={() => setSelected(project)}
                  className="btn-shine mt-4 inline-flex items-center gap-2 rounded-full w-full justify-center transition-all duration-300 group-cta"
                  style={{
                    padding: '0.65rem 1rem',
                    background: 'rgba(255,255,255,0.05)',
                    border: '1px solid rgba(255,255,255,0.1)',
                    fontFamily: 'var(--font-display)',
                    fontSize: '0.78rem',
                    fontWeight: 600,
                    color: 'rgba(255,255,255,0.75)',
                  }}
                  onMouseEnter={(e) => {
                    const el = e.currentTarget as HTMLElement;
                    el.style.background = 'var(--gold)';
                    el.style.color = '#000';
                    el.style.borderColor = 'var(--gold)';
                  }}
                  onMouseLeave={(e) => {
                    const el = e.currentTarget as HTMLElement;
                    el.style.background = 'rgba(255,255,255,0.05)';
                    el.style.color = 'rgba(255,255,255,0.75)';
                    el.style.borderColor = 'rgba(255,255,255,0.1)';
                  }}
                >
                  <span>Watch</span>
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      {/* ── Cinematic Video Modal ── */}
      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
            className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-8"
            style={{ background: 'rgba(0,0,0,0.93)', backdropFilter: 'blur(24px)' }}
            onClick={close}
            role="dialog"
            aria-modal="true"
            aria-label={`Playing: ${selected.title}`}
          >
            <motion.div
              initial={{ scale: 0.92, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.92, opacity: 0, y: 20 }}
              transition={{ type: 'spring', stiffness: 280, damping: 28 }}
              className="relative w-full max-w-5xl"
              style={{
                background: 'rgba(10,10,10,0.95)',
                border: '1px solid rgba(212,175,55,0.25)',
                borderRadius: '20px',
                padding: '1.5rem',
                boxShadow: '0 40px 80px rgba(0,0,0,0.8)',
              }}
              onClick={(e) => e.stopPropagation()}
            >
              {/* Modal header */}
              <div className="flex items-start justify-between mb-4">
                <div>
                  <span
                    style={{
                      fontFamily: 'var(--font-display)',
                      fontSize: '0.68rem',
                      fontWeight: 600,
                      color: 'var(--gold)',
                      letterSpacing: '0.12em',
                      textTransform: 'uppercase',
                    }}
                  >
                    {selected.tag}
                  </span>
                  <h3
                    style={{
                      fontFamily: 'var(--font-display)',
                      fontSize: '1.25rem',
                      fontWeight: 600,
                      color: 'var(--text-primary)',
                      marginTop: '0.25rem',
                      letterSpacing: '-0.01em',
                    }}
                  >
                    {selected.title} — {selected.subtitle}
                  </h3>
                </div>

                <button
                  id="modal-close"
                  onClick={close}
                  className="flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center transition-all ml-4"
                  style={{
                    background: 'rgba(255,255,255,0.08)',
                    border: '1px solid rgba(255,255,255,0.12)',
                    color: 'rgba(255,255,255,0.8)',
                  }}
                  onMouseEnter={(e) => {
                    (e.currentTarget as HTMLElement).style.background = 'rgba(212,175,55,0.18)';
                    (e.currentTarget as HTMLElement).style.color = 'var(--gold)';
                  }}
                  onMouseLeave={(e) => {
                    (e.currentTarget as HTMLElement).style.background = 'rgba(255,255,255,0.08)';
                    (e.currentTarget as HTMLElement).style.color = 'rgba(255,255,255,0.8)';
                  }}
                  aria-label="Close video"
                >
                  <X className="w-4.5 h-4.5" aria-hidden="true" />
                </button>
              </div>

              {/* Video iframe */}
              <div
                className="w-full overflow-hidden"
                style={{ aspectRatio: '16/9', borderRadius: '12px', background: '#000', border: '1px solid rgba(255,255,255,0.08)' }}
              >
                <iframe
                  src={getEmbedUrl(selected.videoUrl)}
                  title={`${selected.title} — ${selected.subtitle}`}
                  className="w-full h-full border-0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                />
              </div>

              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mt-4">
                <p
                  style={{
                    fontFamily: 'var(--font-body)',
                    fontSize: '0.85rem',
                    color: 'var(--text-secondary)',
                    lineHeight: 1.6,
                  }}
                >
                  {selected.description}
                </p>

                <a
                  href={selected.videoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-shine inline-flex items-center gap-2 rounded-full flex-shrink-0"
                  style={{
                    padding: '0.5rem 1.1rem',
                    background: 'rgba(0, 229, 201, 0.12)',
                    border: '1px solid rgba(0, 229, 201, 0.3)',
                    fontFamily: 'var(--font-display)',
                    fontSize: '0.78rem',
                    fontWeight: 600,
                    color: 'var(--gold)',
                  }}
                >
                  <span>Open Video Link</span>
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </div>

              {/* ESC hint */}
              <p
                className="text-center mt-3"
                style={{ fontFamily: 'var(--font-body)', fontSize: '0.68rem', color: 'var(--text-muted)' }}
              >
                Press <kbd className="px-1 py-0.5 rounded text-[0.65rem]" style={{ border: '1px solid rgba(255,255,255,0.15)', background: 'rgba(255,255,255,0.05)' }}>ESC</kbd> or click outside to close
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
