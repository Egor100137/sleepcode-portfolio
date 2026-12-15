"use client";
import { useEffect, useState } from 'react';

export default function Header() {
  const [time, setTime] = useState('');
  useEffect(() => {
    const f = () => setTime(new Intl.DateTimeFormat('ru-RU', { timeZone: 'Europe/Moscow', hour: '2-digit', minute: '2-digit' }).format(new Date()));
    f(); const id = setInterval(f, 1000); return () => clearInterval(id);
  }, []);
  return (
    <header className="fixed top-0 inset-x-0 z-50 flex items-center justify-between px-5 md:px-8 py-4 bg-[#07080a]/80 backdrop-blur border-b border-white/10">
      <a href="#" className="flex items-center gap-3">
        <span className="font-display text-3xl font-bold tracking-tight">S&C</span>
        <span className="hidden md:block text-[10px] uppercase tracking-widest opacity-50 leading-tight">Sleep$Code<br/>сайты · боты · упаковка</span>
      </a>
      <nav className="hidden md:flex items-center gap-6 text-xs uppercase tracking-widest">
        <a href="#works" className="hover:text-accent transition">Работы</a>
        <a href="#pricing" className="hover:text-accent transition">Цены</a>
        <a href="#reviews" className="hover:text-accent transition">Отзывы</a>
        <a href="#process" className="hover:text-accent transition">Как заказать</a>
        <a href="https://t.me/Sleepcode_ai" target="_blank" className="text-accent">Написать</a>
        <span className="opacity-50">{time} МСК</span>
      </nav>
    </header>
  );
}