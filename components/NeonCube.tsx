"use client";
import { useEffect, useRef } from 'react';

export default function NeonCube() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current!;
    const ctx = canvas.getContext('2d')!;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    let W = 0, H = 0, t = 0, raf = 0;

    const resize = () => {
      const r = canvas.parentElement!.getBoundingClientRect();
      W = r.width; H = r.height;
      canvas.width = W * dpr; canvas.height = H * dpr;
      canvas.style.width = W + 'px'; canvas.style.height = H + 'px';
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener('resize', resize);

    const rot = (x: number, y: number, z: number, rx: number, ry: number) => {
      const x1 = x * Math.cos(ry) - z * Math.sin(ry);
      const z1 = x * Math.sin(ry) + z * Math.cos(ry);
      const y1 = y * Math.cos(rx) - z1 * Math.sin(rx);
      const z2 = y * Math.sin(rx) + z1 * Math.cos(rx);
      return { x: x1, y: y1, z: z2 };
    };

    const draw = () => {
      t += 0.008;
      ctx.clearRect(0, 0, W, H);
      const cx = W / 2, cy = H / 2;
      const size = Math.min(W, H) * 0.27;
      const rx = t * 0.7, ry = t * 0.95;
      const pts = [
        [-1,-1,-1],[1,-1,-1],[1,1,-1],[-1,1,-1],
        [-1,-1,1],[1,-1,1],[1,1,1],[-1,1,1]
      ].map(([x,y,z]) => {
        const r = rot(x * size, y * size, z * size, rx, ry);
        const f = 650 / (650 - r.z);
        return { x: cx + r.x * f, y: cy + r.y * f };
      });

      // Оригинальный чёрный кубик
      const edges = [[0,1],[1,2],[2,3],[3,0],[4,5],[5,6],[6,7],[7,4],[0,4],[1,5],[2,6],[3,7]];
      ctx.lineWidth = 2.2;
      ctx.strokeStyle = 'rgba(11,12,16,0.82)';
      ctx.shadowColor = 'rgba(200,255,61,0.35)';
      ctx.shadowBlur = 10;
      for (const [a,b] of edges) {
        ctx.beginPath();
        ctx.moveTo(pts[a].x, pts[a].y);
        ctx.lineTo(pts[b].x, pts[b].y);
        ctx.stroke();
      }
      ctx.shadowBlur = 0;

      const g = ctx.createRadialGradient(cx, cy, 0, cx, cy, size * 1.5);
      g.addColorStop(0, 'rgba(200,255,61,0.16)');
      g.addColorStop(1, 'rgba(200,255,61,0)');
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(cx, cy, size * 1.5, 0, Math.PI * 2);
      ctx.fill();

      raf = requestAnimationFrame(draw);
    };
    raf = requestAnimationFrame(draw);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return <canvas ref={ref} className="w-full h-[300px]" />;
}