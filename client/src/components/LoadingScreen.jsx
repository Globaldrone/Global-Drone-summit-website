'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const messages = [
  'Establishing satellite link...',
  'Calibrating radar systems...',
  'Syncing global network...',
  'Initializing drone telemetry...',
  'Mission Ready',
];

export default function LoadingScreen({ onComplete }) {
  const [progress, setProgress] = useState(0);
  const [messageIndex, setMessageIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          return 100;
        }
        const next = prev + Math.random() * 8 + 2;
        return next > 100 ? 100 : next;
      });
    }, 120);

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const idx = Math.min(
      messages.length - 1,
      Math.floor((progress / 100) * messages.length)
    );
    setMessageIndex(idx);
  }, [progress]);

  return (
    <AnimatePresence>
      <motion.div
        className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-midnight-black overflow-hidden"
        exit={{ opacity: 0, scale: 1.1 }}
        transition={{ duration: 0.8, ease: 'easeInOut' }}
      >
        {/* Background grid */}
        <div className="absolute inset-0 grid-overlay opacity-40" />

        {/* Radar rings */}
        <div className="relative w-40 h-40 mb-10">
          <div className="absolute inset-0 rounded-full border border-electric-blue/20" />
          <div className="absolute inset-4 rounded-full border border-electric-blue/30" />
          <div className="absolute inset-8 rounded-full border border-cyber-cyan/40" />
          <div className="absolute inset-0 rounded-full overflow-hidden">
            <div className="w-full h-full radar-sweep" />
          </div>
          <div className="absolute inset-0 flex items-center justify-center">
            <svg
              width="48"
              height="48"
              viewBox="0 0 24 24"
              fill="none"
              className="text-cyber-cyan drop-shadow-[0_0_8px_rgba(0,229,255,0.8)]"
            >
              <path
                d="M12 2L14 8L20 6L18 12L20 18L14 16L12 22L10 16L4 18L6 12L4 6L10 8L12 2Z"
                fill="currentColor"
              />
            </svg>
          </div>
        </div>

        <h1 className="font-orbitron text-2xl md:text-3xl font-bold tracking-widest text-white mb-2 neon-text">
          GLOBAL DRONE SUMMIT
        </h1>
        <p className="font-space-mono text-cyber-cyan text-sm tracking-[0.3em] mb-8">
          2026
        </p>

        <div className="w-64 md:w-96">
          <div className="h-[2px] w-full bg-white/10 overflow-hidden rounded-full">
            <motion.div
              className="h-full bg-gradient-to-r from-electric-blue to-cyber-cyan"
              style={{ width: `${progress}%` }}
              transition={{ ease: 'linear' }}
            />
          </div>
          <div className="flex justify-between items-center mt-3 font-space-mono text-xs text-steel-gray">
            <span>{messages[messageIndex]}</span>
            <span className="text-cyber-cyan">{Math.floor(progress)}%</span>
          </div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}
