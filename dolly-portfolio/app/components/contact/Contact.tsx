'use client';

import React, { useState, useCallback } from 'react';
import { motion } from 'framer-motion';
import { Copy, Check } from 'lucide-react';
import { contactData } from '@/app/data/data';

export default function Contact() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = useCallback(() => {
    navigator.clipboard.writeText(contactData.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  }, []);

  return (
    <section
      id="contact"
      className="relative overflow-hidden flex items-center justify-center text-center"
      style={{ background: 'var(--bg-base)', minHeight: '100svh' }}
    >
      {/* Background atmosphere glow */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        <div
          className="absolute blur-[50px] md:blur-[140px] rounded-full"
          style={{
            width: '50%', height: '50%',
            left: '25%', top: '25%',
            background: 'radial-gradient(circle, rgba(0, 229, 201, 0.12) 0%, transparent 65%)',
          }}
        />
      </div>

      <div className="section-container relative z-10 py-24 w-full max-w-3xl mx-auto flex flex-col items-center justify-center">

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col items-center space-y-6"
        >
          {/* Main Title */}
          <h2
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(2.8rem, 6vw, 4.5rem)',
              fontWeight: 700,
              lineHeight: 1.05,
              letterSpacing: '-0.03em',
              color: '#FFFFFF',
            }}
          >
            Contact Me
          </h2>

          {/* Subtitle */}
          <p
            style={{
              fontFamily: 'var(--font-body)',
              fontSize: 'clamp(1.1rem, 2vw, 1.45rem)',
              color: 'rgba(255, 255, 255, 0.75)',
              fontWeight: 400,
              letterSpacing: '-0.01em',
              marginBottom: '1rem',
            }}
          >
            Tell me about your next project.
          </p>

          {/* Copy Email Button */}
          <div className="relative group pt-4">
            {/* Radial glow behind button */}
            <div
              className="absolute -inset-1 rounded-full blur-md opacity-75 group-hover:opacity-100 transition duration-500"
              style={{
                background: 'radial-gradient(circle, rgba(0, 229, 201, 0.4) 0%, transparent 70%)',
              }}
              aria-hidden="true"
            />

            <motion.button
              id="copy-email-btn"
              onClick={handleCopyEmail}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.96 }}
              className="relative flex items-center gap-3 rounded-full transition-all duration-300 cursor-pointer"
              style={{
                padding: '0.9rem 2.2rem',
                background: 'rgba(10, 15, 13, 0.9)',
                border: '1.5px solid rgba(0, 229, 201, 0.5)',
                boxShadow: copied
                  ? '0 0 30px rgba(0, 229, 201, 0.5), inset 0 0 15px rgba(0, 229, 201, 0.2)'
                  : '0 10px 30px rgba(0, 229, 201, 0.25)',
              }}
            >
              <span
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: '1rem',
                  fontWeight: 600,
                  color: '#FFFFFF',
                  letterSpacing: '0.01em',
                }}
              >
                {copied ? 'Copied!' : 'Copy Email'}
              </span>

              {copied ? (
                <Check className="w-4.5 h-4.5" style={{ color: 'var(--gold)' }} aria-hidden="true" />
              ) : (
                <Copy className="w-4.5 h-4.5 text-white/90" aria-hidden="true" />
              )}
            </motion.button>
          </div>

          {/* Discreet email hint */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            style={{
              fontFamily: 'var(--font-body)',
              fontSize: '0.82rem',
              color: 'rgba(255, 255, 255, 0.45)',
              marginTop: '1.25rem',
              letterSpacing: '0.04em',
            }}
          >
            {contactData.email}
          </motion.p>
        </motion.div>

      </div>
    </section>
  );
}
