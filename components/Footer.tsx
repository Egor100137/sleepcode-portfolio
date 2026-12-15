export default function Footer() {
  return (
    <footer className="py-8 px-5 md:px-8 border-t border-white/10 text-xs opacity-60 flex flex-wrap justify-between gap-4 bg-[#07080a]">
      <div>© {new Date().getFullYear()} Sleep$Code · S&C — сайты, боты, упаковка. Все работы защищены.</div>
      <div className="flex gap-5 flex-wrap">
        <a href="https://t.me/Sleepcode_ai" target="_blank" className="hover:text-accent">Telegram</a>
        <a href="https://vk.com/sleepcode_ai" target="_blank" className="hover:text-accent">VK</a>
        <a href="https://instagram.com/sleepcode_ai" target="_blank" className="hover:text-accent">Instagram</a>
        <a href="/admin" className="opacity-50 hover:opacity-100">Админка</a>
      </div>
    </footer>
  );
}