"use client";
import { useEffect, useState } from 'react';
import Typewriter from '@/components/Typewriter';

export default function WorksPage() {
  const [items, setItems] = useState<any[]>([]);
  useEffect(() => {
    fetch('/api/projects?limit=500')
      .then(r => r.json())
      .then(d => setItems(Array.isArray(d) ? d : []));
  }, []);

  return (
    <main className="min-h-screen bg-[#0B0C10] text-[#F5F5F5] p-5 md:p-12 relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(200,255,61,0.12),transparent_45%),radial-gradient(circle_at_80%_80%,rgba(94,242,255,0.08),transparent_45%)]" />

      <div className="relative max-w-7xl mx-auto">
        <a href="/"
           className="inline-flex items-center justify-center w-12 h-12 rounded-full border border-accent/50 text-accent
                      shadow-[0_0_20px_rgba(200,255,61,0.35)] hover:bg-accent hover:text-black transition-all text-xl">
          ←
        </a>

        <p className="text-xs tracking-[0.3em] uppercase text-accent mt-8">Портфолио</p>
        <h1 className="font-display text-6xl md:text-8xl mt-2 min-h-[1.2em]">
          <Typewriter text="Все работы." speed={150} />
        </h1>

        <div className="grid md:grid-cols-3 gap-6 mt-12">
          {items.map(p => (
            <article key={p.id}
                     className="border border-white/12 bg-white/[0.02] p-6 hover:border-accent transition-all hover:-translate-y-1">
              <div className="text-xs opacity-60">#{String(p.number).padStart(2, '0')} · {p.category}</div>
              <h3 className="font-display text-3xl mt-2">{p.title}</h3>
              <p className="italic opacity-70 mt-1">{p.tagline}</p>
              <div className="mt-4 text-sm">от {Number(p.price_from).toLocaleString('ru-RU')} ₽ · {p.duration}</div>
              <div className="flex gap-2 mt-5 flex-wrap">
                {p.demo_url && (
                  <a href={p.demo_url} target="_blank" rel="noreferrer"
                     className="bg-accent text-black px-4 py-2 text-xs font-bold uppercase tracking-widest">
                    Открыть
                  </a>
                )}
                <a href={`/works/${p.slug || p.id}`}
                   className="border border-white/30 px-4 py-2 text-xs font-bold uppercase tracking-widest hover:border-accent hover:text-accent">
                  Подробнее
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </main>
  );
}