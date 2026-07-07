'use client';

import { motion } from 'framer-motion';
import { PlayCircle } from 'lucide-react';

const demos = [
  { title: 'Swarm AI', desc: 'Coordinated multi-drone flight patterns' },
  { title: 'Military UAV', desc: 'Tactical reconnaissance in action' },
  { title: 'Agricultural Drone', desc: 'Live precision-spraying demo' },
  { title: 'Delivery Drone', desc: 'Autonomous last-mile drop' },
  { title: 'Inspection Drone', desc: 'Thermal grid scan showcase' },
];

export default function DroneDemonstrations() {
  return (
    <section className="relative section-padding overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center opacity-25"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1473968512647-3e447244af8f?q=80&w=1600&auto=format&fit=crop')",
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-midnight-black via-midnight-black/80 to-midnight-black" />

      <div className="relative max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <span className="font-space-mono text-xs text-cyber-cyan tracking-[0.3em]">
            LIVE ON THE FIELD
          </span>
          <h2 className="font-orbitron text-3xl md:text-5xl font-bold text-white mt-4">
            Drone <span className="gradient-text">Demonstrations</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
          {demos.map((demo, i) => (
            <motion.div
              key={demo.title}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="glass-card group relative p-5 rounded-sm flex flex-col items-center text-center cursor-pointer aspect-square justify-center"
            >
              <PlayCircle
                size={32}
                className="text-cyber-cyan mb-3 group-hover:scale-110 group-hover:drop-shadow-[0_0_10px_rgba(0,229,255,0.6)] transition-all"
              />
              <h3 className="font-rajdhani text-sm font-semibold text-white mb-1">
                {demo.title}
              </h3>
              <p className="font-dm-sans text-[11px] text-steel-gray">{demo.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
