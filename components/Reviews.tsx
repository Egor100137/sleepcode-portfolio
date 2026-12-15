"use client";
import { useEffect, useState } from 'react';
import ReviewForm from './ReviewForm';
import Typewriter from './Typewriter';

export default function Reviews() {
  const [reviews, setReviews] = useState<any[]>([]);
  const load = () =>
    fetch('/api/reviews')
      .then(r => r.json())
      .then(d => setReviews(Array.isArray(d) ? d : []));

  useEffect(() => { load(); }, []);

  return (
    <section id="reviews" className="bg-[#0B0C10] py-24 px-5 md:px-8">
      <div className="max-w-7xl mx-auto">
        <h2 className="font-display text-6xl md:text-8xl min-h-[1.1em]">
          <Typewriter text="Отзывы." speed={130} />
        </h2>
        <p className="opacity-60 mt-3 max-w-xl">
          Только подтверждённые отзывы. Новый отзыв появляется после проверки.
        </p>

        <div className="grid md:grid-cols-2 gap-4 mt-10">
          {reviews.map(r => (
            <div key={r.id} className="border border-white/10 p-6 bg-white/[0.02] rounded-xl">
              <div className="text-xs opacity-50">
                {r.projects
                  ? `Работа #${r.projects.number} — ${r.projects.title}`
                  : (r.target || 'Общий отзыв о сотрудничестве')}
              </div>
              <div className="text-accent text-xl mt-2">
                {'★'.repeat(r.rating)}{'☆'.repeat(5 - r.rating)}
              </div>
              <p className="mt-3">{r.text}</p>
              <div className="mt-3 text-sm opacity-60">
                — {r.author}
                <span className="ml-2 text-[10px] uppercase tracking-widest border border-accent/30 text-accent px-2 py-0.5 rounded">
                  Подтверждён
                </span>
              </div>
            </div>
          ))}
          {reviews.length === 0 && <p className="opacity-50">Пока нет отзывов.</p>}
        </div>

        <div className="mt-14 max-w-2xl">
          <h3 className="font-display text-3xl">Оставить отзыв</h3>
          <ReviewForm onDone={load} />
        </div>
      </div>
    </section>
  );
}