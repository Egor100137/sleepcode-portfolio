import fs from 'fs';
import path from 'path';

const file = path.join(process.cwd(), 'data', 'db.json');
const REJECT_TTL_MS = 15 * 60 * 1000; // 15 минут

const initial = {
  nextProjectId: 3,
  nextReviewId: 2,
  projects: [
    {
      id: 1, number: 1, slug: 'fen-premium', title: 'ФЕН Премиум',
      category: 'Лендинг', tagline: 'Салон, который продаёт с первого экрана.',
      description: 'Лендинг для салона красоты: атмосфера, услуги, запись и аккуратная подача.',
      tags: ['Лендинг', 'Запись', 'Премиум'], price_from: 6000, duration: '2 дня',
      demo_url: 'https://egor100137.github.io/fen_premium/', images: ['/fen.png'],
      featured: true, published: true, sort_order: 1
    }
  ],
  reviews: [],
  settings: {
    promoUntil: '2026-12-31T23:59:59+03:00',
    links: { telegram: 'https://t.me/Sleepcode_ai', vk: 'https://vk.ru/sleepcode_ai' },
    services: [
      { id: 'landing', title: 'Лендинг', price: 5000, note: 'одностраничный сайт' },
      { id: 'multipage', title: 'Многостраничный сайт', price: 12000, note: 'от 3 страниц' },
      { id: 'shop', title: 'Магазин / каталог', price: 10000, note: 'корзина, оплата' },
      { id: 'card', title: 'Сайт-визитка', price: 4000, note: '1–2 экрана' },
      { id: 'bot_simple', title: 'Telegram-бот (простой)', price: 3000, note: '3 кнопки: адрес, прайс, время' },
      { id: 'bot_complex', title: 'Telegram-бот (заявки/оплата)', price: 8000, note: 'от 3–5 дней' },
      { id: 'vk', title: 'Оформление ВК / ТГ', price: 4000, note: 'обложка, меню, закреп' },
      { id: 'auto', title: 'Автоматизация', price: 3000, note: 'уведомления, связки' }
    ],
    packages: [
      { id: 'site_vk', title: 'Сайт + Оформление ВК', oldPrice: 9000, promoPrice: 7000, includes: ['Лендинг от 5 000 ₽', 'Оформление сообщества от 4 000 ₽', 'Единый стиль и кнопки заявок'] },
      { id: 'site_bot', title: 'Сайт + Telegram-бот', oldPrice: 8000, promoPrice: 6500, includes: ['Лендинг от 5 000 ₽', 'Telegram-бот (адрес/прайс/время)', 'Заявки падают в Telegram'] },
      { id: 'all_in', title: 'Всё вместе: Сайт + Оформление + Бот', oldPrice: 30000, promoPrice: 22000, includes: ['Магазин/каталог или лендинг', 'Telegram-бот с заявками', 'Оформление ВК/ТГ', 'Автоматизация и уведомления'] }
    ]
  }
};

export function readDb() {
  try {
    if (!fs.existsSync(file)) {
      fs.mkdirSync(path.dirname(file), { recursive: true });
      fs.writeFileSync(file, JSON.stringify(initial, null, 2), 'utf8');
      return JSON.parse(JSON.stringify(initial));
    }
    const raw = fs.readFileSync(file, 'utf8').replace(/^\uFEFF/, '');
    const db = JSON.parse(raw);

    // Автоудаление отклонённых старше 15 минут
    if (Array.isArray(db.reviews)) {
      const now = Date.now();
      const before = db.reviews.length;
      db.reviews = db.reviews.filter((r: any) => {
        if (r.status === 'rejected' && r.rejected_at) {
          const t = new Date(r.rejected_at).getTime();
          if (!Number.isNaN(t) && now - t > REJECT_TTL_MS) return false;
        }
        return true;
      });
      if (db.reviews.length !== before) {
        fs.writeFileSync(file, JSON.stringify(db, null, 2), 'utf8');
      }
    }

    return db;
  } catch {
    fs.mkdirSync(path.dirname(file), { recursive: true });
    fs.writeFileSync(file, JSON.stringify(initial, null, 2), 'utf8');
    return JSON.parse(JSON.stringify(initial));
  }
}

export function writeDb(db: any) {
  fs.writeFileSync(file, JSON.stringify(db, null, 2), 'utf8');
}