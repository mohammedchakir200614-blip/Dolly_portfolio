'use client';

import React from 'react';
import { ArrowUp } from 'lucide-react';
import { FaInstagram, FaVimeoV, FaYoutube, FaLinkedin, FaTiktok, FaBehance } from 'react-icons/fa';
import { socials } from '@/app/data/data';

const getSocialIcon = (iconName: string): React.ElementType => {
  switch (iconName) {
    case 'instagram': return FaInstagram;
    case 'vimeo':     return FaVimeoV;
    case 'youtube':   return FaYoutube;
    case 'linkedin':  return FaLinkedin;
    case 'tiktok':    return FaTiktok;
    case 'behance':   return FaBehance;
    default:          return FaInstagram;
  }
};

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer
      className="relative overflow-hidden"
      style={{
        background: '#060606',
        borderTop: '1px solid rgba(255,255,255,0.07)',
        paddingTop: '4rem',
        paddingBottom: '3rem',
      }}
    >
      <div className="section-container relative z-10 space-y-12">

        <div className="flex flex-col md:flex-row items-center justify-between gap-8">

          {/* Brand block */}
          <div className="text-center md:text-left space-y-2">
            <a
              href="#home"
              onClick={(e) => { e.preventDefault(); scrollTo('home'); }}
              style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '1.4rem', letterSpacing: '0.12em' }}
              className="text-white inline-block"
            >
              DOOLLY<span style={{ color: 'var(--gold)' }}>.</span>
            </a>
          </div>



          {/* Socials & Back to Top */}
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              {socials.map((item, i) => {
                const IconComp = getSocialIcon(item.icon);
                return (
                  <a
                    key={i}
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`DOOLLY on ${item.name}`}
                    className="social-icon"
                    style={{ width: '36px', height: '36px' }}
                  >
                    <IconComp className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                );
              })}
            </div>

            <button
              onClick={scrollToTop}
              className="flex items-center justify-center transition-all cursor-pointer rounded-full"
              style={{
                width: '40px',
                height: '40px',
                background: 'rgba(212,175,55,0.12)',
                border: '1px solid rgba(212,175,55,0.28)',
                color: 'var(--gold)',
              }}
              onMouseEnter={(e) => {
                const el = e.currentTarget;
                el.style.background = 'var(--gold)';
                el.style.color = '#000';
              }}
              onMouseLeave={(e) => {
                const el = e.currentTarget;
                el.style.background = 'rgba(212,175,55,0.12)';
                el.style.color = 'var(--gold)';
              }}
              aria-label="Back to Top"
            >
              <ArrowUp className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

        </div>

        {/* Bottom Bar */}
        <div
          className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs"
          style={{
            borderTop: '1px solid rgba(255,255,255,0.05)',
            fontFamily: 'var(--font-body)',
            color: 'var(--text-muted)',
          }}
        >
          <p>© {new Date().getFullYear()} DOOLLY. All rights reserved.</p>
          <p style={{ fontFamily: 'var(--font-display)', letterSpacing: '0.04em' }}>
            Cinematic films • Commercial visuals • Unforgettable stories
          </p>
        </div>

      </div>
    </footer>
  );
}
