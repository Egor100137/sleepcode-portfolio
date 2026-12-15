"use client";
import Typewriter from './Typewriter';
import NeonCube from './NeonCube';

export default function Approach() {
  return (
    <section id="approach" className="relative bg-[#F2EFE9] text-[#0B0C10] py-24 px-5 md:px-8 overflow-hidden select-none">
      <div className="absolute inset-0 opacity-[0.05] pointer-events-none"
           style={{ backgroundImage: 'radial-gradient(#000 1px, transparent 1px)', backgroundSize: '26px 26px' }} />

      <div className="relative max-w-7xl mx-auto">
        <div className="grid md:grid-cols-3 gap-10 items-start">
          <div className="space-y-7">
            {[
              ['01', 'Сайт целиком', 'Структура, тексты, формы, корзина и адаптация под телефон — всё в одном месте.'],
              ['02', 'Боты и упаковка', 'Telegram-боты, оформление сообществ ВК/ТГ, обложки, меню и закреплённые посты.'],
              ['03', 'Заявки и автоматизация', 'Заявки падают в Telegram или ВК. Подключаю уведомления и нужные связки.']
            ].map(([n, t, d]) => (
              <div key={n} className="border-t border-black/15 pt-4 group">
                <div className="flex items-baseline gap-3">
                  <span className="font-display italic text-2xl text-red-600">{n}</span>
                  <h3 className="text-sm font-bold uppercase tracking-widest">{t}</h3>
                </div>
                <p className="text-sm opacity-70 mt-2 leading-relaxed">{d}</p>
              </div>
            ))}
          </div>

          <div className="flex flex-col items-center justify-center">
            <div className="font-display italic text-4xl md:text-5xl text-black/80 mb-2">S&C</div>
            <NeonCube />
            <div className="text-xs tracking-[0.35em] uppercase opacity-70 mt-2 text-center">ПОЛНЫЙ ЦИКЛ</div>
          </div>

          <div className="space-y-5">
            <div className="font-display italic text-3xl md:text-4xl">Sleep$Code</div>
            <p className="text-sm opacity-75 leading-relaxed">
              Делаю сайты, Telegram-ботов и упаковываю сообщества ВК/ТГ для бизнеса.
              В работе — лендинги, многостраничники, магазины и каталоги, боты для заявок и оплаты.
            </p>
            <p className="text-sm opacity-75 leading-relaxed">
              Сначала разбираюсь, что должен сделать посетитель, потом собираю структуру и запускаю.
              Каждый экран проверяю на телефоне.
            </p>
            <div className="grid grid-cols-3 gap-4 border-t border-black/15 pt-4 text-xs">
              <div><div className="font-display text-2xl">24/7</div><div className="opacity-60 mt-1">на связи в Telegram</div></div>
              <div><div className="font-display text-2xl">РФ</div><div className="opacity-60 mt-1">работаю по России</div></div>
              <div><div className="font-display text-2xl">S&C</div><div className="opacity-60 mt-1">Sleep$Code</div></div>
            </div>
          </div>
        </div>

        <div className="mt-14 overflow-hidden">
          <div className="font-display font-black leading-[0.95] tracking-tight text-[18vw] md:text-[15vw] whitespace-nowrap opacity-90 pb-4">
            <Typewriter text="ДИЗАЙН" speed={110} />
          </div>
        </div>
      </div>
    </section>
  );
}