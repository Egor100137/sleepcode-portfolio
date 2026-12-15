"use client";
import { useState } from 'react';

const OPTIONS = [
  'Сайт / Лендинг',
  'Многостраничный сайт',
  'Магазин / каталог',
  'Telegram-бот',
  'Оформление ВК / ТГ',
  'Автоматизация'
];

export default function ReviewForm({ onDone }: { onDone?: () => void }) {
  const [form, setForm] = useState({ target: OPTIONS[0], author: '', rating: 5, text: '', website: '' });
  const [msg, setMsg] = useState('');

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setMsg('Отправляем...');
    const res = await fetch('/api/reviews', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(form)
    });
    if (res.ok) {
      setMsg('Отзыв отправлен на модерацию. Спасибо!');
      setForm({ ...form, author: '', text: '', website: '' });
      onDone?.();
    } else setMsg('Ошибка. Попробуйте позже.');
  };

  return (
    <form onSubmit={submit} className="mt-6 space-y-5">
      <div>
        <div className="text-xs uppercase tracking-widest opacity-60 mb-2">Что оцениваем</div>
        <div className="flex flex-wrap gap-2">
          {OPTIONS.map(opt => (
            <button
              type="button"
              key={opt}
              onClick={() => setForm({ ...form, target: opt })}
              className={`px-4 py-2 text-xs border transition-all ${
                form.target === opt
                  ? 'border-accent bg-accent text-black font-bold shadow-[0_0_18px_rgba(200,255,61,0.45)]'
                  : 'border-white/20 hover:border-accent/60'
              }`}
            >
              {opt}
            </button>
          ))}
        </div>
      </div>

      <input required placeholder="Ваше имя" value={form.author}
             onChange={e => setForm({ ...form, author: e.target.value })}
             className="w-full p-3 bg-black/40 border border-white/15 focus:border-accent outline-none" />

      <div className="flex items-center gap-2">
        <span className="text-sm opacity-60">Оценка:</span>
        {[1,2,3,4,5].map(n => (
          <button type="button" key={n} onClick={() => setForm({ ...form, rating: n })}
                  className={`text-2xl transition ${n <= form.rating ? 'text-accent' : 'text-white/20'}`}>★</button>
        ))}
      </div>

      <textarea required placeholder="Текст отзыва" value={form.text}
                onChange={e => setForm({ ...form, text: e.target.value })}
                rows={4} className="w-full p-3 bg-black/40 border border-white/15 focus:border-accent outline-none" />

      <input type="text" tabIndex={-1} autoComplete="off" value={form.website}
             onChange={e => setForm({ ...form, website: e.target.value })}
             className="hidden" aria-hidden="true" />

      <button className="px-7 py-3 border border-accent text-accent font-bold text-xs uppercase tracking-widest
                         hover:bg-accent hover:text-black transition-all shadow-[0_0_20px_rgba(200,255,61,0.3)]">
        ОТПРАВИТЬ НА МОДЕРАЦИЮ
      </button>
      {msg && <p className="text-sm opacity-70">{msg}</p>}
    </form>
  );
}