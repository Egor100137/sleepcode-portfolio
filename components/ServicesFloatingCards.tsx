"use client";
import { useEffect, useRef, useState } from "react";

type Theme = "cyan" | "lime" | "white";
type CardDef = {
  id: string; title: string; sub: string; theme: Theme;
  angle: number; radiusMul: number; width: number;
  rot: number; z: number; depth: number; phase: number;
};

const THEMES: Record<Theme, { border: string; bg: string; glow: string; title: string; sub: string }> = {
  cyan:  { border: "rgba(45, 212, 191, 0.72)", bg: "rgba(16, 82, 80, 0.38)", glow: "rgba(45, 212, 191, 0.30)", title: "#67e8f9", sub: "rgba(255,255,255,0.58)" },
  lime:  { border: "rgba(190, 242, 58, 0.68)", bg: "rgba(88, 116, 16, 0.36)", glow: "rgba(200, 255, 61, 0.26)", title: "#c8ff3d", sub: "rgba(255,255,255,0.58)" },
  white: { border: "rgba(255, 255, 255, 0.55)", bg: "rgba(255, 255, 255, 0.12)", glow: "rgba(255, 255, 255, 0.18)", title: "#f3f4f6", sub: "rgba(255,255,255,0.58)" },
};

const CARDS: CardDef[] = [
  { id: "multi", title: "МНОГОСТРАНИЧНИК", sub: "сайт",       theme: "cyan",  angle: 0.00, radiusMul: 1.05, width: 190, rot: -4, z: 5, depth: 1.10, phase: 0.2 },
  { id: "land",  title: "ЛЕНДИНГ",         sub: "сайт",       theme: "lime",  angle: 0.78, radiusMul: 0.90, width: 165, rot: -7, z: 4, depth: 0.85, phase: 1.4 },
  { id: "shop",  title: "МАГАЗИН",         sub: "каталог",    theme: "cyan",  angle: 1.57, radiusMul: 1.08, width: 175, rot: 5,  z: 3, depth: 1.05, phase: 2.6 },
  { id: "visit", title: "ВИЗИТКА",         sub: "сайт",       theme: "white", angle: 2.35, radiusMul: 0.88, width: 165, rot: -6, z: 4, depth: 0.90, phase: 3.1 },
  { id: "vk",    title: "ОФОРМЛЕНИЕ ВК",   sub: "упаковка",   theme: "white", angle: 3.14, radiusMul: 1.00, width: 175, rot: 3,  z: 6, depth: 1.15, phase: 4.2 },
  { id: "bot",   title: "TELEGRAM-БОТ",    sub: "заявки",     theme: "lime",  angle: 3.92, radiusMul: 1.06, width: 172, rot: -4, z: 3, depth: 0.90, phase: 5.0 },
  { id: "cat",   title: "КАТАЛОГ",         sub: "магазин",    theme: "cyan",  angle: 4.71, radiusMul: 0.92, width: 165, rot: 6,  z: 2, depth: 0.80, phase: 5.8 },
  { id: "auto",  title: "АВТОМАТИЗАЦИЯ",   sub: "интеграция", theme: "lime",  angle: 5.50, radiusMul: 1.02, width: 185, rot: 5,  z: 2, depth: 0.85, phase: 6.4 },
];

export default function ServicesFloatingCards({ className = "relative w-full h-[400px]" }: { className?: string }) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [hovered, setHovered] = useState<number | null>(null);

  useEffect(() => {
    const wrap = wrapRef.current;
    if (!wrap) return;
    let raf = 0, t = 0, tx = 0, ty = 0, cxM = 0, cyM = 0, sc = 0;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const onMove = (e: MouseEvent) => {
      const r = wrap.getBoundingClientRect();
      tx = Math.max(-1, Math.min(1, ((e.clientX - r.left) / Math.max(1, r.width)) * 2 - 1));
      ty = Math.max(-1, Math.min(1, ((e.clientY - r.top) / Math.max(1, r.height)) * 2 - 1));
    };
    const onLeave = () => { tx = 0; ty = 0; };
    wrap.addEventListener("mousemove", onMove);
    wrap.addEventListener("mouseleave", onLeave);

    const tick = () => {
      t += reduced ? 0 : 0.016;
      cxM += (tx - cxM) * 0.08;
      cyM += (ty - cyM) * 0.08;

      const W = wrap.clientWidth || 520;
      const H = wrap.clientHeight || 400;
      const cx = W * 0.5;
      const cy = H * 0.5;

      const rect = wrap.getBoundingClientRect();
      const vh = window.innerHeight || 800;
      const raw = Math.max(0, Math.min(1, -rect.top / (vh * 0.55)));
      sc += ((reduced ? 0 : raw) - sc) * 0.05;

      const baseR = Math.min(W * 0.27, H * 0.30, 135);
      const speed = 0.38;

      CARDS.forEach((c, i) => {
        const el = cardRefs.current[i];
        if (!el) return;
        const isHover = hovered === i;
        const orb = c.angle + t * speed;
        const ringR = baseR * c.radiusMul;
        const dz = Math.sin(orb);
        const persp = 0.84 + 0.22 * dz;

        let x = cx + Math.cos(orb) * ringR * persp + cxM * c.depth * 12;
        let y = cy + Math.sin(orb) * ringR * 0.55 + Math.sin(t * 1.1 + c.phase) * 4 + cyM * c.depth * 8;

        const outAng = c.angle * 1.25 + 0.4;
        const outDist = 220 + (i % 3) * 80;
        x += Math.cos(outAng) * outDist * sc;
        y += Math.sin(outAng) * outDist * 0.72 * sc;

        const rz = c.rot + (reduced ? 0 : Math.sin(t * 0.6 + c.phase) * 2.2) + (i % 2 ? -1 : 1) * 55 * sc;
        const ry = reduced ? 0 : Math.cos(orb) * 18 + cxM * 8 + (i % 2 ? -35 : 35) * sc;
        const rx = reduced ? 0 : Math.sin(orb) * 12 + cyM * 6;

        const scale = (isHover ? 1.07 : 1) * persp * (1 - sc * 0.2);
        el.style.left = "0px";
        el.style.top = "0px";
        el.style.width = `${c.width}px`;
        el.style.zIndex = String(isHover ? 40 : Math.round(c.z + (dz + 1) * 2));
        el.style.opacity = (1 - sc * 0.45).toFixed(3);
        el.style.transform = `translate3d(${(x - c.width / 2).toFixed(1)}px, ${(y - c.width * 0.32).toFixed(1)}px, 0) rotateZ(${rz.toFixed(1)}deg) rotateY(${ry.toFixed(1)}deg) rotateX(${rx.toFixed(1)}deg) scale(${scale.toFixed(3)})`;
      });

      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      wrap.removeEventListener("mousemove", onMove);
      wrap.removeEventListener("mouseleave", onLeave);
    };
  }, [hovered]);

  return (
    <div ref={wrapRef} className={`${className} select-none overflow-visible bg-transparent`} style={{ perspective: "1000px" }}>
      {CARDS.map((c, i) => {
        const th = THEMES[c.theme];
        return (
          <div key={c.id} ref={(el) => { cardRefs.current[i] = el; }}
            onMouseEnter={() => setHovered(i)} onMouseLeave={() => setHovered(null)}
            style={{
              background: th.bg, border: `1px solid ${th.border}`,
              boxShadow: `0 0 26px ${th.glow}, inset 0 0 20px ${th.glow}`,
              backdropFilter: "blur(4px)", WebkitBackdropFilter: "blur(4px)",
              transformStyle: "preserve-3d",
              transition: "box-shadow 0.25s ease, border-color 0.25s ease",
            }}
            className="absolute aspect-[16/10] flex flex-col items-center justify-center px-2 text-center cursor-pointer will-change-transform rounded-[2px]"
          >
            <span className="font-bold uppercase tracking-wider leading-tight"
              style={{ color: th.title, fontSize: "clamp(10px, 0.95vw, 13px)", textShadow: `0 0 14px ${th.glow}` }}>
              {c.title}
            </span>
            <span className="mt-0.5 normal-case" style={{ color: th.sub, fontSize: "clamp(8px, 0.72vw, 10px)" }}>
              {c.sub}
            </span>
          </div>
        );
      })}
    </div>
  );
}