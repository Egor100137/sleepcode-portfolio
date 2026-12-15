"use client";
import { useEffect, useRef, useState } from 'react';

export default function Typewriter({
  text,
  speed = 70,
  className = "",
  startDelay = 120
}: {
  text: string;
  speed?: number;
  className?: string;
  startDelay?: number;
}) {
  const [out, setOut] = useState("");
  const ref = useRef<HTMLSpanElement>(null);
  const started = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    let timer: any;
    let cancelled = false;

    const run = () => {
      if (started.current) return;
      started.current = true;

      const step = (i: number) => {
        if (cancelled) return;
        if (i > text.length) return;
        setOut(text.slice(0, i));

        const ch = text[i - 1] || "";
        let delay = speed;
        // Естественные паузы как у человека
        if (ch === " " || ch === ",") delay += 45;
        if (ch === "." || ch === "!" || ch === "?") delay += 160;
        // Небольшой разброс скорости
        delay += Math.floor(Math.random() * 24) - 8;

        timer = setTimeout(() => step(i + 1), Math.max(18, delay));
      };

      timer = setTimeout(() => step(1), startDelay);
    };

    const io = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          run();
          io.disconnect();
        }
      },
      { threshold: 0.15 }
    );

    io.observe(el);
    return () => {
      cancelled = true;
      clearTimeout(timer);
      io.disconnect();
    };
  }, [text, speed, startDelay]);

  return (
    <span ref={ref} className={className}>
      {out || "\u00A0"}
      <span className="inline-block w-[2px] h-[0.85em] bg-[#C8FF3D] ml-1.5 align-middle animate-pulse" />
    </span>
  );
}