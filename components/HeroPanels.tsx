"use client";
import { useEffect, useRef } from 'react';

const PANELS = [
  { t: 'ЛЕНДИНГ', s: 'сайт', x: -280, y: -90, z: -80, w: 220, h: 140, c: '#C8FF3D' },
  { t: 'МАГАЗИН', s: 'каталог', x: 260, y: -120, z: 40, w: 220, h: 140, c: '#5EF2FF' },
  { t: 'TELEGRAM-БОТ', s: 'заявки', x: 250, y: 130, z: -60, w: 230, h: 140, c: '#C8FF3D' },
  { t: 'ОФОРМЛЕНИЕ ВК', s: 'упаковка', x: -260, y: 140, z: 60, w: 220, h: 130, c: '#FFFFFF' },
  { t: 'МНОГОСТРАНИЧНИК', s: 'сайт', x: -60, y: -230, z: 120, w: 250, h: 140, c: '#5EF2FF' },
  { t: 'АВТОМАТИЗАЦИЯ', s: 'интеграция', x: 60, y: 230, z: 100, w: 230, h: 130, c: '#C8FF3D' },
  { t: 'ВИЗИТКА', s: 'сайт', x: -340, y: 30, z: 150, w: 190, h: 120, c: '#FFFFFF' },
  { t: 'КАТАЛОГ', s: 'магазин', x: 350, y: 30, z: 160, w: 200, h: 130, c: '#5EF2FF' }
];

function rot(x: number, y: number, z: number, rx: number, ry: number) {
  const x1 = x * Math.cos(ry) - z * Math.sin(ry);
  const z1 = x * Math.sin(ry) + z * Math.cos(ry);
  const y1 = y * Math.cos(rx) - z1 * Math.sin(rx);
  const z2 = y * Math.sin(rx) + z1 * Math.cos(rx);
  return { x: x1, y: y1, z: z2 };
}

function hexToRgb(hex: string) {
  const h = hex.replace('#', '');
  return [parseInt(h.slice(0, 2), 16), parseInt(h.slice(2, 4), 16), parseInt(h.slice(4, 6), 16)];
}

export default function HeroPanels() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = ref.current!;
    const ctx = canvas.getContext('2d')!;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    let W = 0, H = 0, t = 0, raf = 0, mx = 0, my = 0;

    const resize = () => {
      const r = canvas.parentElement!.getBoundingClientRect();
      W = r.width; H = r.height;
      canvas.width = W * dpr; canvas.height = H * dpr;
      canvas.style.width = W + 'px'; canvas.style.height = H + 'px';
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    const onMove = (e: MouseEvent) => {
      const r = canvas.getBoundingClientRect();
      mx = (e.clientX - (r.left + r.width / 2)) / r.width;
      my = (e.clientY - (r.top + r.height / 2)) / r.height;
    };
    window.addEventListener('mousemove', onMove);
    window.addEventListener('resize', resize);

    const draw = () => {
      t += 0.008;
      const progress = Math.min(1, Math.max(0, window.scrollY / (window.innerHeight * 0.85)));
      ctx.clearRect(0, 0, W, H);

      const camZ = 750;
      const ry = t * 0.9 + mx * 0.6;
      const rx = -0.15 + my * 0.4 + progress * 0.6;
      const expand = 1 + progress * 2.4;

      const project = (x: number, y: number, z: number) => {
        const d = camZ - z;
        const f = camZ / Math.max(d, 120);
        return { x: W * 0.72 + x * f, y: H * 0.5 + y * f, f };
      };

      const items = PANELS.map(p => {
        const ex = p.x * expand, ey = p.y * expand, ez = p.z * expand - progress * 220;
        const c = rot(ex, ey, ez, rx, ry);
        return { ...p, ox: ex, oy: ey, oz: ez, cx: c.x, cy: c.y, cz: c.z };
      }).sort((a, b) => a.cz - b.cz);

      for (const p of items) {
        const corners = [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([sx, sy]) => {
          const lx = p.ox + sx * p.w / 2;
          const ly = p.oy + sy * p.h / 2;
          const r = rot(lx, ly, p.oz, rx, ry);
          return project(r.x, r.y, r.z);
        });
        const center = project(p.cx, p.cy, p.cz);
        const alpha = (1 - progress * 0.75) * Math.max(0.18, Math.min(1, center.f * 0.85));
        const [r1, g1, b1] = hexToRgb(p.c);

        ctx.beginPath();
        ctx.moveTo(corners[0].x, corners[0].y);
        for (let i = 1; i < 4; i++) ctx.lineTo(corners[i].x, corners[i].y);
        ctx.closePath();

        const grad = ctx.createLinearGradient(corners[0].x, corners[0].y, corners[2].x, corners[2].y);
        grad.addColorStop(0, `rgba(${r1},${g1},${b1},${0.24 * alpha})`);
        grad.addColorStop(1, `rgba(${r1},${g1},${b1},${0.06 * alpha})`);
        ctx.fillStyle = grad;
        ctx.fill();
        ctx.strokeStyle = `rgba(${r1},${g1},${b1},${0.55 * alpha})`;
        ctx.lineWidth = 1.2;
        ctx.stroke();

        const fs = Math.max(9, Math.min(22, 15 * center.f));
        ctx.fillStyle = `rgba(${r1},${g1},${b1},${alpha})`;
        ctx.font = `bold ${fs}px Inter, sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(p.t, center.x, center.y - fs * 0.45);
        ctx.fillStyle = `rgba(255,255,255,${0.55 * alpha})`;
        ctx.font = `${fs * 0.7}px Inter, sans-serif`;
        ctx.fillText(p.s, center.x, center.y + fs * 0.65);
      }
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