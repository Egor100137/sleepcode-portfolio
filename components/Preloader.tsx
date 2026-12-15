"use client";
import { useEffect, useState } from 'react';

export default function Preloader({ onDone }: { onDone: () => void }) {
  const [p, setP] = useState(0);
  useEffect(() => {
    let v = 0;
    const id = setInterval(() => {
      v += Math.random() * 8 + 3;
      if (v >= 100) { v = 100; clearInterval(id); setTimeout(onDone, 350); }
      setP(Math.floor(v));
    }, 70);
    return () => clearInterval(id);
  }, [onDone]);
  return (
    <div className="fixed inset-0 z-[100] bg-[#07080a] flex items-center justify-center">
      <div className="text-center">
        <div className="font-display text-[15vw] md:text-[12vw] leading-none font-bold tracking-tight">ЗАГРУЗКА</div>
        <div className="mt-6 inline-block border border-white/20 px-8 py-4 rotate-[-2deg]">
          <span className="font-display italic text-5xl">{p}%</span>
        </div>
        <div className="mt-4 font-hand text-2xl text-white/60">Sleep$Code · S&C</div>
      </div>
    </div>
  );
}