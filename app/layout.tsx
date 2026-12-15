import type { Metadata } from 'next';
import { Inter, Playfair_Display, Caveat } from 'next/font/google';
import './globals.css';

const inter = Inter({ subsets: ['cyrillic', 'latin'], variable: '--font-inter' });
const playfair = Playfair_Display({ subsets: ['cyrillic', 'latin'], variable: '--font-display' });
const caveat = Caveat({ subsets: ['cyrillic', 'latin'], variable: '--font-hand' });

export const metadata: Metadata = {
  title: 'S&C · Sleep$Code — сайты, боты и упаковка для бизнеса',
  description: 'Лендинги, магазины, Telegram-боты и оформление сообществ. Иваново — работаю по России. Акция до 31 декабря.'
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ru" className={`${inter.variable} ${playfair.variable} ${caveat.variable}`}>
      <body>{children}</body>
    </html>
  );
}