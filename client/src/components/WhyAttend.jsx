'use client';

import { motion } from 'framer-motion';
import {
  Shield,
  Wheat,
  Cpu,
  Plane,
  Truck,
  HeartPulse,
  Building,
  Siren,
  Orbit,
  FlaskConical,
  Network,
  TrendingUp,
} from 'lucide-react';

const topics = [
  { icon: Shield, title: 'Defense', desc: 'Next-gen UAV systems for national security.' },
  { icon: Wheat, title: 'Agriculture', desc: 'Precision farming with autonomous fleets.' },
  { icon: Cpu, title: 'AI', desc: 'Intelligent autonomy and onboard decision making.' },
  { icon: Plane, title: 'Autonomous Flight', desc: 'Beyond visual line of sight operations.' },
  { icon: Truck, title: 'Logistics', desc: 'Last-mile delivery at global scale.' },
  { icon: HeartPulse, title: 'Healthcare', desc: 'Medical supply drops to remote regions.' },
  { icon: Building, title: 'Smart Cities', desc: 'Urban air mobility infrastructure.' },
  { icon: Siren, title: 'Emergency Response', desc: 'Rapid disaster assessment and relief.' },
  { icon: Orbit, title: 'Space Technology', desc: 'Cross-domain aerospace innovation.' },
  { icon: FlaskConical, title: 'Research', desc: 'Academic breakthroughs in robotics.' },
  { icon: Network, title: 'Networking', desc: 'Connect with 20,000+ global leaders.' },
  { icon: TrendingUp, title: 'Investment', desc: 'Capital access for emerging startups.' },
];

export default function WhyAttend() {
  return (
    <section id="why-attend" className="section-padding relative">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <span className="font-space-mono text-xs text-cyber-cyan tracking-[0.3em]">
            THE OPPORTUNITY
          </span>
          <h2 className="font-orbitron text-3xl md:text-5xl font-bold text-white mt-4">
            Why <span className="gradient-text">Attend</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {topics.map((topic, i) => (
            <motion.div
              key={topic.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, delay: (i % 4) * 0.1 }}
              className="glass-card group p-6 rounded-sm relative overflow-hidden"
            >
              <div className="w-12 h-12 rounded-full bg-electric-blue/10 border border-electric-blue/30 flex items-center justify-center mb-5 group-hover:border-cyber-cyan/60 group-hover:shadow-[0_0_15px_rgba(0,229,255,0.3)] transition-all duration-400">
                <topic.icon className="text-cyber-cyan" size={22} />
              </div>
              <h3 className="font-rajdhani text-lg font-semibold text-white tracking-wide mb-2">
                {topic.title}
              </h3>
              <p className="font-dm-sans text-xs text-steel-gray leading-relaxed">
                {topic.desc}
              </p>
              <div className="absolute -bottom-10 -right-10 w-24 h-24 rounded-full bg-cyber-cyan/0 group-hover:bg-cyber-cyan/10 blur-2xl transition-all duration-500" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
