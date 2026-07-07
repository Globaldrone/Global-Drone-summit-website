'use client';

import { motion } from 'framer-motion';
import { MapPin, Layers } from 'lucide-react';

const startups = [
  {
    name: 'AeroSense AI',
    stage: 'Series A',
    country: 'Germany',
    tech: 'Computer Vision UAV',
    area: 'Defense Surveillance',
  },
  {
    name: 'FarmWing Robotics',
    stage: 'Seed',
    country: 'Brazil',
    tech: 'Autonomous Spraying',
    area: 'Agriculture',
  },
  {
    name: 'DeliverX',
    stage: 'Series B',
    country: 'South Korea',
    tech: 'Urban Delivery Network',
    area: 'Logistics',
  },
  {
    name: 'RescueWing',
    stage: 'Pre-Seed',
    country: 'Kenya',
    tech: 'Search & Rescue Swarm',
    area: 'Emergency Response',
  },
  {
    name: 'GridEye Inspect',
    stage: 'Series A',
    country: 'Canada',
    tech: 'Thermal Grid Mapping',
    area: 'Infrastructure',
  },
  {
    name: 'StratosLink',
    stage: 'Seed',
    country: 'UAE',
    tech: 'High-Altitude Relay',
    area: 'Space Tech',
  },
];

export default function StartupPavilion() {
  return (
    <section id="startups" className="section-padding relative">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <span className="font-space-mono text-xs text-cyber-cyan tracking-[0.3em]">
            NEXT-GEN INNOVATORS
          </span>
          <h2 className="font-orbitron text-3xl md:text-5xl font-bold text-white mt-4">
            Startup <span className="gradient-text">Pavilion</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {startups.map((s, i) => (
            <motion.div
              key={s.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, delay: (i % 3) * 0.1 }}
              className="glass-card p-6 rounded-sm group"
            >
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-rajdhani text-lg font-semibold text-white">
                  {s.name}
                </h3>
                <span className="font-space-mono text-[10px] px-2 py-1 rounded-full border border-drone-green/40 text-drone-green">
                  {s.stage}
                </span>
              </div>
              <div className="flex items-center gap-2 text-xs text-steel-gray mb-2">
                <MapPin size={13} className="text-cyber-cyan" /> {s.country}
              </div>
              <div className="flex items-center gap-2 text-xs text-steel-gray mb-2">
                <Layers size={13} className="text-cyber-cyan" /> {s.tech}
              </div>
              <p className="font-dm-sans text-xs text-white/70 mt-3 pt-3 border-t border-white/5">
                {s.area}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
