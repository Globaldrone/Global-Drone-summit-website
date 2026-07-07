'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface LoadingScreenProps {
  onComplete: () => void;
}

export default function LoadingScreen({ onComplete }: LoadingScreenProps) {
  const [progress, setProgress] = useState(0);
  const [status, setStatus] = useState('Initializing Mission...');

  useEffect(() => {
    const statuses = [
      'Initializing Mission...',
      'Connecting Satellites...',
      'Loading Drone Systems...',
      'Establishing Secure Link...',
      'Calibrating Navigation...',
      'Mission Ready',
    ];

    const interval = setInterval(() => {
      setProgress((prev) => {
        const next = prev + Math.random() * 15 + 5;
        if (next >= 100) {
          clearInterval(interval);
          setStatus('Mission Ready');
          setTimeout(onComplete, 800);
          return 100;
        }
        const statusIndex = Math.min(
          Math.floor((next / 100) * statuses.length),
          statuses.length - 1
        );
        setStatus(statuses[statusIndex]);
        return next;
      });
    }, 400);

    return () => clearInterval(interval);
  }, [onComplete]);

  return (
    <AnimatePresence>
      <motion.div
        className="fixed inset-0 z-[9999] bg-midnight-black flex flex-col items-center justify-center"
        exit={{ opacity: 0, scale: 1.1 }}
        transition={{ duration: 0.8, ease: 'easeInOut' }}
      >
        {/* Background Grid */}
        <div className="absolute inset-0 grid-overlay opacity-30" />

        {/* Radar */}
        <div className="absolute w-[400px] h-[400px] opacity-10">
          <div className="w-full h-full rounded-full border border-electric-blue/20" />
          <div className="absolute inset-[25%] rounded-full border border-electric-blue/20" />
          <div className="absolute inset-[50%] rounded-full border border-electric-blue/20" />
          <div className="absolute inset-0 radar-sweep rounded-full" />
        </div>

        {/* Logo */}
        <motion.div
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="relative mb-12"
        >
          <div className="relative">
            <div className="w-20 h-20 border-2 border-electric-blue/50 rotate-45 flex items-center justify-center">
              <div className="w-12 h-12 border border-cyber-cyan/50 rotate-0 flex items-center justify-center">
                <div className="w-4 h-4 bg-electric-blue rotate-[-45deg]" />
              </div>
            </div>
            <div className="absolute -inset-4 border border-electric-blue/20 rotate-45 animate-pulse-glow" />
          </div>
        </motion.div>

        {/* Title */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.6 }}
          className="font-orbitron text-2xl md:text-3xl text-white mb-2 tracking-wider"
        >
          GLOBAL DRONE SUMMIT
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="font-space-mono text-electric-blue text-sm mb-12"
        >
          2026
        </motion.p>

        {/* Progress Bar */}
        <motion.div
          initial={{ opacity: 0, width: 0 }}
          animate={{ opacity: 1, width: '300px' }}
          transition={{ delay: 1, duration: 0.5 }}
          className="relative"
        >
          <div className="w-[300px] h-[2px] bg-white/10 relative overflow-hidden">
            <motion.div
              className="absolute inset-y-0 left-0 bg-gradient-to-r from-electric-blue to-cyber-cyan"
              style={{ width: `${progress}%` }}
              transition={{ duration: 0.3 }}
            />
          </div>

          {/* Progress Text */}
          <div className="flex justify-between mt-3">
            <span className="font-space-mono text-xs text-steel-gray">{status}</span>
            <span className="font-space-mono text-xs text-electric-blue">
              {Math.round(progress)}%
            </span>
          </div>
        </motion.div>

        {/* Status Indicators */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          className="absolute bottom-12 left-1/2 -translate-x-1/2 flex gap-8"
        >
          {['SYS', 'NAV', 'COM', 'SEC'].map((label, i) => (
            <div key={label} className="flex items-center gap-2">
              <div
                className={`w-2 h-2 rounded-full ${
                  progress > (i + 1) * 20 ? 'bg-drone-green' : 'bg-white/20'
                } transition-colors duration-500`}
              />
              <span className="font-space-mono text-[10px] text-steel-gray">{label}</span>
            </div>
          ))}
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
