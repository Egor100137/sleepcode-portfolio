"use client";
import { useEffect, useState } from 'react';
import Typewriter from './Typewriter';

export default function Works() {
  const [items, setItems] = useState<any[]>([]);
  useEffect(() => {
    fetch('/api/projects?featured=1&limit=6')
      .then(r => r.json())
      .then(d => setItems(Array.isArray(d) ? d : []));
  }, []);

  return (
    <section id="works" className="bg-[#F2EFE9] text-[#0B0C10] py-24 px-5 md:px-8 select-none">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-end justify-between gap-6 mb-12">
          <div>
            <p className="text-xs tracking-[0.3em] uppercase opacity-60">Избранные работы</p>
            <h2 className="font-display text-6xl md:text-8xl mt-2">
              <Typewriter text="Работы." speed={150} />
            </h2>
          </div>
          <a href="/works"
             className="border border-black/30 px-5 py-3 text-sm hover:bg-black hover:text-[#C8FF3D] transition-colors">
            Все работы →
          </a>
        </div>

        <div className="space-y-20">
          {items.map((p, idx) => (
            <article key={p.id} className="grid md:grid-cols-2 gap-8 border-t border-black/15 pt-8 items-center">
              <div className={idx % 2 === 1 ? 'md:order-2' : ''}>
                <div className="relative aspect-[16/10] overflow-hidden border border-black/15 bg-[#0b0c10] shadow-2xl group">
                  <div className="h-6 bg-[#1c1e24] flex items-center gap-1.5 px-3">
                    <span className="w-2 h-2 rounded-full bg-red-400" />
                    <span className="w-2 h-2 rounded-full bg-yellow-400" />
                    <span className="w-2 h-2 rounded-full bg-green-400" />
                  </div>
                  {p.images?.[0] ? (
                    <img
                      src={p.images[0]}
                      alt={p.title}
                      draggable={false}
                      onContextMenu={e => e.preventDefault()}
                      className="w-full h-[calc(100%-1.5rem)] object-cover object-top pointer-events-none select-none"
                    />
                  ) : (
                    <div className="w-full h-[calc(100%-1.5rem)] flex items-center justify-center text-white/50 text-sm">
                      Скрин работы
                    </div>
                  )}
                  <div className="absolute inset-0 pointer-events-none flex items-center justify-center opacity-15 overflow-hidden">
                    <span className="font-display text-4xl md:text-5xl -rotate-12 whitespace-nowrap text-white">
                      Sleep$Code · S&C
                    </span>
                  </div>
                </div>
              </div>

              <div className={idx % 2 === 1 ? 'md:order-1' : ''}>
                <p className="text-xs tracking-widest uppercase opacity-60">
                  #{String(p.number).padStart(2, '0')} · {p.category}
                </p>
                <h3 className="font-display text-4xl md:text-6xl mt-2">{p.title}</h3>
                <p className="font-display italic text-xl mt-2 opacity-80">{p.tagline}</p>
                <p className="mt-4 opacity-70 leading-relaxed">{p.description}</p>

                <div className="flex flex-wrap gap-2 mt-5">
                  {p.tags?.map((t: string) => (
                    <span key={t} className="text-xs border border-black/20 px-2 py-1">+ {t}</span>
                  ))}
                </div>

                <div className="flex gap-8 mt-6 text-sm">
                  <div>
                    <span className="opacity-50 block text-xs">ЦЕНА ОТ</span>
                    <b className="text-2xl">{Number(p.price_from).toLocaleString('ru-RU')} ₽</b>
                  </div>
                  <div>
                    <span className="opacity-50 block text-xs">СРОК</span>
                    <b className="text-2xl">{p.duration}</b>
                  </div>
                </div>

                <div className="flex gap-3 mt-7 flex-wrap">
                  {p.demo_url && (
                    <a href={p.demo_url} target="_blank" rel="noreferrer"
                       className="px-6 py-3 text-xs font-bold uppercase tracking-widest border border-black bg-black text-[#C8FF3D]
                                  shadow-[0_0_24px_rgba(200,255,61,0.45)] hover:bg-[#C8FF3D] hover:text-black transition-all">
                      ОТКРЫТЬ САЙТ
                    </a>
                  )}
                  <a href={`/works/${p.slug || p.id}`}
                     className="px-6 py-3 text-xs font-bold uppercase tracking-widest border border-black/40 hover:border-black hover:bg-black hover:text-[#C8FF3D] transition-all">
                    ВЫБРАТЬ
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}