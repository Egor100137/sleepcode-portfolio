"use client";
import { useEffect, useMemo, useState } from 'react';
import Typewriter from '@/components/Typewriter';

const CATEGORIES = [
  { key: 'all', label: 'Все работы' },
  { key: 'landing', label: 'Лендинги' },
  { key: 'multipage', label: 'Многостраничные' },
  { key: 'shop', label: 'Магазины / каталоги' },
  { key: 'bot', label: 'Telegram-боты' },
  { key: 'vk', label: 'Оформление ВК / ТГ' },
  { key: 'auto', label: 'Автоматизация' }
];

function matchCategory(cat: string, key: string) {
  const c = (cat || '').toLowerCase();
  if (key === 'all') return true;
  if (key === 'landing') return c.includes('лендинг') || c.includes('визитк');
  if (key === 'multipage') return c.includes('многостранич');
  if (key === 'shop') return c.includes('магазин') || c.includes('каталог');
  if (key === 'bot') return c.includes('бот');
  if (key === 'vk') return c.includes('оформлен') || c.includes('вк') || c.includes('сообществ');
  if (key === 'auto') return c.includes('автоматиз');
  return c.includes(key);
}

export default function WorksPage() {
  const [items, setItems] = useState<any[]>([]);
  const [active, setActive] = useState('all');

  useEffect(() => {
    fetch('/api/projects?limit=1000')
      .then(r => r.json())
      .then(d => setItems(Array.isArray(d) ? d : []));
  }, []);

  const counts = useMemo(() => {
    const map: Record<string, number> = { all: items.length };
    for (const c of CATEGORIES) {
      if (c.key === 'all') continue;
      map[c.key] = items.filter(p => matchCategory(p.category, c.key)).length;
    }
    return map;
  }, [items]);

  const filtered = useMemo(
    () => items.filter(p => matchCategory(p.category, active)),
    [items, active]
  );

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

        {/* Категории */}
        <div className="flex flex-wrap gap-2 mt-8">
          {CATEGORIES.map(c => {
            const isActive = active === c.key;
            return (
              <button
                key={c.key}
                onClick={() => setActive(c.key)}
                className={`px-4 py-2 text-xs uppercase tracking-widest border transition-all rounded-full ${
                  isActive
                    ? 'border-accent bg-accent text-black font-bold shadow-[0_0_18px_rgba(200,255,61,0.45)]'
                    : 'border-white/20 hover:border-accent hover:text-accent'
                }`}
              >
                {c.label} {counts[c.key] > 0 && <span className="opacity-60">({counts[c.key]})</span>}
              </button>
            );
          })}
        </div>

        {/* Список работ */}
        {filtered.length === 0 ? (
          <div className="mt-16 text-center border border-white/10 p-12">
            <p className="opacity-60">В этой категории пока нет работ.</p>
            <button onClick={() => setActive('all')} className="mt-4 text-accent underline text-sm">
              Показать все работы
            </button>
          </div>
        ) : (
          <div className="grid md:grid-cols-3 gap-6 mt-10">
            {filtered.map(p => (
              <article key={p.id}
                       className="border border-white/12 bg-white/[0.02] p-6 hover:border-accent transition-all hover:-translate-y-1 rounded-xl flex flex-col">
                <div className="text-xs opacity-60">#{String(p.number).padStart(2, '0')} · {p.category}</div>
                <h3 className="font-display text-3xl mt-2">{p.title}</h3>
                <p className="italic opacity-70 mt-1 flex-1">{p.tagline}</p>

                {p.images?.[0] && (
                  <div className="mt-4 aspect-[16/10] overflow-hidden border border-white/10 bg-black">
                    <img src={p.images[0]} alt={p.title} className="w-full h-full object-cover object-top" />
                  </div>
                )}

                <div className="mt-4 text-sm">от {Number(p.price_from).toLocaleString('ru-RU')} ₽ · {p.duration}</div>

                <div className="flex gap-2 mt-5 flex-wrap">
                  {p.demo_url && (
                    <a href={p.demo_url} target="_blank" rel="noreferrer"
                       className="bg-accent text-black px-4 py-2 text-xs font-bold uppercase tracking-widest rounded-full">
                      Открыть
                    </a>
                  )}
                  <a href={`/works/${p.slug || p.id}`}
                     className="border border-white/30 px-4 py-2 text-xs font-bold uppercase tracking-widest hover:border-accent hover:text-accent rounded-full">
                    Подробнее
                  </a>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}