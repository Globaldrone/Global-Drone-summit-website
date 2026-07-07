'use client';

import { useRef } from 'react';
import { motion } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const drones = [
  {
    name: 'Sentinel X1',
    category: 'Defense UAV',
    tech: 'AI Target Recognition · Stealth Composite Frame',
    apps: 'Border Surveillance · Reconnaissance · Tactical Ops',
    image:
      'https://images.unsplash.com/photo-1508614999368-9260051292e5?q=80&w=1200&auto=format&fit=crop',
  },
  {
    name: 'AgriSwarm',
    category: 'Agricultural Fleet',
    tech: 'Multispectral Imaging · Swarm Coordination AI',
    apps: 'Crop Monitoring · Precision Spraying · Yield Mapping',
    image:
      'https://images.unsplash.com/photo-1585842378054-ee2e52f94ba1?q=80&w=1200&auto=format&fit=crop',
  },
  {
    name: 'SkyHaul Delivery',
    category: 'Logistics Drone',
    tech: 'Autonomous Routing · 15kg Payload Capacity',
    apps: 'Last-Mile Delivery · Medical Supply Drops',
    image:
      'https://images.unsplash.com/photo-1527977966376-1c8408f9f108?q=80&w=1200&auto=format&fit=crop',
  },
  {
    name: 'InspectPro V4',
    category: 'Industrial Inspection',
    tech: 'LiDAR Mapping · Thermal Imaging Array',
    apps: 'Infrastructure Audits · Pipeline & Grid Inspection',
    image:
      'https://images.unsplash.com/photo-1473968512647-3e447244af8f?q=80&w=1200&auto=format&fit=crop',
  },
  {
    name: 'Orbital Scout',
    category: 'Space-Adjacent Tech',
    tech: 'High-Altitude Flight · Solar Recharge Array',
    apps: 'Atmospheric Research · Signal Relay',
    image:
      'https://images.unsplash.com/photo-1517976487492-5750f3195933?q=80&w=1200&auto=format&fit=crop',
  },
];

export default function DroneShowcase() {
  const scrollRef = useRef(null);

  const scroll = (dir) => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({ left: dir * 420, behavior: 'smooth' });
    }
  };

  return (
    <section className="section-padding relative">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.8 }}
          className="flex flex-col md:flex-row md:items-end md:justify-between mb-12 gap-4"
        >
          <div>
            <span className="font-space-mono text-xs text-cyber-cyan tracking-[0.3em]">
              THE FLEET
            </span>
            <h2 className="font-orbitron text-3xl md:text-5xl font-bold text-white mt-4">
              Drone Technology <span className="gradient-text">Showcase</span>
            </h2>
          </div>
          <div className="flex gap-3">
            <button
              onClick={() => scroll(-1)}
              className="w-11 h-11 rounded-full glass-card flex items-center justify-center hover:border-cyber-cyan/60"
              aria-label="Scroll left"
            >
              <ChevronLeft size={18} className="text-cyber-cyan" />
            </button>
            <button
              onClick={() => scroll(1)}
              className="w-11 h-11 rounded-full glass-card flex items-center justify-center hover:border-cyber-cyan/60"
              aria-label="Scroll right"
            >
              <ChevronRight size={18} className="text-cyber-cyan" />
            </button>
          </div>
        </motion.div>
      </div>

      <div
        ref={scrollRef}
        className="flex gap-6 overflow-x-auto pb-4 px-4 md:px-8 lg:px-16 snap-x snap-mandatory scrollbar-hide"
        style={{ scrollbarWidth: 'none' }}
      >
        {drones.map((drone, i) => (
          <motion.div
            key={drone.name}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.6, delay: i * 0.1 }}
            className="group relative min-w-[320px] md:min-w-[400px] h-[480px] rounded-sm overflow-hidden snap-start glass-card"
          >
            <div
              className="absolute inset-0 bg-cover bg-center opacity-40 group-hover:opacity-60 group-hover:scale-110 transition-all duration-700"
              style={{ backgroundImage: `url(${drone.image})` }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-midnight-black via-midnight-black/60 to-transparent" />
            <div className="absolute inset-0 flex flex-col justify-end p-6">
              <span className="font-space-mono text-[10px] text-drone-green tracking-widest mb-2">
                {drone.category.toUpperCase()}
              </span>
              <h3 className="font-orbitron text-xl font-bold text-white mb-3">
                {drone.name}
              </h3>
              <div className="opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-400">
                <p className="font-rajdhani text-xs text-cyber-cyan mb-1">
                  <span className="text-steel-gray">Tech: </span>
                  {drone.tech}
                </p>
                <p className="font-rajdhani text-xs text-cyber-cyan">
                  <span className="text-steel-gray">Applications: </span>
                  {drone.apps}
                </p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
