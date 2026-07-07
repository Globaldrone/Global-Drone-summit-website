'use client';

import { motion } from 'framer-motion';
import {
  Flag,
  Mic,
  Users2,
  Rocket,
  Coffee,
  Award,
  PlaneTakeoff,
  FlagOff,
} from 'lucide-react';

const events = [
  { icon: Flag, title: 'Opening Ceremony', time: 'Day 1 · 09:00' },
  { icon: Mic, title: 'Keynotes', time: 'Day 1 · 10:30' },
  { icon: Users2, title: 'Panels', time: 'Day 1 · 13:00' },
  { icon: Rocket, title: 'Startup Expo', time: 'Day 2 · 09:00' },
  { icon: Coffee, title: 'Networking', time: 'Day 2 · 12:00' },
  { icon: Award, title: 'Awards', time: 'Day 2 · 16:00' },
  { icon: PlaneTakeoff, title: 'Drone Show', time: 'Day 2 · 19:00' },
  { icon: FlagOff, title: 'Closing Ceremony', time: 'Day 3 · 17:00' },
];

export default function EventTimeline() {
  return (
    <section id="timeline" className="section-padding relative">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <span className="font-space-mono text-xs text-cyber-cyan tracking-[0.3em]">
            MISSION SCHEDULE
          </span>
          <h2 className="font-orbitron text-3xl md:text-5xl font-bold text-white mt-4">
            Event <span className="gradient-text">Timeline</span>
          </h2>
        </motion.div>

        <div className="overflow-x-auto pb-4">
          <div className="relative flex gap-2 min-w-[900px] md:min-w-0 md:grid md:grid-cols-8 px-2">
            <div className="absolute top-6 left-0 right-0 h-px bg-gradient-to-r from-transparent via-electric-blue/50 to-transparent" />
            {events.map((ev, i) => (
              <motion.div
                key={ev.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                className="flex flex-col items-center flex-1 relative"
              >
                <div className="w-12 h-12 rounded-full glass-card flex items-center justify-center mb-4 relative z-10 hover:border-cyber-cyan/60 hover:shadow-[0_0_15px_rgba(0,229,255,0.4)] transition-all">
                  <ev.icon size={18} className="text-cyber-cyan" />
                </div>
                <span className="font-rajdhani text-sm font-semibold text-white text-center px-1">
                  {ev.title}
                </span>
                <span className="font-space-mono text-[10px] text-steel-gray mt-1">
                  {ev.time}
                </span>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
