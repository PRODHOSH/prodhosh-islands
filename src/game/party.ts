import { Vector3 } from 'three';
import { V, reduced, sim, snd, ui, w } from './state';
import { setTime } from './weather';

/** Bursts of paper, dust and light. */
export const PAPER: [number, number, number][] = [
  [1, 0.35, 0.12],
  [1, 0.8, 0.35],
  [0.96, 0.92, 0.82],
  [0.3, 0.66, 0.64],
  [0.95, 0.55, 0.62],
];

export const puff = (
  x: number,
  y: number,
  z: number,
  n: number,
  sp: number,
  c: [number, number, number],
  size: number,
  life = 0.7,
) => {
  for (let i = 0; i < n; i++)
    w.sparks.emit(
      x + (Math.random() - 0.5) * 1.6,
      y + Math.random() * 0.5,
      z + (Math.random() - 0.5) * 1.6,
      (Math.random() - 0.5) * sp,
      Math.random() * sp * 0.45,
      (Math.random() - 0.5) * sp,
      c,
      life * (0.7 + Math.random() * 0.6),
      size,
      1,
    );
};

export const confetti = (p: Vector3) => {
  if (reduced) return;
  for (let i = 0; i < 130; i++) {
    const a = Math.random() * 6.28,
      k = 3 + Math.random() * 13;
    w.sparks.emit(
      p.x + Math.cos(a) * 3,
      p.y - 1,
      p.z + Math.sin(a) * 3,
      Math.cos(a) * k,
      11 + Math.random() * 13,
      Math.sin(a) * k,
      PAPER[i % 5],
      2.6,
      0.38 + Math.random() * 0.3,
      9,
    );
  }
};

export const firework = (p: Vector3) => {
  const c = [
    [1, 0.35, 0.12],
    [1, 0.75, 0.3],
    [0.95, 0.5, 0.58],
    [0.4, 0.8, 0.78],
    [1, 0.95, 0.82],
  ] as [number, number, number][];
  const a = Math.floor(Math.random() * 5);
  w.sparks.burst(p, 90, 30, c[a], 1.9, 1.7, 7);
  w.sparks.burst(p, 40, 15, c[(a + 2) % 5], 1.5, 1.4, 7);
  snd.bang();
};

export const festival = () => {
  setTime('night');
  ui.ticket('Full stamp book', 'The whole harbour is celebrating');
  for (let i = 0; i < 26; i++)
    setTimeout(() => {
      const a = Math.random() * 6.28,
        d = 60 + Math.random() * 90;
      firework(V(sim.pos.x + Math.sin(a) * d, 60 + Math.random() * 50, sim.pos.z + Math.cos(a) * d));
    }, i * 420);
};
