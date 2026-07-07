'use client';

import { motion } from 'framer-motion';
import { ArrowRight, Handshake, HeartHandshake } from 'lucide-react';

export default function RegistrationCTA() {
  return (
    <section id="register" className="section-padding relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(0,139,255,0.2),transparent_60%)]" />
      <div className="absolute inset-0 grid-overlay opacity-20" />

      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-100px' }}
        transition={{ duration: 0.8 }}
        className="relative max-w-4xl mx-auto text-center glass-card hud-corner p-10 md:p-16 rounded-sm"
      >
        <span className="font-space-mono text-xs text-drone-green tracking-[0.3em]">
          MISSION AWAITS
        </span>
        <h2 className="font-orbitron text-3xl md:text-5xl font-bold text-white mt-4 leading-tight">
          Join the Future of <span className="gradient-text">Autonomous Aviation</span>
        </h2>
        <p className="font-dm-sans text-sm md:text-base text-steel-gray mt-5 max-w-xl mx-auto">
          Secure your place at the world&apos;s premier drone technology summit.
          Limited seats for exhibitors and delegates.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-4 mt-10">
          <a href="#" className="btn-primary flex items-center gap-2">
            Register <ArrowRight size={16} />
          </a>
          <a href="#" className="btn-secondary flex items-center gap-2">
            Sponsor <Handshake size={16} />
          </a>
          <a href="#" className="btn-secondary flex items-center gap-2">
            Volunteer <HeartHandshake size={16} />
          </a>
        </div>
      </motion.div>
    </section>
  );
}
