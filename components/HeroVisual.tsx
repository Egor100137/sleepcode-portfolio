"use client";
import { useEffect, useRef } from 'react';

export default function HeroVisual() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = ref.current!;
    const ctx = canvas.getContext('2d')!;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    let W = canvas.offsetWidth;
    let H = canvas.offsetHeight;
    canvas.width = W * dpr;
    canvas.height = H * dpr;
    ctx.scale(dpr, dpr);

    const particles = Array.from({ length: 180 }, () => ({
      x: Math.random() * W,
      y: Math.random() * H,
      vx: (Math.random() - 0.5) * 0.6,
      vy: (Math.random() - 0.5) * 0.6,
      r: Math.random() * 2 + 0.5
    }));
    let mouse = { x: -999, y: -999 };
    const onMove = (e: MouseEvent) => {
      const r = canvas.getBoundingClientRect();
      mouse = { x: e.clientX - r.left, y: e.clientY - r.top };
    };
    window.addEventListener('mousemove', onMove);

    let t = 0;
    let raf = 0;
    const draw = () => {
      ctx.clearRect(0, 0, W, H);
      t += 0.01;
      const cx = W / 2;
      const cy = H / 2;
      for (let i = 0; i < 14; i++) {
        const a = t + i * ((Math.PI * 2) / 14);
        const x = cx + Math.cos(a) * 160;
        const y = cy + Math.sin(a) * 70;
        const scale = 0.6 + 0.4 * Math.sin(a + Math.PI / 2);
        ctx.save();
        ctx.translate(x, y);
        ctx.rotate(Math.sin(a) * 0.4);
        ctx.globalAlpha = 0.15 + 0.25 * scale;
        const grad = ctx.createLinearGradient(-60 * scale, -30 * scale, 60 * scale, 30 * scale);
        grad.addColorStop(0, '#C8FF3D');
        grad.addColorStop(1, '#5EF2FF');
        ctx.fillStyle = grad;
        ctx.fillRect(-55 * scale, -28 * scale, 110 * scale, 56 * scale);
        ctx.restore();
      }
      for (const p of particles) {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0 || p.x > W) p.vx *= -1;
        if (p.y < 0 || p.y > H) p.vy *= -1;
        const dx = p.x - mouse.x;
        const dy = p.y - mouse.y;
        const d = Math.hypot(dx, dy);
        if (d < 100 && d > 0.01) {
          p.x += (dx / d) * 1.5;
          p.y += (dy / d) * 1.5;
        }
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(200,255,61,.7)';
        ctx.fill();
      }
      raf = requestAnimationFrame(draw);
    };
    draw();

    const onResize = () => {
      W = canvas.offsetWidth;
      H = canvas.offsetHeight;
      canvas.width = W * dpr;
      canvas.height = H * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    window.addEventListener('resize', onResize);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('resize', onResize);
    };
  }, []);

  return <canvas ref={ref} className="w-full h-full" />;
}