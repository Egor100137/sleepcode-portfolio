export default function FinalCTA() {
  return (
    <section id="contact" className="relative bg-[#0B0C10] text-white py-28 px-5 md:px-8 overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(200,255,61,0.14),transparent_55%)]" />
      <div className="relative max-w-5xl mx-auto border border-white/10 p-10 md:p-20 text-center">
        <div className="absolute -top-3 -left-3 w-6 h-6 border-t border-l border-accent" />
        <div className="absolute -top-3 -right-3 w-6 h-6 border-t border-r border-accent" />
        <div className="absolute -bottom-3 -left-3 w-6 h-6 border-b border-l border-accent" />
        <div className="absolute -bottom-3 -right-3 w-6 h-6 border-b border-r border-accent" />

        <p className="text-xs tracking-[0.3em] uppercase text-accent">Остались вопросы?</p>
        <h2 className="font-display text-5xl md:text-7xl mt-4 leading-tight">
          Есть задача под сайт, бота<br/>или упаковку?
        </h2>
        <p className="font-display italic text-2xl md:text-3xl mt-4 text-accent">Обсудим.</p>
        <p className="opacity-70 max-w-lg mx-auto mt-6 text-sm leading-relaxed">
          Отвечу, сколько это займёт и сколько будет стоить. Первый разговор ни к чему не обязывает.
        </p>

        <div className="flex flex-wrap justify-center gap-3 mt-9">
          <a href="https://t.me/Sleepcode_ai" target="_blank" rel="noreferrer"
             className="bg-white text-black px-8 py-4 text-xs font-bold uppercase tracking-widest hover:bg-accent transition-colors">
            НАПИСАТЬ В TELEGRAM
          </a>
          <a href="https://vk.com/sleepcode_ai" target="_blank" rel="noreferrer"
             className="border border-white/30 px-8 py-4 text-xs font-bold uppercase tracking-widest hover:border-accent hover:text-accent transition-colors">
            НАПИСАТЬ В ВК
          </a>
          <a href="https://instagram.com/sleepcode_ai" target="_blank" rel="noreferrer"
             className="border border-white/30 px-8 py-4 text-xs font-bold uppercase tracking-widest hover:border-accent hover:text-accent transition-colors">
            INSTAGRAM
          </a>
        </div>

        <div className="font-hand text-6xl md:text-7xl mt-12 text-white/85">Sleep$Code</div>
      </div>
    </section>
  );
}