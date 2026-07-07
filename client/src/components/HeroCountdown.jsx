'use client';

import { useState, useEffect } from 'react';

// Single source of truth for the event date. Update this constant only —
// the countdown recalculates automatically from it.
export const EVENT_DATE = new Date('2026-11-30T09:00:00');

function getTimeLeft() {
  const now = new Date();
  const diff = Math.max(0, EVENT_DATE.getTime() - now.getTime());
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);
  return { days, hours, minutes, seconds };
}

export default function HeroCountdown() {
  const [time, setTime] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    setTime(getTimeLeft());

    let interval;
    const tick = () => setTime(getTimeLeft());

    // Pause the ticking interval when the tab is not visible to save
    // CPU/battery, resume immediately when it becomes visible again.
    const start = () => {
      tick();
      interval = setInterval(tick, 1000);
    };
    const stop = () => {
      if (interval) clearInterval(interval);
    };
    const onVisibility = () => {
      if (document.hidden) stop();
      else start();
    };

    start();
    document.addEventListener('visibilitychange', onVisibility);
    return () => {
      stop();
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, []);

  const units = [
    { label: 'Days', value: time.days },
    { label: 'Hours', value: time.hours },
    { label: 'Minutes', value: time.minutes },
    { label: 'Seconds', value: time.seconds },
  ];

  return (
    <div className="flex gap-3 md:gap-5">
      {units.map((unit, index) => (
        <div
          key={unit.label}
          className="glass-card hud-corner flex flex-col items-center justify-center w-16 md:w-20 h-16 md:h-20 rounded-sm relative overflow-hidden"
          style={{
            animationDelay: `${index * 100}ms`
          }}
        >
          {/* Animated border glow */}
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-cyber-cyan/20 to-transparent opacity-0 hover:opacity-100 transition-opacity duration-300" />
          
          <span className="font-space-mono text-xl md:text-2xl font-bold text-cyber-cyan relative z-10">
            {mounted ? String(unit.value).padStart(2, '0') : '00'}
          </span>
          <span className="font-rajdhani text-[10px] uppercase tracking-widest text-steel-gray relative z-10">
            {unit.label}
          </span>
        </div>
      ))}
    </div>
  );
}
