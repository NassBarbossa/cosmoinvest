import { useEffect } from 'react';
import confetti from 'canvas-confetti';

const spaceColors = ['#a78bfa', '#38bdf8', '#f472b6', '#facc15', '#4ade80', '#fb923c'];

export function fireConfetti() {
  const count = 200;
  const defaults = {
    origin: { y: 0.7 },
    colors: spaceColors,
    zIndex: 9999,
  };

  confetti({
    ...defaults,
    particleCount: Math.floor(count * 0.25),
    spread: 26,
    startVelocity: 55,
  });

  confetti({
    ...defaults,
    particleCount: Math.floor(count * 0.2),
    spread: 60,
  });

  confetti({
    ...defaults,
    particleCount: Math.floor(count * 0.35),
    spread: 100,
    decay: 0.91,
    scalar: 0.8,
  });

  confetti({
    ...defaults,
    particleCount: Math.floor(count * 0.1),
    spread: 120,
    startVelocity: 25,
    decay: 0.92,
    scalar: 1.2,
  });

  confetti({
    ...defaults,
    particleCount: Math.floor(count * 0.1),
    spread: 120,
    startVelocity: 45,
  });
}

export default function Confetti({ trigger }) {
  useEffect(() => {
    if (trigger) {
      fireConfetti();
    }
  }, [trigger]);

  return null;
}
