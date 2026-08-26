'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { experiences } from '@/app/data/data';

export default function Experience() {
  return (
    <section
      id="experience"
      className="relative overflow-hidden"
      style={{ background: 'var(--bg-base)', minHeight: '100svh', display: 'flex', alignItems: 'center' }}
    >
      {/* Background atmosphere */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        <div
          className="absolute blur-[120px] rounded-full"
          style={{
            width: '45%', height: '50%',
            right: '-5%', top: '10%',
            background: 'radial-gradient(circle, rgba(212,175,55,0.055) 0%, transparent 65%)',
          }}
        />
        <div
          className="absolute blur-[100px] rounded-full"
          style={{
            width: '35%', height: '40%',
            left: '5%', bottom: '15%',
            background: 'radial-gradient(circle, rgba(212,175,55,0.04) 0%, transparent 65%)',
          }}
        />
      </div>

      <div className="section-container relative z-10 pt-32 pb-24 lg:pt-44 lg:pb-32 w-full">

        {/* ── Section header ── */}
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_2fr] gap-12 lg:gap-20 items-start">

          {/* LEFT: Header sticky area */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:sticky lg:top-36"
          >
            <div className="section-label flex items-center gap-3 mb-4">
              <span className="w-6 h-px block" style={{ background: 'var(--gold)', opacity: 0.6 }} aria-hidden="true" />
              Career Journey
            </div>

            <h2
              className="section-heading mb-5"
              style={{ fontSize: 'clamp(2.2rem, 3.8vw, 4rem)' }}
            >
              Work{' '}
              <span style={{ color: 'var(--gold)' }}>Experience</span>
            </h2>

            <p
              style={{
                fontFamily: 'var(--font-body)',
                fontSize: '0.95rem',
                color: 'var(--text-secondary)',
                lineHeight: 1.7,
                maxWidth: '34ch',
              }}
            >
              Selected experience across film production, commercial campaigns, real estate and digital media.
            </p>

            {/* Decorative line */}
            <div
              className="mt-10 hidden lg:block"
              style={{ width: 1, height: '3rem', background: 'linear-gradient(to bottom, var(--gold-border), transparent)' }}
              aria-hidden="true"
            />
          </motion.div>

          {/* RIGHT: Timeline */}
          <div className="relative">
            {/* Vertical timeline line */}
            <div
              className="absolute left-0 top-0 bottom-0 hidden sm:block timeline-line"
              aria-hidden="true"
            />

            <div className="space-y-0">
              {experiences.map((exp, idx) => (
                <motion.div
                  key={exp.id}
                  initial={{ opacity: 0, x: 24 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: '-60px' }}
                  transition={{ delay: idx * 0.08, duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
                  className="relative sm:pl-10"
                >
                  {/* Timeline dot */}
                  <div className="timeline-dot hidden sm:block" aria-hidden="true" />

                  {/* Card */}
                  <div
                    className="glass-card rounded-2xl group"
                    style={{
                      padding: '1.6rem 1.8rem',
                      marginBottom: '1.25rem',
                      border: '1px solid rgba(255,255,255,0.07)',
                      transition: 'border-color 0.35s ease, box-shadow 0.35s ease',
                    }}
                    onMouseEnter={(e) => {
                      (e.currentTarget as HTMLDivElement).style.borderColor = 'rgba(212,175,55,0.28)';
                      (e.currentTarget as HTMLDivElement).style.boxShadow = '0 8px 40px rgba(212,175,55,0.08)';
                    }}
                    onMouseLeave={(e) => {
                      (e.currentTarget as HTMLDivElement).style.borderColor = 'rgba(255,255,255,0.07)';
                      (e.currentTarget as HTMLDivElement).style.boxShadow = 'none';
                    }}
                  >
                    {/* Top row: role + date */}
                    <div className="flex flex-wrap items-start justify-between gap-3 mb-4">
                      <div>
                        <h3
                          style={{
                            fontFamily: 'var(--font-display)',
                            fontSize: '1.05rem',
                            fontWeight: 600,
                            color: 'var(--text-primary)',
                            letterSpacing: '-0.01em',
                          }}
                        >
                          {exp.role}
                        </h3>
                        <p
                          style={{
                            fontFamily: 'var(--font-display)',
                            fontSize: '0.8rem',
                            fontWeight: 500,
                            color: 'var(--gold)',
                            marginTop: '0.2rem',
                            letterSpacing: '0.02em',
                          }}
                        >
                          {exp.company}
                        </p>
                      </div>

                      <span
                        className="flex items-center gap-1.5 rounded-full"
                        style={{
                          padding: '0.35rem 0.9rem',
                          background: 'rgba(212,175,55,0.08)',
                          border: '1px solid rgba(212,175,55,0.2)',
                          fontFamily: 'var(--font-display)',
                          fontSize: '0.72rem',
                          fontWeight: 500,
                          color: 'var(--gold)',
                          letterSpacing: '0.04em',
                          flexShrink: 0,
                        }}
                      >
                        {exp.period}
                      </span>
                    </div>

                    {/* Missions */}
                    <ul className="space-y-2">
                      {exp.missions.map((mission, mIdx) => (
                        <li
                          key={mIdx}
                          className="flex items-start gap-2.5"
                        >
                          <span
                            className="w-1 h-1 rounded-full flex-shrink-0 mt-[0.45rem]"
                            style={{ background: 'var(--gold)', opacity: 0.7 }}
                            aria-hidden="true"
                          />
                          <span
                            style={{
                              fontFamily: 'var(--font-body)',
                              fontSize: '0.875rem',
                              color: 'var(--text-secondary)',
                              lineHeight: 1.5,
                            }}
                          >
                            {mission}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
