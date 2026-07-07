'use client';

import { motion } from 'framer-motion';
import { Linkedin, Twitter, Globe } from 'lucide-react';

const speakers = [
  {
    name: 'Dr. Arjun Mehta',
    country: 'India',
    org: 'Chief Technology Officer, AeroNext',
    topic: 'Autonomous Aviation Future',
    photo: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=400&auto=format&fit=crop',
  },
  {
    name: 'Sarah Whitmore',
    country: 'United States',
    org: 'VP Defense Innovation, Anduril',
    topic: 'AI-Driven Defense Systems',
    photo: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=400&auto=format&fit=crop',
  },
  {
    name: 'Kenji Watanabe',
    country: 'Japan',
    org: 'Director, Robotics Institute',
    topic: 'Swarm Intelligence & Robotics',
    photo: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?q=80&w=400&auto=format&fit=crop',
  },
  {
    name: 'Elena Rossi',
    country: 'Italy',
    org: 'Founder, SkyHaul Logistics',
    topic: 'Last-Mile Drone Delivery',
    photo: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=400&auto=format&fit=crop',
  },
  {
    name: 'Michael Chen',
    country: 'Singapore',
    org: 'Head of UAM, CityGrid',
    topic: 'Urban Air Mobility Infrastructure',
    photo: 'https://images.unsplash.com/photo-1519345182560-3f2917c472ef?q=80&w=400&auto=format&fit=crop',
  },
  {
    name: 'Amara Okafor',
    country: 'Nigeria',
    org: 'Lead Scientist, AgriSwarm Labs',
    topic: 'Precision Agriculture Tech',
    photo: 'https://images.unsplash.com/photo-1551836022-d5d88e9218df?q=80&w=400&auto=format&fit=crop',
  },
];

export default function Speakers() {
  return (
    <section id="speakers" className="section-padding relative">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <span className="font-space-mono text-xs text-cyber-cyan tracking-[0.3em]">
            MEET THE INNOVATORS
          </span>
          <h2 className="font-orbitron text-3xl md:text-5xl font-bold text-white mt-4">
            Featured <span className="gradient-text">Speakers</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {speakers.map((speaker, i) => (
            <motion.div
              key={speaker.name}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.6, delay: (i % 3) * 0.1 }}
              className="holographic group relative p-6 rounded-sm overflow-hidden hud-corner"
            >
              <div className="absolute top-0 right-0 font-space-mono text-[9px] text-drone-green/70 px-3 py-1 tracking-widest">
                ID · {String(i + 1).padStart(3, '0')}
              </div>
              <div className="flex items-center gap-4 mb-4">
                <div className="relative w-16 h-16 rounded-full overflow-hidden border-2 border-cyber-cyan/40 flex-shrink-0">
                  <div
                    className="w-full h-full bg-cover bg-center"
                    style={{ backgroundImage: `url(${speaker.photo})` }}
                  />
                </div>
                <div>
                  <h3 className="font-rajdhani text-lg font-semibold text-white leading-tight">
                    {speaker.name}
                  </h3>
                  <span className="font-space-mono text-[10px] text-cyber-cyan tracking-wide">
                    {speaker.country}
                  </span>
                </div>
              </div>
              <p className="font-dm-sans text-xs text-steel-gray mb-1">{speaker.org}</p>
              <p className="font-rajdhani text-sm text-white/90 mb-4">
                &ldquo;{speaker.topic}&rdquo;
              </p>
              <div className="flex gap-3 opacity-70 group-hover:opacity-100 transition-opacity">
                <Linkedin size={16} className="text-steel-gray hover:text-cyber-cyan cursor-pointer" />
                <Twitter size={16} className="text-steel-gray hover:text-cyber-cyan cursor-pointer" />
                <Globe size={16} className="text-steel-gray hover:text-cyber-cyan cursor-pointer" />
              </div>
              <div className="absolute -bottom-16 -right-16 w-32 h-32 rounded-full bg-cyber-cyan/0 group-hover:bg-cyber-cyan/10 blur-3xl transition-all duration-500" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
