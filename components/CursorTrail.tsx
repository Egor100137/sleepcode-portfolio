"use client";
import { useEffect, useRef } from 'react';

export default function CursorTrail() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = ref.current!;
    const ctx = canvas.getContext('2d')!;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    let W = window.innerWidth, H = window.innerHeight;
    canvas.width = W * dpr; canvas.height = H * dpr;
    canvas.style.width = W + 'px'; canvas.style.height = H + 'px';
    ctx.scale(dpr, dpr);

    type Blob = { x: number; y: number; r: number; a: number; c: string };
    const blobs: Blob[] = [];

    const onMove = (e: MouseEvent) => {
      if (Math.random() < 0.5) {
        blobs.push({
          x: e.clientX, y: e.clientY,
          r: 18 + Math.random() * 22,
          a: 0.32,
          c: Math.random() < 0.5 ? '200,255,61' : '255,255,255'
        });
        if (blobs.length > 45) blobs.shift();
      }
    };
    const onResize = () => {
      W = window.innerWidth; H = window.innerHeight;
      canvas.width = W * dpr; canvas.height = H * dpr;
      canvas.style.width = W + 'px'; canvas.style.height = H + 'px';
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    window.addEventListener('mousemove', onMove);
    window.addEventListener('resize', onResize);

    let raf = 0;
    const draw = () => {
      ctx.clearRect(0, 0, W, H);
      for (let i = blobs.length - 1; i >= 0; i--) {
        const b = blobs[i];
        b.r += 0.9;
        b.a -= 0.008;
        if (b.a <= 0) { blobs.splice(i, 1); continue; }
        const g = ctx.createRadialGradient(b.x, b.y, 0, b.x, b.y, b.r);
        g.addColorStop(0, `rgba(${b.c},${b.a})`);
        g.addColorStop(1, `rgba(${b.c},0)`);
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(b.x, b.y, b.r, 0, Math.PI * 2);
        ctx.fill();
      }
      raf = requestAnimationFrame(draw);
    };
    draw();
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('resize', onResize);
    };
  }, []);
  return <canvas ref={ref} className="fixed inset-0 z-40 pointer-events-none opacity-70" />;
}