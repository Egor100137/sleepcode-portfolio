"use client";
import HeroCanvas from './HeroCanvas';
import Typewriter from './Typewriter';

export default function Hero() {
  return (
    <section className="relative min-h-screen overflow-hidden bg-[#07080a]">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_40%,rgba(200,255,61,0.10),transparent_45%)]" />

      <div className="absolute right-[-10%] top-1/2 -translate-y-1/2 select-none pointer-events-none z-0 opacity-40">
        <div
          className="font-display font-black leading-none text-white/[0.05]"
          style={{ fontSize: '36rem', transform: 'scaleY(1.6) translateY(-5%)', letterSpacing: '-0.05em' }}
        >
          S&C
        </div>
      </div>

      <HeroCanvas />

      <div className="relative z-10 max-w-7xl mx-auto px-5 md:px-8 pt-32 pb-24 min-h-screen flex items-center">
        <div className="max-w-2xl">
          <p className="text-xs tracking-[0.3em] uppercase text-accent">
            Сайты · Telegram-боты · Упаковка ВК/ТГ · Автоматизация
          </p>
          <h1 className="font-display text-5xl md:text-7xl leading-[1.02] mt-5">
            ДЕЛАЮ САЙТЫ,<br/>БОТОВ И УПАКОВКУ<br/>ДЛЯ БИЗНЕСА.
          </h1>
          <p className="mt-6 opacity-70 max-w-lg min-h-[3.5rem]">
            <Typewriter text="Лендинги, многостраничники, магазины, Telegram-боты и оформление сообществ. Иваново — работаю по России." speed={20} />
          </p>
          <div className="flex gap-3 mt-8 flex-wrap">
            <a href="#works" className="bg-accent text-ink px-6 py-4 font-bold text-sm hover:brightness-110 transition">
              СМОТРЕТЬ РАБОТЫ
            </a>
            <a href="https://t.me/Sleepcode_ai" target="_blank"
               className="border border-white/30 px-6 py-4 text-sm hover:border-accent hover:text-accent transition">
              НАПИСАТЬ В TELEGRAM
            </a>
          </div>
          <a href="#pricing" className="inline-block mt-6 text-sm text-accent/90 border-b border-accent/40 pb-1">
            До 31 декабря: пакеты со скидкой до 8 000 ₽ →
          </a>
          <div className="font-hand text-6xl mt-12 text-white/80">Sleep$Code</div>
        </div>
      </div>

      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 text-[10px] tracking-[0.3em] uppercase text-white/40">
        Листайте
      </div>
    </section>
  );
}