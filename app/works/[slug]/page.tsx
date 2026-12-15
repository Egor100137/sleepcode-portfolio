"use client";
import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';

export default function WorkDetailPage() {
  const params = useParams<{ slug: string }>();
  const [items, setItems] = useState<any[]>([]);

  useEffect(() => {
    fetch('/api/projects?limit=500')
      .then(r => r.json())
      .then(d => setItems(Array.isArray(d) ? d : []));
  }, []);

  const slug = decodeURIComponent(String(params?.slug || ''));
  const p = items.find(x => String(x.slug) === slug || String(x.id) === slug);

  if (!p) {
    return (
      <main className="min-h-screen bg-[#0B0C10] text-white p-8 flex items-center justify-center">
        <div className="text-center">
          <div className="text-xl opacity-60">Загрузка или работа не найдена...</div>
          <a href="/works" className="inline-block mt-4 text-accent underline">← Все работы</a>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#0B0C10] text-[#F5F5F5] p-5 md:p-12">
      <div className="max-w-5xl mx-auto">
        <a href="/works" className="text-accent underline text-sm">← Все работы</a>
        <p className="text-xs uppercase tracking-[0.3em] text-accent mt-6">
          #{String(p.number).padStart(2, '0')} · {p.category}
        </p>
        <h1 className="font-display text-5xl md:text-7xl mt-2">{p.title}</h1>
        <p className="font-display italic text-2xl mt-3 opacity-80">{p.tagline}</p>

        {p.images?.[0] && (
          <div className="mt-8 border border-white/15 overflow-hidden bg-black">
            <img src={p.images[0]} alt={p.title} className="w-full object-cover" />
          </div>
        )}

        <p className="mt-8 opacity-75 leading-relaxed max-w-2xl">{p.description}</p>

        <div className="flex flex-wrap gap-2 mt-6">
          {p.tags?.map((t: string) => (
            <span key={t} className="text-xs border border-white/20 px-2.5 py-1">+ {t}</span>
          ))}
        </div>

        <div className="flex gap-8 mt-8">
          <div>
            <div className="text-xs uppercase opacity-50">Цена от</div>
            <div className="font-display text-3xl text-accent">{Number(p.price_from).toLocaleString('ru-RU')} ₽</div>
          </div>
          <div>
            <div className="text-xs uppercase opacity-50">Срок</div>
            <div className="font-display text-3xl">{p.duration}</div>
          </div>
        </div>

        <div className="flex gap-3 mt-10 flex-wrap">
          {p.demo_url && (
            <a href={p.demo_url} target="_blank" rel="noreferrer"
               className="bg-accent text-black px-7 py-3.5 text-xs font-bold uppercase tracking-widest">
              Открыть сайт
            </a>
          )}
          <a href="https://t.me/Sleepcode_ai" target="_blank" rel="noreferrer"
             className="border border-white/30 px-7 py-3.5 text-xs font-bold uppercase tracking-widest hover:border-accent hover:text-accent">
            Заказать похожий
          </a>
        </div>
      </div>
    </main>
  );
}