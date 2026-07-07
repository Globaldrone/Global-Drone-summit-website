'use client';

import { motion } from 'framer-motion';
import AnimatedCounter from './AnimatedCounter';
import { Globe2, Building2, GraduationCap, Landmark, Users, Mic2 } from 'lucide-react';

const stats = [
  { icon: Globe2, value: 50, suffix: '+', label: 'Countries' },
  { icon: Building2, value: 300, suffix: '+', label: 'Companies' },
  { icon: GraduationCap, value: 120, suffix: '+', label: 'Universities' },
  { icon: Landmark, value: 100, suffix: '+', label: 'Government Delegates' },
  { icon: Users, value: 20000, suffix: '+', label: 'Visitors' },
  { icon: Mic2, value: 200, suffix: '+', label: 'Speakers' },
];

export default function GlobalImpact() {
  return (
    <section id="impact" className="section-padding relative">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(0,139,255,0.08),transparent_70%)]" />
      <div className="max-w-6xl mx-auto relative">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <span className="font-space-mono text-xs text-cyber-cyan tracking-[0.3em]">
            BY THE NUMBERS
          </span>
          <h2 className="font-orbitron text-3xl md:text-5xl font-bold text-white mt-4">
            Global <span className="gradient-text">Impact</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-5">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="glass-card p-6 md:p-8 rounded-sm flex flex-col items-center text-center"
            >
              <stat.icon className="text-cyber-cyan mb-4" size={28} />
              <span className="font-space-mono text-3xl md:text-4xl font-bold text-white">
                <AnimatedCounter value={stat.value} suffix={stat.suffix} />
              </span>
              <span className="font-rajdhani text-xs md:text-sm uppercase tracking-widest text-steel-gray mt-2">
                {stat.label}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
