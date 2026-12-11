"use client";

import { useEffect, useRef } from "react";

interface Rgb {
  r: number;
  g: number;
  b: number;
}

interface Palette {
  sky: Rgb;
  signal: Rgb;
  line: Rgb;
  paper: Rgb;
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  pullX: number;
  pullY: number;
  radius: number;
  depth: number;
  phase: number;
  hover: number;
  flash: number;
}

interface Ripple {
  x: number;
  y: number;
  radius: number;
  maxRadius: number;
  alpha: number;
}

interface SignalPulse {
  from: number;
  to: number;
  progress: number;
  speed: number;
  isAccent: boolean;
  hopsLeft: number;
}

const POINTER_RADIUS = 190;
const MAX_PULSES = 36;

function parseColor(raw: string, fallback: Rgb): Rgb {
  const value = raw.trim();
  if (value.startsWith("#")) {
    const hex = value.slice(1);
    if (hex.length === 3) {
      return {
        r: parseInt(hex[0] + hex[0], 16),
        g: parseInt(hex[1] + hex[1], 16),
        b: parseInt(hex[2] + hex[2], 16),
      };
    }
    if (hex.length >= 6) {
      return {
        r: parseInt(hex.slice(0, 2), 16),
        g: parseInt(hex.slice(2, 4), 16),
        b: parseInt(hex.slice(4, 6), 16),
      };
    }
  }
  const match = value.match(/rgba?\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)/i);
  if (match) {
    return {
      r: Number(match[1]),
      g: Number(match[2]),
      b: Number(match[3]),
    };
  }
  return fallback;
}

function rgba(c: Rgb, a: number): string {
  return `rgba(${c.r}, ${c.g}, ${c.b}, ${a})`;
}

function readPalette(): Palette {
  const styles = getComputedStyle(document.documentElement);
  return {
    sky: parseColor(styles.getPropertyValue("--sky"), { r: 21, g: 128, b: 204 }),
    signal: parseColor(styles.getPropertyValue("--signal"), { r: 184, g: 110, b: 0 }),
    line: parseColor(styles.getPropertyValue("--line"), { r: 203, g: 215, b: 224 }),
    paper: parseColor(styles.getPropertyValue("--paper"), { r: 241, g: 245, b: 248 }),
  };
}

export function AmbientBackground() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let palette = readPalette();
    let width = 0;
    let height = 0;
    let dpr = 1;

    let particles: Particle[] = [];
    let ripples: Ripple[] = [];
    let pulses: SignalPulse[] = [];
    let rafId: number | null = null;
    let lastTime = 0;
    let elapsed = 0;
    let pulseTimer = 0;
    let lastScrollY = window.scrollY;

    const pointer = {
      active: false,
      x: 0,
      y: 0,
      smoothX: 0,
      smoothY: 0,
    };

    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    let reducedMotion = motionQuery.matches;
    let isTabVisible = document.visibilityState !== "hidden";

    const getLinkDist = () => (width < 640 ? 130 : 175);

    const createParticles = () => {
      const area = width * height;
      const targetCount = width < 640
        ? Math.min(30, Math.max(16, Math.floor(area / 20000)))
        : Math.min(60, Math.max(30, Math.floor(area / 22000)));

      particles = Array.from({ length: targetCount }, (_, i) => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 18,
        vy: (Math.random() - 0.5) * 18,
        pullX: 0,
        pullY: 0,
        radius: 1.8 + (i % 3) * 0.75,
        depth: 0.4 + (i % 4) * 0.22,
        phase: Math.random() * Math.PI * 2,
        hover: 0,
        flash: 0,
      }));
    };

    const findNeighbor = (fromIdx: number, excludeIdx?: number): number | null => {
      const origin = particles[fromIdx];
      if (!origin) return null;
      const maxDist = getLinkDist() * 1.15;
      const maxDistSq = maxDist * maxDist;
      const candidates: number[] = [];

      for (let i = 0; i < particles.length; i++) {
        if (i === fromIdx || i === excludeIdx) continue;
        const dx = particles[i].x - origin.x;
        const dy = particles[i].y - origin.y;
        if (dx * dx + dy * dy <= maxDistSq) {
          candidates.push(i);
        }
      }

      if (candidates.length === 0) return null;
      return candidates[Math.floor(Math.random() * candidates.length)];
    };

    const seedPulse = (fromIdx?: number, isAccent = false, hopsLeft = 3) => {
      if (particles.length < 2 || pulses.length >= MAX_PULSES) return;
      const start = fromIdx ?? Math.floor(Math.random() * particles.length);
      const target = findNeighbor(start);
      if (target === null) return;
      particles[start].flash = Math.max(particles[start].flash, isAccent ? 0.95 : 0.6);
      pulses.push({
        from: start,
        to: target,
        progress: 0,
        speed: isAccent ? 1.15 + Math.random() * 0.35 : 0.75 + Math.random() * 0.35,
        isAccent,
        hopsLeft,
      });
    };

    const fireBurstAt = (px: number, py: number) => {
      if (reducedMotion || particles.length === 0) return;

      if (ripples.length < 8) {
        ripples.push({
          x: px,
          y: py,
          radius: 6,
          maxRadius: 190,
          alpha: 0.42,
        });
      }

      // Find up to 3 nearest nodes and fire accent pulses from them
      const ranked = particles
        .map((p, idx) => ({
          idx,
          distSq: (p.x + p.pullX - px) ** 2 + (p.y + p.pullY - py) ** 2,
        }))
        .sort((a, b) => a.distSq - b.distSq)
        .slice(0, 3);

      for (const item of ranked) {
        seedPulse(item.idx, true, 4);
      }
    };

    const draw = () => {
      if (width === 0 || height === 0) return;
      ctx.clearRect(0, 0, width, height);

      // Ambient corner washes
      const topGlow = ctx.createRadialGradient(
        width * 0.84,
        height * 0.14,
        0,
        width * 0.84,
        height * 0.14,
        Math.max(width, height) * 0.5
      );
      topGlow.addColorStop(0, rgba(palette.sky, 0.1));
      topGlow.addColorStop(1, rgba(palette.sky, 0));
      ctx.fillStyle = topGlow;
      ctx.fillRect(0, 0, width, height);

      const bottomGlow = ctx.createRadialGradient(
        width * 0.14,
        height * 0.84,
        0,
        width * 0.14,
        height * 0.84,
        Math.max(width, height) * 0.45
      );
      bottomGlow.addColorStop(0, rgba(palette.signal, 0.06));
      bottomGlow.addColorStop(1, rgba(palette.signal, 0));
      ctx.fillStyle = bottomGlow;
      ctx.fillRect(0, 0, width, height);

      // Pointer ambient aura
      if (!reducedMotion && pointer.active) {
        const aura = ctx.createRadialGradient(
          pointer.smoothX,
          pointer.smoothY,
          0,
          pointer.smoothX,
          pointer.smoothY,
          240
        );
        aura.addColorStop(0, rgba(palette.sky, 0.14));
        aura.addColorStop(0.5, rgba(palette.sky, 0.05));
        aura.addColorStop(1, rgba(palette.sky, 0));
        ctx.fillStyle = aura;
        ctx.fillRect(0, 0, width, height);
      }

      // Network connections
      const linkDist = getLinkDist();
      const linkDistSq = linkDist * linkDist;

      for (let i = 0; i < particles.length; i++) {
        const a = particles[i];
        const ax = a.x + a.pullX;
        const ay = a.y + a.pullY;

        for (let j = i + 1; j < particles.length; j++) {
          const b = particles[j];
          const bx = b.x + b.pullX;
          const by = b.y + b.pullY;
          const dx = ax - bx;
          const dy = ay - by;
          const d2 = dx * dx + dy * dy;
          if (d2 < linkDistSq) {
            const proximity = 1 - Math.sqrt(d2) / linkDist;
            const hoverBoost = Math.max(a.hover, b.hover) * 0.26;
            const flashBoost = Math.max(a.flash, b.flash) * 0.16;
            const alpha = proximity * 0.28 + hoverBoost + flashBoost;
            ctx.strokeStyle = rgba(palette.sky, Math.min(0.6, alpha));
            ctx.lineWidth = 1 + hoverBoost * 1.4;
            ctx.beginPath();
            ctx.moveTo(ax, ay);
            ctx.lineTo(bx, by);
            ctx.stroke();
          }
        }

        // Pointer magnetic connections
        if (!reducedMotion && pointer.active) {
          const dx = ax - pointer.smoothX;
          const dy = ay - pointer.smoothY;
          const d2 = dx * dx + dy * dy;
          if (d2 < POINTER_RADIUS * POINTER_RADIUS) {
            const alpha = (1 - Math.sqrt(d2) / POINTER_RADIUS) * 0.42;
            ctx.strokeStyle = rgba(palette.sky, alpha);
            ctx.lineWidth = 1.15;
            ctx.beginPath();
            ctx.moveTo(ax, ay);
            ctx.lineTo(pointer.smoothX, pointer.smoothY);
            ctx.stroke();
          }
        }
      }

      // Travelling signal pulses
      for (let i = 0; i < pulses.length; i++) {
        const p = pulses[i];
        const a = particles[p.from];
        const b = particles[p.to];
        if (!a || !b) continue;
        const px = a.x + a.pullX + (b.x + b.pullX - (a.x + a.pullX)) * p.progress;
        const py = a.y + a.pullY + (b.y + b.pullY - (a.y + a.pullY)) * p.progress;
        const color = p.isAccent ? palette.signal : palette.sky;

        const glowRadius = p.isAccent ? 10 : 8;
        const grad = ctx.createRadialGradient(px, py, 0, px, py, glowRadius);
        grad.addColorStop(0, rgba(color, 0.78));
        grad.addColorStop(0.5, rgba(color, 0.24));
        grad.addColorStop(1, rgba(color, 0));
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(px, py, glowRadius, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = rgba(color, 0.92);
        ctx.beginPath();
        ctx.arc(px, py, p.isAccent ? 2.5 : 2, 0, Math.PI * 2);
        ctx.fill();
      }

      // Nodes
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        const px = p.x + p.pullX;
        const py = p.y + p.pullY;
        const breath = 0.75 + 0.25 * Math.sin(elapsed * 1.4 + p.phase);
        const energy = Math.min(1, p.hover * 0.85 + p.flash);
        const r = p.radius + p.hover * 1.8 + p.flash * 1.4;

        if (energy > 0.05) {
          const haloRadius = r + 7 + energy * 4;
          const haloColor = p.flash > p.hover ? palette.signal : palette.sky;
          const grad = ctx.createRadialGradient(px, py, r * 0.4, px, py, haloRadius);
          grad.addColorStop(0, rgba(haloColor, 0.35 * energy));
          grad.addColorStop(1, rgba(haloColor, 0));
          ctx.fillStyle = grad;
          ctx.beginPath();
          ctx.arc(px, py, haloRadius, 0, Math.PI * 2);
          ctx.fill();
        }

        ctx.beginPath();
        ctx.arc(px, py, r, 0, Math.PI * 2);
        ctx.fillStyle = rgba(palette.paper, 0.9);
        ctx.fill();

        const ringColor = p.flash > 0.4
          ? palette.signal
          : i % 6 === 0
            ? palette.signal
            : palette.sky;
        ctx.lineWidth = 1.4 + energy * 0.7;
        ctx.strokeStyle = rgba(ringColor, Math.min(0.85, 0.34 * breath + energy * 0.48));
        ctx.stroke();
      }

      // Click/tap ripples
      for (let i = 0; i < ripples.length; i++) {
        const r = ripples[i];
        ctx.strokeStyle = rgba(palette.sky, r.alpha);
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.arc(r.x, r.y, r.radius, 0, Math.PI * 2);
        ctx.stroke();
      }
    };

    const step = (dt: number) => {
      elapsed += dt;
      pulseTimer += dt;
      if (pulseTimer >= 0.65) {
        pulseTimer = 0;
        seedPulse(undefined, Math.random() < 0.3, 3);
      }

      const scrollY = window.scrollY;
      const scrollDelta = scrollY - lastScrollY;
      lastScrollY = scrollY;

      const pointerEase = 1 - Math.exp(-10 * dt);
      const pullEase = 1 - Math.exp(-8 * dt);

      if (pointer.active) {
        pointer.smoothX += (pointer.x - pointer.smoothX) * pointerEase;
        pointer.smoothY += (pointer.y - pointer.smoothY) * pointerEase;
      }

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.x += p.vx * dt;
        p.y += p.vy * dt - scrollDelta * p.depth * 0.16;

        let targetPullX = 0;
        let targetPullY = 0;
        let targetHover = 0;

        if (pointer.active) {
          const dx = pointer.smoothX - p.x;
          const dy = pointer.smoothY - p.y;
          const dist = Math.hypot(dx, dy);
          if (dist < POINTER_RADIUS && dist > 1) {
            const strength = 1 - dist / POINTER_RADIUS;
            targetHover = strength;
            const pull = strength * strength * 18;
            targetPullX = (dx / dist) * pull;
            targetPullY = (dy / dist) * pull;
          }
        }

        p.pullX += (targetPullX - p.pullX) * pullEase;
        p.pullY += (targetPullY - p.pullY) * pullEase;
        p.hover += (targetHover - p.hover) * pullEase;
        p.flash = Math.max(0, p.flash - dt * 1.7);

        if (p.x < -14) p.x = width + 14;
        if (p.x > width + 14) p.x = -14;
        if (p.y < -14) p.y = height + 14;
        if (p.y > height + 14) p.y = -14;
      }

      const nextPulses: SignalPulse[] = [];
      for (let i = 0; i < pulses.length; i++) {
        const p = pulses[i];
        p.progress += p.speed * dt;
        if (p.progress >= 1) {
          const arrived = particles[p.to];
          if (arrived) {
            arrived.flash = Math.max(arrived.flash, p.isAccent ? 0.95 : 0.7);
            if (p.hopsLeft > 0 && nextPulses.length < MAX_PULSES) {
              const nextTarget = findNeighbor(p.to, p.from);
              if (nextTarget !== null) {
                nextPulses.push({
                  from: p.to,
                  to: nextTarget,
                  progress: 0,
                  speed: p.speed,
                  isAccent: p.isAccent,
                  hopsLeft: p.hopsLeft - 1,
                });
              }
            }
          }
        } else {
          nextPulses.push(p);
        }
      }
      pulses = nextPulses;

      const nextRipples: Ripple[] = [];
      for (let i = 0; i < ripples.length; i++) {
        const r = ripples[i];
        r.radius += 230 * dt;
        r.alpha = Math.max(0, 0.42 * (1 - r.radius / r.maxRadius));
        if (r.radius < r.maxRadius && r.alpha > 0.005) {
          nextRipples.push(r);
        }
      }
      ripples = nextRipples;
    };

    const tick = (now: number) => {
      if (reducedMotion || !isTabVisible) {
        rafId = null;
        return;
      }
      if (lastTime === 0) lastTime = now;
      const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000));
      lastTime = now;

      step(dt);
      draw();
      rafId = requestAnimationFrame(tick);
    };

    const startLoop = () => {
      if (reducedMotion || !isTabVisible || rafId !== null) return;
      lastTime = 0;
      rafId = requestAnimationFrame(tick);
    };

    const stopLoop = () => {
      if (rafId !== null) {
        cancelAnimationFrame(rafId);
        rafId = null;
      }
    };

    const resize = () => {
      // Canvas is sized with 100lvh in CSS, so its box ignores the mobile
      // URL bar showing/hiding; skip the rebuild when nothing really changed.
      const rect = canvas.getBoundingClientRect();
      const nextWidth = Math.round(rect.width) || window.innerWidth;
      const nextHeight = Math.round(rect.height) || window.innerHeight;
      const nextDpr = Math.min(window.devicePixelRatio || 1, 2);
      if (nextWidth === width && nextHeight === height && nextDpr === dpr && particles.length) return;
      width = nextWidth;
      height = nextHeight;
      dpr = nextDpr;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      createParticles();
      pulses = [];
      if (!reducedMotion) {
        seedPulse(undefined, false, 3);
        seedPulse(undefined, true, 3);
      }
      draw();
    };

    const themeObserver = new MutationObserver(() => {
      palette = readPalette();
      if (reducedMotion) {
        draw();
      }
    });
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-theme"],
    });

    const handleVisibility = () => {
      isTabVisible = document.visibilityState !== "hidden";
      if (isTabVisible) {
        startLoop();
      } else {
        stopLoop();
      }
    };

    const handleMotionChange = (e: MediaQueryListEvent) => {
      reducedMotion = e.matches;
      if (reducedMotion) {
        stopLoop();
        ripples = [];
        pulses = [];
        pointer.active = false;
        draw();
      } else {
        startLoop();
      }
    };

    const handlePointerMove = (e: PointerEvent) => {
      if (reducedMotion) return;
      if (!pointer.active) {
        pointer.smoothX = e.clientX;
        pointer.smoothY = e.clientY;
      }
      pointer.x = e.clientX;
      pointer.y = e.clientY;
      pointer.active = true;
    };

    const handlePointerDown = (e: PointerEvent) => {
      fireBurstAt(e.clientX, e.clientY);
    };

    const handlePointerUp = (e: PointerEvent) => {
      if (e.pointerType === "touch") {
        pointer.active = false;
      }
    };

    const handlePointerLeave = () => {
      pointer.active = false;
    };

    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    window.addEventListener("pointerdown", handlePointerDown, { passive: true });
    window.addEventListener("pointerup", handlePointerUp, { passive: true });
    window.addEventListener("pointercancel", handlePointerLeave, { passive: true });
    document.addEventListener("pointerleave", handlePointerLeave);
    document.addEventListener("visibilitychange", handleVisibility);
    motionQuery.addEventListener("change", handleMotionChange);

    resize();
    if (!reducedMotion) {
      startLoop();
    }

    return () => {
      stopLoop();
      themeObserver.disconnect();
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("pointerdown", handlePointerDown);
      window.removeEventListener("pointerup", handlePointerUp);
      window.removeEventListener("pointercancel", handlePointerLeave);
      document.removeEventListener("pointerleave", handlePointerLeave);
      document.removeEventListener("visibilitychange", handleVisibility);
      motionQuery.removeEventListener("change", handleMotionChange);
    };
  }, []);

  return <canvas ref={canvasRef} className="ambient-bg" aria-hidden="true" />;
}
