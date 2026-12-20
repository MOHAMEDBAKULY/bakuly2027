"use client";

import { useEffect, useRef, useState } from "react";

type Particle = {
  hx: number;
  hy: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  phase: number;
};

type Mode = "solid" | "scatter" | "return";

const REST_MS = 4500;
const SCATTER_MS = 720;

/** Code-drawn particle dissolve for the positioning line. The real text stays in the DOM. */
export function ParticleText({ text }: { text: string }) {
  const wrapRef = useRef<HTMLParagraphElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [painted, setPainted] = useState(false);

  useEffect(() => {
    const wrap = wrapRef.current;
    const canvas = canvasRef.current;
    if (!wrap || !canvas) return;
    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const fineHover = window.matchMedia("(hover: hover) and (pointer: fine)");

    let width = 0;
    let height = 0;
    let pad = 28;
    let dpr = 1;
    let particles: Particle[] = [];
    let mode: Mode = "solid";
    let modeAt = 0;
    let restUntil = 0;
    let raf = 0;
    let last = 0;
    let running = false;
    let visible = true;
    let hoverArmed = true;
    let font = "";
    let color = "#fafafa";
    let baseline = 0;
    let disposed = false;

    const drawSolid = () => {
      ctx.clearRect(0, 0, width, height + pad * 2);
      ctx.font = font;
      ctx.fillStyle = color;
      ctx.textBaseline = "alphabetic";
      ctx.fillText(text, 0, baseline + pad);
    };

    const drawParticles = () => {
      ctx.clearRect(0, 0, width, height + pad * 2);
      ctx.fillStyle = color;
      for (const p of particles) {
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const sample = () => {
      const off = document.createElement("canvas");
      off.width = Math.max(1, Math.round(width * dpr));
      off.height = Math.max(1, Math.round((height + pad * 2) * dpr));
      const octx = off.getContext("2d", { willReadFrequently: true });
      if (!octx) return;
      octx.setTransform(dpr, 0, 0, dpr, 0, 0);
      octx.font = font;
      octx.fillStyle = "#fff";
      octx.textBaseline = "alphabetic";
      octx.fillText(text, 0, baseline + pad);
      const data = octx.getImageData(0, 0, off.width, off.height).data;
      const step = Math.max(2, Math.round(1.5 * dpr));
      const next: Particle[] = [];
      for (let y = 0; y < off.height; y += step) {
        for (let x = 0; x < off.width; x += step) {
          const alpha = data[(y * off.width + x) * 4 + 3];
          if (alpha < 140) continue;
          const hx = (x + 0.5) / dpr;
          const hy = (y + 0.5) / dpr;
          next.push({
            hx,
            hy,
            x: hx,
            y: hy,
            vx: 0,
            vy: 0,
            size: 0.55 + (alpha / 255) * 0.35,
            phase: (x * 0.17 + y * 0.11) % (Math.PI * 2),
          });
        }
      }
      particles = next;
    };

    const measure = () => {
      const rect = wrap.getBoundingClientRect();
      width = Math.max(1, rect.width);
      height = Math.max(1, rect.height);
      dpr = Math.min(2, window.devicePixelRatio || 1);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round((height + pad * 2) * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height + pad * 2}px`;
      canvas.style.top = `${-pad}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const cs = getComputedStyle(wrap);
      font = `${cs.fontWeight} ${cs.fontSize} ${cs.fontFamily}`;
      color = cs.color;
      ctx.font = font;
      const metrics = ctx.measureText(text);
      const ascent = metrics.fontBoundingBoxAscent || parseFloat(cs.fontSize) * 0.8;
      const descent = metrics.fontBoundingBoxDescent || parseFloat(cs.fontSize) * 0.2;
      baseline = (height - (ascent + descent)) / 2 + ascent;
      sample();
    };

    const beginScatter = (now: number) => {
      mode = "scatter";
      modeAt = now;
      const cx = width * 0.42;
      const cy = height * 0.5;
      for (const p of particles) {
        const dx = p.hx - cx;
        const dy = p.hy - cy;
        const len = Math.hypot(dx, dy) || 1;
        const burst = 78 + (p.phase % 1) * 36;
        p.vx = (dx / len) * burst + Math.sin(p.phase) * 22;
        p.vy = (dy / len) * burst * 0.7 + Math.cos(p.phase * 1.3) * 18;
        p.x = p.hx;
        p.y = p.hy;
      }
    };

    const settled = () =>
      particles.every((p) => Math.hypot(p.hx - p.x, p.hy - p.y) < 0.35 && Math.hypot(p.vx, p.vy) < 0.35);

    const step = (now: number) => {
      if (!running) return;
      const dt = Math.min(0.033, last ? (now - last) / 1000 : 0.016);
      last = now;
      if (mode === "solid") {
        if (now >= restUntil) beginScatter(now);
        else {
          drawSolid();
          raf = window.requestAnimationFrame(step);
          return;
        }
      }

      if (mode === "scatter") {
        const t = now - modeAt;
        for (const p of particles) {
          p.vx += Math.sin(now * 0.004 + p.phase) * 8 * dt;
          p.vy += Math.cos(now * 0.0035 + p.phase) * 6 * dt;
          p.vx *= 0.985;
          p.vy *= 0.985;
          p.x += p.vx * dt;
          p.y += p.vy * dt;
        }
        if (t >= SCATTER_MS) {
          mode = "return";
          modeAt = now;
        }
        drawParticles();
      } else if (mode === "return") {
        for (const p of particles) {
          p.vx += (p.hx - p.x) * 0.16;
          p.vy += (p.hy - p.y) * 0.16;
          p.vx *= 0.74;
          p.vy *= 0.74;
          p.x += p.vx;
          p.y += p.vy;
        }
        if (settled()) {
          for (const p of particles) {
            p.x = p.hx;
            p.y = p.hy;
            p.vx = 0;
            p.vy = 0;
          }
          mode = "solid";
          restUntil = now + REST_MS;
          drawSolid();
        } else {
          drawParticles();
        }
      }

      raf = window.requestAnimationFrame(step);
    };

    const start = () => {
      if (running || reduceMotion.matches || document.hidden || !visible || disposed) return;
      running = true;
      last = 0;
      if (mode === "solid" && restUntil === 0) restUntil = performance.now() + REST_MS;
      raf = window.requestAnimationFrame(step);
    };

    const stop = () => {
      running = false;
      if (raf) window.cancelAnimationFrame(raf);
      raf = 0;
    };

    const showStatic = () => {
      stop();
      mode = "solid";
      measure();
      drawSolid();
      setPainted(true);
    };

    const boot = async () => {
      try {
        await document.fonts.ready;
      } catch {
        /* Font loading failure still leaves the DOM text visible until canvas paint. */
      }
      if (disposed) return;
      measure();
      if (reduceMotion.matches) {
        showStatic();
        return;
      }
      drawSolid();
      setPainted(true);
      start();
    };

    const onEnter = () => {
      if (!fineHover.matches || reduceMotion.matches) return;
      if (!hoverArmed) return;
      hoverArmed = false;
      if (mode === "solid") beginScatter(performance.now());
      else if (mode === "return") beginScatter(performance.now());
    };
    const onLeave = () => {
      hoverArmed = true;
    };

    const ro = new ResizeObserver(() => {
      const keep = mode;
      measure();
      if (reduceMotion.matches || keep === "solid") drawSolid();
    });
    ro.observe(wrap);

    const io = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
        if (!visible) stop();
        else if (reduceMotion.matches) showStatic();
        else start();
      },
      { threshold: 0.2 },
    );
    io.observe(wrap);

    const onVis = () => {
      if (document.hidden) stop();
      else if (reduceMotion.matches) showStatic();
      else start();
    };
    const onReduce = () => {
      if (reduceMotion.matches) showStatic();
      else {
        drawSolid();
        setPainted(true);
        start();
      }
    };

    wrap.addEventListener("pointerenter", onEnter);
    wrap.addEventListener("pointerleave", onLeave);
    document.addEventListener("visibilitychange", onVis);
    reduceMotion.addEventListener("change", onReduce);
    void boot();

    return () => {
      disposed = true;
      stop();
      ro.disconnect();
      io.disconnect();
      wrap.removeEventListener("pointerenter", onEnter);
      wrap.removeEventListener("pointerleave", onLeave);
      document.removeEventListener("visibilitychange", onVis);
      reduceMotion.removeEventListener("change", onReduce);
    };
  }, [text]);

  return (
    <p ref={wrapRef} className="relative text-base font-medium text-fg">
      <span className={painted ? "text-transparent" : undefined}>{text}</span>
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        width={1}
        height={1}
        className="pointer-events-none absolute left-0 w-full"
        style={{ top: -28, height: "calc(100% + 56px)" }}
      />
    </p>
  );
}
