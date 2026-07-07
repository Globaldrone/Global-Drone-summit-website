'use client';

import { useState } from 'react';
import { Facebook, Twitter, Linkedin, Instagram, Youtube, Send } from 'lucide-react';

const columns = [
  {
    title: 'Event',
    links: ['About', 'Schedule', 'Speakers', 'Tracks', 'Venue'],
  },
  {
    title: 'Participate',
    links: ['Register', 'Sponsor', 'Exhibit', 'Volunteer', 'Media'],
  },
  {
    title: 'Resources',
    links: ['Press Kit', 'Brochure', 'FAQs', 'Contact', 'Support'],
  },
];

export default function Footer() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email.trim()) {
      setSubscribed(true);
      setEmail('');
    }
  };

  return (
    <footer className="relative overflow-hidden border-t border-white/5 pt-20 pb-10 px-4 md:px-8 lg:px-16">
      <div className="absolute inset-0 grid-overlay opacity-10" />
      <div className="absolute top-0 left-1/4 w-1 h-1 rounded-full bg-cyber-cyan animate-pulse" />
      <div className="absolute top-10 right-1/3 w-1 h-1 rounded-full bg-electric-blue animate-pulse" />
      <div className="absolute top-20 left-2/3 w-1 h-1 rounded-full bg-drone-green animate-pulse" />

      <div className="relative max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-5 gap-10 mb-16">
          <div className="md:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <svg width="26" height="26" viewBox="0 0 24 24" fill="none" className="text-cyber-cyan">
                <path
                  d="M12 2L14 8L20 6L18 12L20 18L14 16L12 22L10 16L4 18L6 12L4 6L10 8L12 2Z"
                  fill="currentColor"
                />
              </svg>
              <span className="font-orbitron text-base font-bold tracking-widest text-white">
                GDS<span className="text-cyber-cyan">2026</span>
              </span>
            </div>
            <p className="font-dm-sans text-sm text-steel-gray max-w-sm leading-relaxed">
              The Global Drone Summit 2026 unites governments, industry, and
              innovators to shape the future of autonomous aviation.
            </p>
            <div className="flex gap-4 mt-6">
              {[Facebook, Twitter, Linkedin, Instagram, Youtube].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="w-9 h-9 rounded-full glass-card flex items-center justify-center hover:border-cyber-cyan/60 hover:text-cyber-cyan text-steel-gray transition-all"
                >
                  <Icon size={15} />
                </a>
              ))}
            </div>
          </div>

          {columns.map((col) => (
            <div key={col.title}>
              <h4 className="font-rajdhani text-sm font-semibold text-white uppercase tracking-widest mb-4">
                {col.title}
              </h4>
              <ul className="space-y-2">
                {col.links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="font-dm-sans text-sm text-steel-gray hover:text-cyber-cyan transition-colors"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="glass-card p-6 md:p-8 rounded-sm flex flex-col md:flex-row items-center justify-between gap-6 mb-12">
          <div>
            <h4 className="font-rajdhani text-lg font-semibold text-white">
              Stay in the loop
            </h4>
            <p className="font-dm-sans text-xs text-steel-gray mt-1">
              Get mission updates delivered straight to your inbox.
            </p>
          </div>
          <form onSubmit={handleSubscribe} className="flex w-full md:w-auto gap-3">
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="your@email.com"
              className="bg-transparent border border-white/10 focus:border-cyber-cyan/50 outline-none px-4 py-2.5 text-sm text-white font-dm-sans rounded-sm w-full md:w-64 placeholder:text-steel-gray/50"
            />
            <button
              type="submit"
              className="btn-primary flex items-center gap-2 whitespace-nowrap px-5"
            >
              <Send size={14} /> {subscribed ? 'Subscribed' : 'Subscribe'}
            </button>
          </form>
        </div>

        <div className="cyber-line mb-6" />

        <div className="flex flex-col md:flex-row items-center justify-between gap-3 font-space-mono text-[11px] text-steel-gray">
          <span>© 2026 GLOBAL DRONE SUMMIT. ALL RIGHTS RESERVED.</span>
          <span className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-drone-green animate-pulse" />
            SYSTEM STATUS: OPERATIONAL
          </span>
        </div>
      </div>
    </footer>
  );
}
