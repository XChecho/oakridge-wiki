'use client';

import { useState, useSyncExternalStore } from 'react';

const MOTION = '(prefers-reduced-motion: reduce)';

function subscribeMotion(onChange: () => void): () => void {
  const mq = window.matchMedia(MOTION);
  mq.addEventListener('change', onChange);
  return () => mq.removeEventListener('change', onChange);
}

const readMotion = () => window.matchMedia(MOTION).matches;

/** Reproducción de animaciones: con movimiento reducido arranca en pausa, pero se puede activar. */
export function usePlayback(): [boolean, () => void] {
  const reduced = useSyncExternalStore(subscribeMotion, readMotion, () => false);
  const [choice, setChoice] = useState<boolean | null>(null);
  const playing = choice ?? !reduced;
  return [playing, () => setChoice(!playing)];
}
