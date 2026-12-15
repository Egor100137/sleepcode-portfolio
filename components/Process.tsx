"use client";
import { useState } from 'react';
import Typewriter from './Typewriter';

const STEPS = [
  ['01', 'Пишете в Telegram', 'Коротко описываете задачу и присылаете примеры, которые нравятся.'],
  ['02', 'Обсуждаем', 'Задаю вопросы, предлагаю решение, называю срок и точную стоимость.'],
  ['03', 'Смотрите черновик', 'Показываю живую страницу по ссылке, а не картинку. Вносим правки.'],
  ['04', 'Запуск и передача', 'Подключаю заявки/бота, проверяю на телефоне и передаю доступы.']
];

export default function Process() {
  const [active, setActive] = useState(1);
  return (
    <section id="process" className="bg-[#0B0C10] text-white py-28 px-5 md:px-8 relative overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <p className="text-xs tracking-[0.3em] uppercase text-accent">Процесс</p>
        <h2 className="font-display text-6xl md:text-8xl mt-2 mb-14 min-h-[1.1em]">
          <Typewriter text="Как заказать." speed={95} />
        </h2>

        <div className="border-t border-white/10">
          {STEPS.map(([n, title, desc], i) => {
            const isActive = active === i;
            return (
              <div
                key={n}
                onMouseEnter={() => setActive(i)}
                onClick={() => setActive(i)}
                className={`grid md:grid-cols-12 items-center gap-4 border-b border-white/10 px-4 md:px-8 py-8 cursor-pointer transition-all duration-300 ${
                  isActive ? 'bg-[#C8FF3D] text-[#0B0C10]' : 'hover:bg-white/[0.03]'
                }`}
              >
                <div className={`md:col-span-2 font-display italic text-5xl md:text-6xl ${isActive ? 'text-[#0B0C10]' : 'text-accent'}`}>
                  {n}
                </div>
                <div className="md:col-span-4 font-display text-3xl md:text-4xl">{title}</div>
                <div className={`md:col-span-6 text-sm leading-relaxed ${isActive ? 'text-black/80' : 'opacity-60'}`}>
                  {desc}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}