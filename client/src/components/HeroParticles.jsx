'use client';

import { useMemo } from 'react';

/**
 * Premium ambient particle layer for the hero section.
 * Creates a cinematic space/tech atmosphere with:
 * - Twinkling stars
 * - Floating cyan dust particles
 * - Subtle light streaks
 * 
 * Designed to enhance, not distract from the main content.
 */
export default function HeroParticles() {
  // Subtle twinkling stars
  const stars = useMemo(() => {
    return Array.from({ length: 50 }, (_, i) => ({
      id: i,
      left: Math.random() * 100,
      top: Math.random() * 100,
      size: Math.random() * 1.2 + 0.4,
      delay: Math.random() * 5,
      duration: Math.random() * 3 + 2,
    }));
  }, []);

  // Floating dust particles
  const dust = useMemo(() => {
    return Array.from({ length: 15 }, (_, i) => ({
      id: i,
      left: Math.random() * 100,
      top: Math.random() * 100,
      size: Math.random() * 2.5 + 1,
      delay: Math.random() * 10,
      duration: Math.random() * 12 + 8,
    }));
  }, []);

  return (
    <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
      {/* Stars */}
      {stars.map((s) => (
        <div
          key={`star-${s.id}`}
          className="absolute rounded-full bg-white"
          style={{
            left: `${s.left}%`,
            top: `${s.top}%`,
            width: `${s.size}px`,
            height: `${s.size}px`,
            opacity: 0.5,
            animation: `twinkle ${s.duration}s ease-in-out infinite`,
            animationDelay: `${s.delay}s`,
          }}
        />
      ))}

      {/* Floating dust */}
      {dust.map((d) => (
        <div
          key={`dust-${d.id}`}
          className="absolute rounded-full"
          style={{
            left: `${d.left}%`,
            top: `${d.top}%`,
            width: `${d.size}px`,
            height: `${d.size}px`,
            background: 'rgba(0, 229, 255, 0.3)',
            animation: `float ${d.duration}s ease-in-out infinite`,
            animationDelay: `${d.delay}s`,
            boxShadow: '0 0 8px rgba(0, 229, 255, 0.4)',
          }}
        />
      ))}

      {/* Subtle diagonal light streaks */}
      <div
        className="absolute top-1/4 -left-1/4 w-1/2 h-px bg-gradient-to-r from-transparent via-cyber-cyan/20 to-transparent"
        style={{
          animation: 'streak 12s ease-in-out infinite',
          transform: 'rotate(15deg)',
        }}
      />
      <div
        className="absolute top-2/3 -left-1/3 w-1/2 h-px bg-gradient-to-r from-transparent via-electric-blue/15 to-transparent"
        style={{
          animation: 'streak 16s ease-in-out infinite',
          animationDelay: '4s',
          transform: 'rotate(-10deg)',
        }}
      />
    </div>
  );
}