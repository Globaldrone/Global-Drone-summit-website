'use client';

import { motion } from 'framer-motion';
import {
  Shield,
  Wheat,
  Orbit,
  Cpu,
  Bot,
  MapPinned,
  Siren,
  Truck,
  Building2,
} from 'lucide-react';

const tracks = [
  { icon: Shield, title: 'Defense', desc: 'Military-grade UAV systems and autonomous defense platforms.' },
  { icon: Wheat, title: 'Agriculture', desc: 'Smart farming through drone-based crop intelligence.' },
  { icon: Orbit, title: 'Space', desc: 'Aerospace innovation bridging drones and orbital tech.' },
  { icon: Cpu, title: 'AI', desc: 'Machine learning models powering autonomous decision-making.' },
  { icon: Bot, title: 'Robotics', desc: 'Ground-air robotic integration and swarm intelligence.' },
  { icon: MapPinned, title: 'Surveying', desc: 'High-precision aerial mapping and geospatial analytics.' },
  { icon: Siren, title: 'Disaster Management', desc: 'Rapid-response systems for crisis and relief operations.' },
  { icon: Truck, title: 'Logistics', desc: 'Autonomous delivery networks reshaping supply chains.' },
  { icon: Building2, title: 'Urban Air Mobility', desc: 'The future of city airspace and passenger drones.' },
];

export default function ConferenceTracks() {
  return (
    <section id="tracks" className="section-padding relative">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <span className="font-space-mono text-xs text-cyber-cyan tracking-[0.3em]">
            EXPLORE THE DOMAINS
          </span>
          <h2 className="font-orbitron text-3xl md:text-5xl font-bold text-white mt-4">
            Conference <span className="gradient-text">Tracks</span>
          </h2>
        </motion.div>

        <div className="relative">
          {/* Vertical line for md+ */}
          <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-electric-blue/40 to-transparent" />

          <div className="space-y-8">
            {tracks.map((track, i) => (
              <motion.div
                key={track.title}
                initial={{ opacity: 0, x: i % 2 === 0 ? -40 : 40 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.6, delay: i * 0.06 }}
                className={`flex items-center gap-6 md:gap-0 ${
                  i % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                }`}
              >
                <div
                  className={`md:w-1/2 ${
                    i % 2 === 0 ? 'md:text-right md:pr-10' : 'md:text-left md:pl-10'
                  }`}
                >
                  <div className="glass-card p-6 rounded-sm inline-block w-full md:w-auto">
                    <div
                      className={`flex items-center gap-3 mb-2 ${
                        i % 2 === 0 ? 'md:justify-end' : ''
                      }`}
                    >
                      <track.icon className="text-cyber-cyan" size={20} />
                      <h3 className="font-rajdhani text-lg font-semibold text-white">
                        {track.title}
                      </h3>
                    </div>
                    <p className="font-dm-sans text-xs text-steel-gray leading-relaxed">
                      {track.desc}
                    </p>
                  </div>
                </div>
                <div className="hidden md:flex md:w-0 items-center justify-center relative">
                  <div className="w-3 h-3 rounded-full bg-cyber-cyan shadow-[0_0_10px_rgba(0,229,255,0.8)] absolute -translate-x-1/2" />
                </div>
                <div className="hidden md:block md:w-1/2" />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
