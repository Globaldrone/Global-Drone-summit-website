'use client';

import { useEffect, useRef, useState } from 'react';

const CYCLE_INTERVAL_MS = 9000; // explode every 8-10s (fires every 9s)
const LABELS_VISIBLE_MS = 4000; // labels shown for 4s before reassembly starts

/**
 * Drives the automatic explode -> label -> reassemble loop.
 * Renders nothing itself — it's a headless controller exposing
 * { exploded, labelsVisible } to whatever renders the drone/labels.
 *
 * Pauses entirely when the browser tab is not visible, so no work
 * happens (and no battery is drained) in background tabs.
 */
export default function DroneExplodeAnimation({ children }) {
  const [exploded, setExploded] = useState(false);
  const [labelsVisible, setLabelsVisible] = useState(false);
  const timers = useRef([]);

  useEffect(() => {
    function clearTimers() {
      timers.current.forEach((id) => clearTimeout(id));
      timers.current = [];
    }

    function runCycle() {
      setExploded(true);
      const t1 = setTimeout(() => setLabelsVisible(true), 400);
      const t2 = setTimeout(() => setLabelsVisible(false), LABELS_VISIBLE_MS);
      const t3 = setTimeout(() => setExploded(false), LABELS_VISIBLE_MS + 300);
      timers.current.push(t1, t2, t3);
    }

    let interval;
    function start() {
      runCycle();
      interval = setInterval(runCycle, CYCLE_INTERVAL_MS);
    }
    function stop() {
      if (interval) clearInterval(interval);
      clearTimers();
      setExploded(false);
      setLabelsVisible(false);
    }

    function onVisibility() {
      if (document.hidden) stop();
      else start();
    }

    start();
    document.addEventListener('visibilitychange', onVisibility);

    return () => {
      stop();
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, []);

  return children({ exploded, labelsVisible });
}
