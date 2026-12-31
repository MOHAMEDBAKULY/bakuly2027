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
  delay: number;
};

type Mode = "solid" | "scatter" | "return" | "fade";

const REST_MS = 4500;
const SCATTER_MS = 980;
const FADE_MS = 280;
const AUTO_LIMIT = 2;

function easeOutCubic(t: number) {
  return 1 - (1 - t) ** 3;
}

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
    let autoCycles = 0;
    let automatic = false;
    let font = "";
    let color = "#fafafa";
    let baseline = 0;
    let lineHeight = 22;
    let lines = [text];
    let disposed = false;

    const wrapLines = (maxWidth: number) => {
      const words = text.split(/\s+/).filter(Boolean);
      if (words.length === 0) return [text];
      const next: string[] = [];
      let line = "";
      for (const word of words) {
        const candidate = line ? `${line} ${word}` : word;
        if (!line || ctx.measureText(candidate).width <= maxWidth) line = candidate;
        else {
          next.push(line);
          line = word;
        }
      }
      if (line) next.push(line);
      return next;
    };

    const drawLines = (target: CanvasRenderingContext2D) => {
      lines.forEach((line, index) => {
        target.fillText(line, 0, baseline + pad + index * lineHeight);
      });
    };

    const drawSolid = (alpha = 1) => {
      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.font = font;
      ctx.fillStyle = color;
      ctx.textBaseline = "alphabetic";
      drawLines(ctx);
      ctx.restore();
    };

    const drawParticles = (alpha = 1) => {
      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.fillStyle = color;
      for (const p of particles) {
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    };

    const clear = () => ctx.clearRect(0, 0, width, height + pad * 2);

    const sample = () => {
      const off = document.createElement("canvas");
      off.width = Math.max(1, Math.round(width * dpr));
      off.height = Math.max(1, Math.round((height + pad * 2) * dpr));
      const octx = off.getContext("2d", { willReadFrequently: true });
      if (!octx) return;
      octx.setTransform(dpr, 0, 0, dpr, 0, 0);
      octx.imageSmoothingEnabled = true;
      octx.imageSmoothingQuality = "high";
      octx.font = font;
      octx.fillStyle = "#fff";
      octx.textBaseline = "alphabetic";
      drawLines(octx);
      const data = octx.getImageData(0, 0, off.width, off.height).data;
      const step = Math.max(2, Math.round(1.35 * dpr));
      const next: Particle[] = [];
      for (let y = 0; y < off.height; y += step) {
        for (let x = 0; x < off.width; x += step) {
          const alpha = data[(y * off.width + x) * 4 + 3];
          if (alpha < 150) continue;
          const hx = (x + 0.5) / dpr;
          const hy = (y + 0.5) / dpr;
          const phase = (x * 0.17 + y * 0.11) % (Math.PI * 2);
          next.push({
            hx,
            hy,
            x: hx,
            y: hy,
            vx: 0,
            vy: 0,
            size: Math.max(0.45, 0.42 + (alpha / 255) * 0.38),
            phase,
            delay: (phase / (Math.PI * 2)) * 160,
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
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = "high";

      const cs = getComputedStyle(wrap);
      font = `${cs.fontWeight} ${cs.fontSize} ${cs.fontFamily}`;
      color = cs.color;
      ctx.font = font;
      lines = wrapLines(width);
      lineHeight = parseFloat(cs.lineHeight) || parseFloat(cs.fontSize) * 1.375;
      const metrics = ctx.measureText(lines[0] ?? text);
      const ascent = metrics.fontBoundingBoxAscent || parseFloat(cs.fontSize) * 0.8;
      const descent = metrics.fontBoundingBoxDescent || parseFloat(cs.fontSize) * 0.2;
      const block = ascent + descent + Math.max(0, lines.length - 1) * lineHeight;
      baseline = lines.length === 1 ? (height - (ascent + descent)) / 2 + ascent : ascent;
      if (lines.length === 1 && block < height) baseline = (height - (ascent + descent)) / 2 + ascent;
      sample();
    };

    const beginScatter = (now: number, fromAuto: boolean) => {
      mode = "scatter";
      modeAt = now;
      automatic = fromAuto;
      const cx = width * 0.42;
      const cy = pad + height * 0.5;
      for (const p of particles) {
        const dx = p.hx - cx;
        const dy = p.hy - cy;
        const len = Math.hypot(dx, dy) || 1;
        const burst = 34 + (p.phase % 1) * 16;
        p.vx = (dx / len) * burst + Math.sin(p.phase) * 10;
        p.vy = (dy / len) * burst * 0.55 + Math.cos(p.phase * 1.3) * 8;
        p.x = p.hx;
        p.y = p.hy;
      }
    };

    const settled = () =>
      particles.every((p) => Math.hypot(p.hx - p.x, p.hy - p.y) < 0.28 && Math.hypot(p.vx, p.vy) < 4);

    const finishCycle = (now: number) => {
      for (const p of particles) {
        p.x = p.hx;
        p.y = p.hy;
        p.vx = 0;
        p.vy = 0;
      }
      if (automatic) autoCycles += 1;
      automatic = false;
      mode = "solid";
      restUntil = autoCycles >= AUTO_LIMIT ? Number.POSITIVE_INFINITY : now + REST_MS;
      clear();
      drawSolid();
    };

    const step = (now: number) => {
      if (!running) return;
      const dt = Math.min(0.033, last ? (now - last) / 1000 : 0.016);
      last = now;

      if (mode === "solid") {
        if (autoCycles < AUTO_LIMIT && now >= restUntil) beginScatter(now, true);
        else {
          clear();
          drawSolid();
          raf = window.requestAnimationFrame(step);
          return;
        }
      }

      if (mode === "scatter") {
        const t = Math.min(1, (now - modeAt) / SCATTER_MS);
        const drift = 1 - easeOutCubic(t) * 0.35;
        for (const p of particles) {
          p.vx += Math.sin(now * 0.0024 + p.phase) * 5 * dt;
          p.vy += Math.cos(now * 0.0021 + p.phase) * 3.5 * dt;
          p.vx *= 0.992;
          p.vy *= 0.992;
          p.x += p.vx * dt * drift;
          p.y += p.vy * dt * drift;
        }
        clear();
        const intro = Math.min(1, (now - modeAt) / 180);
        if (intro < 1) drawSolid(1 - intro);
        drawParticles(0.35 + intro * 0.65);
        if (t >= 1) {
          mode = "return";
          modeAt = now;
        }
      } else if (mode === "return") {
        const elapsed = now - modeAt;
        const damp = Math.exp(-7.2 * dt);
        for (const p of particles) {
          if (elapsed < p.delay) {
            p.x += p.vx * dt * 0.35;
            p.y += p.vy * dt * 0.35;
            p.vx *= 0.96;
            p.vy *= 0.96;
            continue;
          }
          p.vx += (p.hx - p.x) * 14 * dt;
          p.vy += (p.hy - p.y) * 14 * dt;
          p.vx *= damp;
          p.vy *= damp;
          p.x += p.vx * dt;
          p.y += p.vy * dt;
        }
        clear();
        drawParticles();
        if (elapsed > 220 && settled()) {
          mode = "fade";
          modeAt = now;
        }
      } else if (mode === "fade") {
        const t = Math.min(1, (now - modeAt) / FADE_MS);
        const eased = easeOutCubic(t);
        clear();
        drawParticles(1 - eased);
        drawSolid(eased);
        if (t >= 1) finishCycle(now);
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
      clear();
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
      clear();
      drawSolid();
      setPainted(true);
      start();
    };

    const onEnter = () => {
      if (!fineHover.matches || reduceMotion.matches) return;
      if (!hoverArmed) return;
      hoverArmed = false;
      if (mode === "solid" || mode === "return" || mode === "fade") beginScatter(performance.now(), false);
    };
    const onLeave = () => {
      hoverArmed = true;
    };

    const ro = new ResizeObserver(() => {
      const keep = mode;
      measure();
      if (reduceMotion.matches || keep === "solid") {
        clear();
        drawSolid();
      }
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
        clear();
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
    <p ref={wrapRef} className="relative break-words text-base font-medium text-fg [overflow-wrap:anywhere]">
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
