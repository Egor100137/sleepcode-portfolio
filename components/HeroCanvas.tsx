"use client";
import { useEffect, useRef } from 'react';

export default function HeroCanvas() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current!;
    const ctx = canvas.getContext('2d')!;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    let W = 0, H = 0, t = 0, raf = 0;
    let mx = -999, my = -999;

    type P = { nx: number; ny: number; rx: number; ry: number; s: number; a: number; white: boolean };
    let points: P[] = [];
    let stars: { x: number; y: number; r: number; a: number; vx: number; vy: number }[] = [];

    const build = () => {
      const off = document.createElement('canvas');
      off.width = 800;
      off.height = 500;
      const c = off.getContext('2d')!;

      c.clearRect(0, 0, 800, 500);
      c.fillStyle = '#fff';
      c.textAlign = 'center';
      c.textBaseline = 'middle';
      c.font = 'bold 230px Georgia, serif';
      c.fillText('S&C', 400, 250);

      const img = c.getImageData(0, 0, 800, 500).data;
      const arr: P[] = [];
      for (let y = 0; y < 500; y += 4) {
        for (let x = 0; x < 800; x += 4) {
          const a = img[(y * 800 + x) * 4 + 3];
          if (a > 120) {
            arr.push({
              nx: (x - 400) / 400,
              ny: ((y - 250) / 250) * 1.45,
              rx: 0, ry: 0,
              s: 1.5 + Math.random() * 1.7,
              a: 0.62 + Math.random() * 0.38,
              white: Math.random() < 0.16
            });
          }
        }
      }
      points = arr;

      stars = Array.from({ length: 160 }, () => ({
        x: Math.random(), y: Math.random(),
        r: Math.random() * 1.2 + 0.3,
        a: Math.random() * 0.35 + 0.05,
        vx: (Math.random() - 0.5) * 0.00025,
        vy: (Math.random() - 0.5) * 0.00025
      }));
    };

    const layout = () => {
      for (const p of points) {
        const ang = Math.random() * Math.PI * 2;
        const rad = Math.random() * Math.max(W, H) * 0.9 + 120;
        p.rx = W / 2 + Math.cos(ang) * rad;
        p.ry = H / 2 + Math.sin(ang) * rad;
      }
    };

    const resize = () => {
      const r = canvas.parentElement!.getBoundingClientRect();
      W = r.width; H = r.height;
      canvas.width = W * dpr; canvas.height = H * dpr;
      canvas.style.width = W + 'px'; canvas.style.height = H + 'px';
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (!points.length) build();
      layout();
    };

    const onMove = (e: MouseEvent) => {
      const r = canvas.getBoundingClientRect();
      mx = e.clientX - r.left;
      my = e.clientY - r.top;
    };
    window.addEventListener('mousemove', onMove);
    window.addEventListener('resize', resize);

    const draw = () => {
      t += 0.016;
      const progress = Math.min(1, Math.max(0, window.scrollY / (window.innerHeight * 0.85)));
      ctx.clearRect(0, 0, W, H);

      ctx.globalCompositeOperation = 'lighter';
      for (const s of stars) {
        s.x += s.vx; s.y += s.vy;
        if (s.x < 0) s.x = 1; if (s.x > 1) s.x = 0;
        if (s.y < 0) s.y = 1; if (s.y > 1) s.y = 0;
        ctx.beginPath();
        ctx.arc(s.x * W, s.y * H, s.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255,255,255,${s.a})`;
        ctx.fill();
      }

      const cx = W * 0.72;
      const cy = H * 0.5;
      const sc = Math.min(W * 0.46, 440); // БОЛЬШЕ, чем было
      const ang = t * 0.55; // медленное вращение вокруг вертикальной оси
      const e = progress * progress * (3 - 2 * progress);

      for (const p of points) {
        // Вращение вокруг вертикальной оси + лёгкое покачивание
        const rx = p.nx * Math.cos(ang);
        const rz = p.nx * Math.sin(ang);
        const persp = 1 + rz * 0.55; // эффект 3D-перспективы
        const bob = Math.sin(t * 1.2 + p.ny * 6) * 3;

        let bx = cx + rx * sc * persp;
        let by = cy + p.ny * sc * 0.62 * persp + bob;

        // При скролле разлетаются
        let tx = bx + (p.rx - bx) * e;
        let ty = by + (p.ry - by) * e;

        // Реакция на мышь
        const dx = tx - mx, dy = ty - my;
        const d2 = dx * dx + dy * dy;
        if (d2 < 140 * 140 && d2 > 1) {
          const d = Math.sqrt(d2);
          const f = (1 - d / 140) * (1 - e) * 18;
          tx += (dx / d) * f; ty += (dy / d) * f;
        }

        const alpha = p.a * (1 - e * 0.85) * (0.65 + 0.35 * Math.max(0, persp));
        if (alpha <= 0.01) continue;
        const size = p.s * (0.7 + 0.5 * Math.max(0, persp));
        ctx.beginPath();
        ctx.arc(tx, ty, size, 0, Math.PI * 2);
        ctx.fillStyle = p.white ? `rgba(255,255,255,${alpha})` : `rgba(200,255,61,${alpha})`;
        ctx.fill();
      }

      ctx.globalCompositeOperation = 'source-over';
      raf = requestAnimationFrame(draw);
    };

    resize();
    raf = requestAnimationFrame(draw);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return <canvas ref={ref} className="absolute inset-0 w-full h-full pointer-events-none" />;
}