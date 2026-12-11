import React, { useEffect, useRef } from 'react';
import { useTheme } from '../context/useTheme';

interface AmbientParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  alpha: number;
  twinklePhase: number;
  twinkleSpeed: number;
  tone: 'ivory' | 'sky' | 'amber';
}

interface LightStream {
  yRatio: number;
  speed: number;
  x: number;
  length: number;
  alpha: number;
}

/**
 * Persistent continuous atmospheric background across all sections.
 * Combines slow drifting volumetric radial light fields, subtle moving horizon light streaks,
 * and calm floating stardust on a fixed GPU-friendly canvas so scrolling never resets motion.
 */
export const AmbientBackdrop: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { theme } = useTheme();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let rafId = 0;
    let width = window.innerWidth;
    let height = window.innerHeight;
    let isTabActive = !document.hidden;

    const mouse = { x: -9999, y: -9999, active: false };
    let particles: AmbientParticle[] = [];
    let streams: LightStream[] = [];

    const initScene = () => {
      const isMobile = width < 768;
      const count = isMobile ? 42 : 88;
      particles = Array.from({ length: count }, () => {
        const toneRand = Math.random();
        const tone: AmbientParticle['tone'] =
          toneRand < 0.55 ? 'ivory' : toneRand < 0.85 ? 'sky' : 'amber';
        return {
          x: Math.random() * width,
          y: Math.random() * height,
          vx: prefersReducedMotion ? 0 : -(Math.random() * 0.24 + 0.08),
          vy: prefersReducedMotion ? 0 : (Math.random() - 0.5) * 0.12,
          size: Math.random() * 1.4 + 0.5,
          alpha: Math.random() * 0.42 + 0.16,
          twinklePhase: Math.random() * Math.PI * 2,
          twinkleSpeed: Math.random() * 0.02 + 0.008,
          tone,
        };
      });

      const streamCount = isMobile ? 3 : 5;
      streams = Array.from({ length: streamCount }, (_, idx) => ({
        yRatio: 0.16 + idx * (0.68 / streamCount),
        speed: prefersReducedMotion ? 0 : -(0.45 + idx * 0.14),
        x: Math.random() * width,
        length: Math.min(width * 0.36, 360) + Math.random() * 140,
        alpha: 0.09 + Math.random() * 0.07,
      }));
    };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      initScene();
    };

    const onMouseMove = (e: MouseEvent) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
      mouse.active = true;
    };

    const onMouseLeave = () => {
      mouse.active = false;
    };

    const onVisibility = () => {
      isTabActive = !document.hidden;
    };

    window.addEventListener('resize', resize);
    window.addEventListener('mousemove', onMouseMove, { passive: true });
    window.addEventListener('mouseleave', onMouseLeave);
    document.addEventListener('visibilitychange', onVisibility);

    resize();

    const isDark = theme === 'dark';
    let lastTime = performance.now();

    const render = (now: number) => {
      if (!isTabActive) {
        rafId = requestAnimationFrame(render);
        return;
      }

      const dt = Math.min((now - lastTime) / 16.667, 2.5);
      lastTime = now;

      ctx.clearRect(0, 0, width, height);

      // 1. Subtle continuous horizontal horizon/drift light filaments
      for (let i = 0; i < streams.length; i++) {
        const s = streams[i];
        if (!prefersReducedMotion) {
          s.x += s.speed * dt;
          if (s.x + s.length < -40) {
            s.x = width + 40;
          }
        }
        const y = s.yRatio * height;
        const grad = ctx.createLinearGradient(s.x, y, s.x + s.length, y);
        const rgb = isDark ? '126, 178, 255' : '44, 92, 168';
        grad.addColorStop(0, `rgba(${rgb}, 0)`);
        grad.addColorStop(0.5, `rgba(${rgb}, ${s.alpha})`);
        grad.addColorStop(1, `rgba(${rgb}, 0)`);
        ctx.beginPath();
        ctx.moveTo(s.x, y);
        ctx.lineTo(s.x + s.length, y);
        ctx.strokeStyle = grad;
        ctx.lineWidth = 1;
        ctx.stroke();
      }

      // 2. Gentle drifting atmospheric dust & micro-constellation links
      const connectDist = width < 768 ? 95 : 135;
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        if (!prefersReducedMotion) {
          p.x += p.vx * dt;
          p.y += p.vy * dt;
          if (p.x < -10) p.x = width + 10;
          if (p.x > width + 10) p.x = -10;
          if (p.y < -10) p.y = height + 10;
          if (p.y > height + 10) p.y = -10;

          if (mouse.active) {
            const dx = mouse.x - p.x;
            const dy = mouse.y - p.y;
            const d = Math.hypot(dx, dy);
            if (d < 170 && d > 12) {
              p.x += (dx / d) * 0.14 * dt;
              p.y += (dy / d) * 0.14 * dt;
            }
          }
        }

        p.twinklePhase += p.twinkleSpeed * dt;
        const alpha = p.alpha * (0.65 + 0.35 * Math.sin(p.twinklePhase));

        const rgb =
          p.tone === 'amber'
            ? isDark
              ? '232, 155, 108'
              : '185, 92, 54'
            : p.tone === 'sky'
            ? isDark
              ? '126, 178, 255'
              : '44, 92, 168'
            : isDark
            ? '244, 241, 234'
            : '55, 65, 81';

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${rgb}, ${alpha})`;
        ctx.fill();

        for (let j = i + 1; j < particles.length; j++) {
          const p2 = particles[j];
          const d = Math.hypot(p.x - p2.x, p.y - p2.y);
          if (d < connectDist) {
            const lineAlpha = (1 - d / connectDist) * (isDark ? 0.11 : 0.08);
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.strokeStyle = isDark
              ? `rgba(148, 185, 245, ${lineAlpha})`
              : `rgba(44, 92, 168, ${lineAlpha})`;
            ctx.lineWidth = 0.65;
            ctx.stroke();
          }
        }
      }

      rafId = requestAnimationFrame(render);
    };

    rafId = requestAnimationFrame(render);

    return () => {
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mouseleave', onMouseLeave);
      document.removeEventListener('visibilitychange', onVisibility);
      cancelAnimationFrame(rafId);
    };
  }, [theme]);

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none z-0 overflow-hidden select-none"
    >
      {/* Continuous Slowly Drifting Atmospheric Volumetric Glows */}
      <div className="animate-nebula-a absolute -top-32 left-1/4 w-[min(78vw,780px)] h-[520px] rounded-full bg-[radial-gradient(circle,rgba(126,178,255,0.16)_0%,rgba(65,108,182,0.06)_48%,transparent_75%)] blur-3xl" />
      <div className="animate-nebula-b absolute top-[38%] -right-24 w-[min(68vw,640px)] h-[460px] rounded-full bg-[radial-gradient(circle,rgba(232,155,108,0.11)_0%,rgba(126,178,255,0.06)_45%,transparent_75%)] blur-3xl" />
      <div className="animate-nebula-a absolute -bottom-32 left-1/3 w-[min(72vw,720px)] h-[440px] rounded-full bg-[radial-gradient(circle,rgba(105,158,238,0.14)_0%,transparent_72%)] blur-3xl" />

      {/* Subtle Blueprint Grid Overlay */}
      <div className="absolute inset-0 bg-grid-subtle opacity-45" />

      {/* Continuous Particle & Horizon Stream Canvas */}
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />
    </div>
  );
};
