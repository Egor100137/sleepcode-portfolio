"use client";
import { useEffect, useState } from 'react';
import Typewriter from './Typewriter';

export default function Pricing() {
  const [settings, setSettings] = useState<any>({ services: [], packages: [], promoUntil: '' });
  const [left, setLeft] = useState('');

  useEffect(() => {
    fetch('/api/settings').then(r => r.json()).then(setSettings);
  }, []);

  useEffect(() => {
    if (!settings.promoUntil) return;
    const target = new Date(settings.promoUntil).getTime();
    const tick = () => {
      const diff = Math.max(0, target - Date.now());
      const d = Math.floor(diff / 86400000);
      const h = Math.floor((diff % 86400000) / 3600000);
      const m = Math.floor((diff % 3600000) / 60000);
      const s = Math.floor((diff % 60000) / 1000);
      setLeft(diff > 0 ? `${d} д ${h} ч ${m} м ${s} с` : 'акция завершена');
    };
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, [settings.promoUntil]);

  return (
    <section id="pricing" className="bg-[#0B0C10] text-[#F5F5F5] py-28 px-5 md:px-8 relative overflow-hidden">
      <div className="relative max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <p className="text-xs tracking-[0.3em] uppercase text-accent">Услуги и пакеты</p>
            <h2 className="font-display text-6xl md:text-8xl mt-2 min-h-[1.1em]">
              <Typewriter text="Цены и акция." speed={95} />
            </h2>
          </div>
          <div className="border border-white/15 bg-white/[0.03] px-5 py-4 text-sm max-w-xs rounded-xl">
            <div className="text-[10px] uppercase tracking-widest text-accent">Новогодняя акция до 31 декабря</div>
            <div className="font-mono text-lg mt-1">{left || '...'}</div>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-6 mb-14">
          {(settings.packages || []).map((pkg: any) => (
            <div key={pkg.id}
                 className="group border border-white/12 bg-white/[0.02] p-7 flex flex-col justify-between hover:border-accent/70 transition-all hover:-translate-y-1 rounded-2xl">
              <div>
                <div className="text-xs uppercase tracking-widest opacity-50">Пакет</div>
                <h3 className="font-display text-3xl mt-2 leading-tight">{pkg.title}</h3>
                <div className="mt-5 flex items-baseline gap-3 flex-wrap">
                  <span className="text-lg line-through opacity-40">{Number(pkg.oldPrice).toLocaleString('ru-RU')} ₽</span>
                  <span className="text-4xl font-bold text-accent">{Number(pkg.promoPrice).toLocaleString('ru-RU')} ₽</span>
                </div>
                <div className="text-xs text-red-400 font-semibold mt-1">
                  выгода {Number(pkg.oldPrice - pkg.promoPrice).toLocaleString('ru-RU')} ₽ по акции
                </div>
                <ul className="mt-6 space-y-2 text-sm opacity-80">
                  {(pkg.includes || []).map((it: string, i: number) => (
                    <li key={i}><span className="text-accent mr-2">+</span>{it}</li>
                  ))}
                </ul>
              </div>
              <a href="https://t.me/Sleepcode_ai" target="_blank"
                 className="mt-7 inline-block text-center bg-accent text-ink px-5 py-3 text-xs font-bold uppercase tracking-widest
                            shadow-[0_0_20px_rgba(200,255,61,0.45)] hover:shadow-[0_0_35px_rgba(200,255,61,0.8)] transition-all">
                ЗАБРАТЬ ПО АКЦИИ
              </a>
            </div>
          ))}
        </div>

        <div className="grid md:grid-cols-2 gap-3 border-t border-white/10 pt-8">
          {(settings.services || []).map((s: any) => (
            <div key={s.id} className="flex items-center justify-between border border-white/10 bg-white/[0.02] px-5 py-4">
              <div>
                <div className="font-semibold">{s.title}</div>
                <div className="text-xs opacity-50">{s.note}</div>
              </div>
              <div className="font-display text-2xl whitespace-nowrap">от {Number(s.price).toLocaleString('ru-RU')} ₽</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}