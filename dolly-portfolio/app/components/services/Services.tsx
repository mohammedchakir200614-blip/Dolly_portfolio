'use client';

import React, { memo } from 'react';
import { motion } from 'framer-motion';
import { Video, Car, Home, Palette } from 'lucide-react';
import { services, ServiceItem } from '@/app/data/data';

const getServiceIcon = (iconName: string): React.ElementType => {
  switch (iconName) {
    case 'video':   return Video;
    case 'car':     return Car;
    case 'home':    return Home;
    case 'palette': return Palette;
    default:        return Video;
  }
};

const SERVICE_NUMBERS = ['01', '02', '03', '04'];

const ServiceCard = memo(function ServiceCard({
  service,
  idx,
}: {
  service: ServiceItem;
  idx: number;
}) {
  const IconComp = getServiceIcon(service.iconName);

  return (
    <motion.article
      id={`service-${service.id}`}
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: idx * 0.1, duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
      className="group relative glass-card rounded-2xl overflow-hidden flex flex-col transition-all duration-350 hover:-translate-y-1.5"
      style={{
        padding: '2rem 1.75rem',
        minHeight: '280px',
        cursor: 'default',
      }}
    >
      {/* Hover gold tint overlay */}
      <div
        className="absolute inset-0 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-500"
        style={{ background: 'radial-gradient(circle at 50% 0%, rgba(212,175,55,0.06) 0%, transparent 65%)' }}
        aria-hidden="true"
      />

      {/* Card number */}
      <p
        className="mb-auto pb-6 text-[rgba(212,175,55,0.12)] group-hover:text-[rgba(212,175,55,0.25)] transition-colors duration-350"
        style={{
          fontFamily: 'var(--font-display)',
          fontSize: '3.5rem',
          fontWeight: 700,
          lineHeight: 1,
          letterSpacing: '-0.04em',
        }}
      >
        {SERVICE_NUMBERS[idx]}
      </p>

      {/* Icon */}
      <div
        className="mb-4 w-11 h-11 rounded-xl flex items-center justify-center transition-all duration-300"
        style={{
          background: 'rgba(212,175,55,0.1)',
          color: 'var(--gold)',
        }}
      >
        <IconComp className="w-5 h-5" aria-hidden="true" />
      </div>

      {/* Title */}
      <h3
        className="mb-3"
        style={{
          fontFamily: 'var(--font-display)',
          fontSize: '1.05rem',
          fontWeight: 600,
          color: 'var(--text-primary)',
          lineHeight: 1.3,
          letterSpacing: '-0.01em',
        }}
      >
        {service.title}
      </h3>

      {/* Description */}
      <p
        style={{
          fontFamily: 'var(--font-body)',
          fontSize: '0.85rem',
          color: 'var(--text-secondary)',
          lineHeight: 1.65,
        }}
      >
        {service.description}
      </p>

      {/* Bottom gold accent line */}
      <div
        className="absolute bottom-0 left-6 right-6 h-px opacity-0 group-hover:opacity-100 transition-opacity duration-500"
        style={{ background: 'linear-gradient(to right, transparent, rgba(212,175,55,0.4), transparent)' }}
        aria-hidden="true"
      />
    </motion.article>
  );
});

export default function Services() {
  return (
    <section
      id="services"
      className="relative overflow-hidden"
      style={{ background: 'var(--bg-base)', minHeight: '100svh', display: 'flex', alignItems: 'center' }}
    >
      {/* Background atmosphere */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        <div
          className="absolute blur-[140px] rounded-full"
          style={{
            width: '55%', height: '55%',
            left: '25%', top: '5%',
            background: 'radial-gradient(circle, rgba(212,175,55,0.055) 0%, transparent 65%)',
          }}
        />
        <div
          className="absolute blur-[100px] rounded-full"
          style={{
            width: '35%', height: '40%',
            left: '-5%', bottom: '5%',
            background: 'radial-gradient(circle, rgba(212,175,55,0.04) 0%, transparent 65%)',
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
          className="mb-24 lg:mb-32"
        >
          <div className="section-label flex items-center gap-3 mb-5">
            <span className="w-6 h-px block" style={{ background: 'var(--gold)', opacity: 0.6 }} aria-hidden="true" />
            Expertise
          </div>
          <h2
            className="section-heading"
            style={{ fontSize: 'clamp(2.2rem, 3.8vw, 4rem)' }}
          >
            Production &amp;{' '}
            <span style={{ color: 'var(--gold)' }}>Services</span>
          </h2>
        </motion.div>

        {/* ── Service cards ── */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-5">
          {services.map((service, idx) => (
            <ServiceCard key={service.id} service={service} idx={idx} />
          ))}
        </div>
      </div>
    </section>
  );
}
