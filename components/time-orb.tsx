"use client";

import { useEffect, useRef } from "react";

const COUNT = 1200;
const GOLDEN = Math.PI * (3 - Math.sqrt(5));

type Particle = {
  x: number;
  y: number;
  z: number;
  px: number;
  py: number;
  hx: number;
  hy: number;
  rz: number;
  vx: number;
  vy: number;
};

function fibonacciSphere(count: number): Particle[] {
  const pts: Particle[] = [];
  for (let i = 0; i < count; i++) {
    const y = 1 - (i / (count - 1)) * 2;
    const r = Math.sqrt(Math.max(0, 1 - y * y));
    const theta = GOLDEN * i;
    pts.push({ x: Math.cos(theta) * r, y, z: Math.sin(theta) * r, px: 0, py: 0, hx: 0, hy: 0, rz: 0, vx: 0, vy: 0 });
  }
  return pts;
}

function mix(a: number, b: number, t: number) {
  return a + (b - a) * t;
}

function orbColor(t: number): [number, number, number] {
  const stops: [number, number, number][] = [
    [34, 230, 240],
    [59, 130, 246],
    [139, 92, 246],
    [236, 72, 153],
    [232, 28, 255],
  ];
  const scaled = Math.min(0.999, Math.max(0, t)) * (stops.length - 1);
  const i = Math.floor(scaled);
  const f = scaled - i;
  const a = stops[i];
  const b = stops[i + 1];
  return [mix(a[0], b[0], f), mix(a[1], b[1], f), mix(a[2], b[2], f)];
}

/** Procedural dotted orb for the Nairobi time card. Decorative only. */
export function TimeOrb() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const wrap = wrapRef.current;
    const canvas = canvasRef.current;
    if (!wrap || !canvas) return;
    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    const particles = fibonacciSphere(COUNT);
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const fineHover = window.matchMedia("(hover: hover) and (pointer: fine)");

    let width = 0;
    let height = 0;
    let dpr = 1;
    let raf = 0;
    let running = false;
    let visible = true;
    let time = 0;
    let last = 0;
    let pointerX = 0;
    let pointerY = 0;
    let pointerActive = false;
    let seeded = false;

    const resize = () => {
      const rect = wrap.getBoundingClientRect();
      width = Math.max(1, rect.width);
      height = Math.max(1, rect.height);
      dpr = Math.min(2, window.devicePixelRatio || 1);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const project = (t: number) => {
      const cx = width * 0.52;
      const cy = height * 0.54;
      const radius = Math.min(width, height) * 0.46;
      const rotY = t * 0.18;
      const rotX = 0.38 + Math.sin(t * 0.23) * 0.05;
      const cosY = Math.cos(rotY);
      const sinY = Math.sin(rotY);
      const cosX = Math.cos(rotX);
      const sinX = Math.sin(rotX);

      for (const p of particles) {
        const wave =
          0.09 * Math.sin(p.x * 3.1 + t * 0.9) * Math.cos(p.y * 4.2 - t * 0.7) +
          0.045 * Math.sin(p.z * 5.4 + t * 1.15) +
          0.03 * Math.cos((p.x + p.z) * 6.2 - t * 0.55);
        const rr = 1 + wave;
        let x = p.x * rr;
        let y = p.y * rr;
        let z = p.z * rr;
        const xz = x * cosY - z * sinY;
        z = x * sinY + z * cosY;
        x = xz;
        const yz = y * cosX - z * sinX;
        z = y * sinX + z * cosX;
        y = yz;
        const persp = 2.35 / (2.35 - z);
        p.rz = z;
        p.hx = cx + x * persp * radius;
        p.hy = cy + y * persp * radius;
        if (!seeded) {
          p.px = p.hx;
          p.py = p.hy;
        }
      }
      seeded = true;
    };

    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      const order = particles.slice().sort((a, b) => a.rz - b.rz);
      for (const p of order) {
        const depth = (p.rz + 1.2) / 2.4;
        const size = Math.max(0.45, 0.7 + depth * 1.55);
        const alpha = Math.min(1, Math.max(0.18, 0.22 + depth * 0.78));
        const [r, g, b] = orbColor((p.py / Math.max(1, height) + (1 - depth) * 0.08));
        ctx.beginPath();
        ctx.fillStyle = `rgba(${r | 0},${g | 0},${b | 0},${alpha})`;
        ctx.arc(p.px, p.py, size, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const step = (now: number) => {
      if (!running) return;
      const dt = Math.min(0.033, last ? (now - last) / 1000 : 0.016);
      last = now;
      time += dt;
      project(time);

      const hoverOk = fineHover.matches && pointerActive;
      for (const p of particles) {
        if (hoverOk) {
          const dx = p.px - pointerX;
          const dy = p.py - pointerY;
          const dist = Math.hypot(dx, dy) || 0.001;
          const reach = Math.min(width, height) * 0.48;
          if (dist < reach) {
            const force = (1 - dist / reach) ** 1.05 * 52;
            p.vx += (dx / dist) * force * dt * 60;
            p.vy += (dy / dist) * force * dt * 60;
          }
        }
        const spring = hoverOk ? 0.08 : 0.14;
        p.vx += (p.hx - p.px) * spring;
        p.vy += (p.hy - p.py) * spring;
        p.vx *= 0.78;
        p.vy *= 0.78;
        p.px += p.vx;
        p.py += p.vy;
      }

      draw();
      raf = window.requestAnimationFrame(step);
    };

    const start = () => {
      if (running || reduceMotion.matches || document.hidden || !visible) return;
      running = true;
      last = 0;
      raf = window.requestAnimationFrame(step);
    };

    const stop = () => {
      running = false;
      if (raf) window.cancelAnimationFrame(raf);
      raf = 0;
    };

    const paintStatic = () => {
      stop();
      project(0.8);
      for (const p of particles) {
        p.px = p.hx;
        p.py = p.hy;
        p.vx = 0;
        p.vy = 0;
      }
      draw();
    };

    const onPointer = (e: PointerEvent) => {
      if (!fineHover.matches || reduceMotion.matches) return;
      const rect = canvas.getBoundingClientRect();
      pointerX = e.clientX - rect.left;
      pointerY = e.clientY - rect.top;
      pointerActive = true;
    };
    const onLeave = () => {
      pointerActive = false;
    };

    resize();
    if (reduceMotion.matches) paintStatic();
    else {
      project(0);
      draw();
      start();
    }

    const ro = new ResizeObserver(() => {
      resize();
      if (reduceMotion.matches) paintStatic();
    });
    ro.observe(wrap);

    const io = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
        if (!visible) stop();
        else if (reduceMotion.matches) paintStatic();
        else start();
      },
      { threshold: 0.05 },
    );
    io.observe(wrap);

    const onVis = () => {
      if (document.hidden) stop();
      else if (reduceMotion.matches) paintStatic();
      else start();
    };
    const onReduce = () => {
      if (reduceMotion.matches) paintStatic();
      else start();
    };

    wrap.addEventListener("pointermove", onPointer);
    wrap.addEventListener("pointerleave", onLeave);
    document.addEventListener("visibilitychange", onVis);
    reduceMotion.addEventListener("change", onReduce);

    return () => {
      stop();
      ro.disconnect();
      io.disconnect();
      wrap.removeEventListener("pointermove", onPointer);
      wrap.removeEventListener("pointerleave", onLeave);
      document.removeEventListener("visibilitychange", onVis);
      reduceMotion.removeEventListener("change", onReduce);
    };
  }, []);

  return (
    <div ref={wrapRef} className="absolute inset-0 overflow-hidden rounded-2xl" aria-hidden="true">
      <canvas ref={canvasRef} width={640} height={360} className="absolute inset-0 h-full w-full" />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_42%,rgb(10_10_11_/_0.55)_100%)]" />
    </div>
  );
}
