'use client';

import { motion } from 'framer-motion';
import { Target, Eye, Rocket } from 'lucide-react';

const pillars = [
  {
    icon: Target,
    title: 'Mission',
    text: 'To accelerate the global adoption of autonomous drone technology by uniting governments, industry, and academia on a single trusted platform.',
  },
  {
    icon: Eye,
    title: 'Vision',
    text: 'A world where autonomous aerial systems power defense, agriculture, logistics, and emergency response with precision and safety.',
  },
  {
    icon: Rocket,
    title: 'Impact',
    text: 'Driving billions in investment, cross-border collaboration, and breakthrough innovation across the autonomous aviation ecosystem.',
  },
];

export default function MissionStatement() {
  return (
    <section id="mission" className="section-padding relative">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <span className="font-space-mono text-xs text-cyber-cyan tracking-[0.3em]">
            WHY WE EXIST
          </span>
          <h2 className="font-orbitron text-3xl md:text-5xl font-bold text-white mt-4">
            Mission. Vision. <span className="gradient-text">Impact.</span>
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6">
          {pillars.map((pillar, i) => (
            <motion.div
              key={pillar.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.6, delay: i * 0.15 }}
              className="glass-card hud-corner p-8 rounded-sm"
            >
              <div className="w-14 h-14 rounded-full bg-electric-blue/10 border border-electric-blue/30 flex items-center justify-center mb-6">
                <pillar.icon className="text-cyber-cyan" size={26} />
              </div>
              <h3 className="font-rajdhani text-xl font-semibold text-white tracking-wide mb-3">
                {pillar.title}
              </h3>
              <p className="font-dm-sans text-sm text-steel-gray leading-relaxed">
                {pillar.text}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
