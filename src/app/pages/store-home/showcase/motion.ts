/*
 * Copyright (c) 2026 IANEL Technologies. All rights reserved.
 * Designed and developed by IANEL Technologies.
 */
// Plain maths and types shared by the showcase and the 3D stage. Kept apart from stage.ts so the page can use
// them without loading three.js, which is fetched only when the 3D scene starts (showcase.ts > start()).

/** Where and how a unit is drawn this frame. Angles in degrees, lengths in CSS px. */
export interface UnitState {
  /** Centre on screen. */
  x: number;
  y: number;
  /** Drawn height of the whole unit (frame included). */
  h: number;
  rx: number;
  ry: number;
  /** Lean, clockwise positive. */
  rz: number;
  /** Depth: negative moves away from the camera. */
  z: number;
  /** Opacity 0..1. */
  op: number;
  /** How far the leaf / sash is open, 0..1. */
  open: number;
  /** Contact shadow strength 0..1. */
  shadow: number;
}

export const restState = (): UnitState => ({ x: 0, y: 0, h: 0, rx: 0, ry: 0, rz: 0, z: 0, op: 0, open: 0, shadow: 1 });

/** Text drawn on the inside face of a unit (the "interior" side people see when it turns around). */
export interface InteriorLabel {
  range: string;
  model: string;
  rows: [string, string][];
  points: string[];
}

/* ---------- maths ---------- */

export const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
export const easeInOut = (t: number) => -(Math.cos(Math.PI * clamp(t)) - 1) / 2;
export const easeOut = (t: number) => 1 - Math.pow(1 - clamp(t), 3);
/** cubic-bezier(x1, y1, x2, y2) as a function of t, like CSS. */
export function bezier(x1: number, y1: number, x2: number, y2: number): (t: number) => number {
  const cx = 3 * x1,
    bx = 3 * (x2 - x1) - cx,
    ax = 1 - cx - bx;
  const cy = 3 * y1,
    by = 3 * (y2 - y1) - cy,
    ay = 1 - cy - by;
  const sx = (t: number) => ((ax * t + bx) * t + cx) * t;
  const sy = (t: number) => ((ay * t + by) * t + cy) * t;
  const dx = (t: number) => (3 * ax * t + 2 * bx) * t + cx;
  return (x: number) => {
    x = clamp(x);
    let t = x;
    for (let i = 0; i < 6; i++) {
      const e = sx(t) - x;
      const d = dx(t);
      if (Math.abs(e) < 1e-5 || Math.abs(d) < 1e-6) break;
      t -= e / d;
    }
    return sy(clamp(t));
  };
}
