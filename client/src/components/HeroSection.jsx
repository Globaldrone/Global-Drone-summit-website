'use client';

import { motion } from 'framer-motion';
import dynamic from 'next/dynamic';
import HeroCountdown from './HeroCountdown';
import AnimatedCounter from './AnimatedCounter';
import HeroParticles from './HeroParticles';
import MagneticButton from './MagneticButton';
import { PlayCircle, ArrowRight, Handshake } from 'lucide-react';

const GlobeBackground = dynamic(() => import('./GlobeBackground'), { ssr: false });
const DroneHero = dynamic(() => import('./DroneHero'), { ssr: false });

const liveStats = [
  { label: 'Countries', value: 50, suffix: '+' },
  { label: 'Companies', value: 300, suffix: '+' },
  { label: 'Universities', value: 120, suffix: '+' },
  { label: 'Gov. Delegates', value: 100, suffix: '+' },
  { label: 'Visitors', value: 20000, suffix: '+' },
];

export default function HeroSection() {
  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden px-4 pt-24">
      {/* Ambient background: stars, dust, light streaks */}
      <HeroParticles />

      {/* Radial glow */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_40%,rgba(0,139,255,0.15),transparent_60%)]" />

      <div className="relative z-10 w-full max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
        {/* Left column: title + copy */}
        <div className="text-left">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="inline-flex items-center gap-2 glass-card px-4 py-1.5 rounded-full mb-6"
          >
            <span className="w-2 h-2 rounded-full bg-drone-green animate-pulse" />
            <span className="font-space-mono text-xs text-drone-green tracking-widest">
              SYSTEM ONLINE · MISSION READY
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.1 }}
            className="font-orbitron text-4xl md:text-5xl lg:text-6xl font-black tracking-wide text-white neon-text leading-tight"
          >
            GLOBAL DRONE
            <br />
            <span className="gradient-text">SUMMIT 2026</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="font-rajdhani text-lg md:text-xl text-cyber-cyan mt-6 tracking-wide"
          >
            Shaping the Future of Autonomous Aviation
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="font-dm-sans text-sm md:text-base text-steel-gray mt-5 max-w-lg leading-relaxed"
          >
            A global platform bringing together governments, defense organizations,
            startups, researchers, academia, investors, innovators, and industry
            leaders to shape the future of drone technology.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="flex flex-wrap items-center gap-4 mt-10"
          >
            <MagneticButton href="#register" className="btn-primary flex items-center gap-2">
              Register Now <ArrowRight size={16} />
            </MagneticButton>
            <MagneticButton href="#partners" className="btn-secondary flex items-center gap-2">
              Become a Partner <Handshake size={16} />
            </MagneticButton>
            <MagneticButton
              href="#"
              className="flex items-center gap-2 text-silver-gray hover:text-cyber-cyan transition-colors font-rajdhani"
              strength={0.2}
            >
              <PlayCircle size={22} /> Watch Promo
            </MagneticButton>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="mt-14 flex flex-col items-start gap-3"
          >
            <span className="font-space-mono text-xs text-steel-gray tracking-widest">
              EVENT DATE · 30 NOVEMBER 2026
            </span>
            <HeroCountdown />
          </motion.div>
        </div>

        {/* Right column: globe behind, interactive drone in front */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="relative w-full h-[420px] md:h-[560px]"
        >
          <div className="absolute inset-0 opacity-60 pointer-events-none">
            <GlobeBackground className="w-full h-full" />
          </div>
          <div className="absolute inset-0">
            <DroneHero className="w-full h-full" scale={2.6} />
          </div>
        </motion.div>
      </div>

      {/* Live stats bar */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.8 }}
        className="relative z-10 w-full max-w-6xl mx-auto mt-16 mb-8"
      >
        <div className="glass grid grid-cols-2 md:grid-cols-5 gap-px rounded-sm overflow-hidden">
          {liveStats.map((stat) => (
            <div
              key={stat.label}
              className="flex flex-col items-center justify-center py-5 px-2 border-white/5"
            >
              <span className="text-xl md:text-2xl font-bold text-cyber-cyan">
                <AnimatedCounter value={stat.value} suffix={stat.suffix} />
              </span>
              <span className="font-rajdhani text-[11px] uppercase tracking-widest text-steel-gray mt-1 text-center">
                {stat.label}
              </span>
            </div>
          ))}
        </div>
      </motion.div>

      {/* Scroll cue */}
      <motion.div
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 z-10"
      >
        <div className="w-5 h-8 border border-cyber-cyan/40 rounded-full flex items-start justify-center p-1">
          <div className="w-1 h-1.5 rounded-full bg-cyber-cyan" />
        </div>
      </motion.div>
    </section>
  );
}
