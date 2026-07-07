'use client';

import { motion } from 'framer-motion';

const partners = [
  'AeroDyne', 'SkyForge', 'Nexus Defense', 'Falcon Labs', 'Orbital Systems',
  'DroneCore', 'VectorAI', 'CloudWing', 'Titan Aerospace', 'Helix Robotics',
];

export default function Partners() {
  return (
    <section id="partners" className="section-padding relative overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.8 }}
          className="text-center mb-14"
        >
          <span className="font-space-mono text-xs text-cyber-cyan tracking-[0.3em]">
            TRUSTED BY THE BEST
          </span>
          <h2 className="font-orbitron text-3xl md:text-5xl font-bold text-white mt-4">
            Global <span className="gradient-text">Partners</span>
          </h2>
        </motion.div>
      </div>

      <div className="relative w-full">
        <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-midnight-black to-transparent z-10" />
        <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-midnight-black to-transparent z-10" />
        <div className="flex overflow-hidden">
          <div className="flex gap-6 animate-[scroll_30s_linear_infinite] shrink-0">
            {[...partners, ...partners].map((name, i) => (
              <div
                key={`${name}-${i}`}
                className="glass-card flex items-center justify-center px-8 py-6 rounded-sm min-w-[200px] hover:border-cyber-cyan/50 hover:shadow-[0_0_15px_rgba(0,229,255,0.2)] transition-all"
              >
                <span className="font-rajdhani text-base font-semibold text-silver-gray tracking-wide whitespace-nowrap">
                  {name}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes scroll {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-50%);
          }
        }
      `}</style>
    </section>
  );
}
