'use client';

import { useMemo } from 'react';

/**
 * Lightweight CSS-driven ambient layer for the hero: tiny stars, drifting
 * blue dust, and a couple of diagonal light streaks. Kept separate from
 * the sitewide ParticleField so the hero can tune density independently
 * without affecting other sections.
 */
export default function HeroParticles() {
  const stars = useMemo(() => {
    return Array.from({ length: 60 }, (_, i) => ({
      id: i,
      left: Math.random() * 100,
      top: Math.random() * 100,
      size: Math.random() * 1.5 + 0.5,
      delay: Math.random() * 5,
      duration: Math.random() * 3 + 2,
    }));
  }, []);

  const dust = useMemo(() => {
    return Array.from({ length: 22 }, (_, i) => ({
      id: i,
      left: Math.random() * 100,
      top: Math.random() * 100,
      size: Math.random() * 3 + 1.5,
      delay: Math.random() * 8,
      duration: Math.random() * 8 + 6,
    }));
  }, []);

  return (
    <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
      {stars.map((s) => (
        <div
          key={`star-${s.id}`}
          className="absolute rounded-full bg-white"
          style={{
            left: `${s.left}%`,
            top: `${s.top}%`,
            width: `${s.size}px`,
            height: `${s.size}px`,
            opacity: 0.6,
            animation: `twinkle ${s.duration}s ease-in-out infinite`,
            animationDelay: `${s.delay}s`,
          }}
        />
      ))}

      {dust.map((d) => (
        <div
          key={`dust-${d.id}`}
          className="absolute rounded-full bg-electric-blue/30"
          style={{
            left: `${d.left}%`,
            top: `${d.top}%`,
            width: `${d.size}px`,
            height: `${d.size}px`,
            animation: `float ${d.duration}s ease-in-out infinite`,
            animationDelay: `${d.delay}s`,
            boxShadow: '0 0 6px rgba(0, 139, 255, 0.5)',
          }}
        />
      ))}

      {/* Diagonal light streaks */}
      <div
        className="absolute top-1/4 -left-1/4 w-1/2 h-px bg-gradient-to-r from-transparent via-cyber-cyan/40 to-transparent animate-[streak_7s_ease-in-out_infinite]"
        style={{ '--streak-rotate': '20deg' }}
      />
      <div
        className="absolute top-2/3 -left-1/3 w-1/2 h-px bg-gradient-to-r from-transparent via-electric-blue/30 to-transparent animate-[streak_9s_ease-in-out_infinite]"
        style={{ '--streak-rotate': '-15deg', animationDelay: '2s' }}
      />
    </div>
  );
}
