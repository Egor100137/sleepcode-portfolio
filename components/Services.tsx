import ServicesFloatingCards from "@/components/ServicesFloatingCards";

const SERVICES = [
  { title: "Лендинг", sub: "одностраничный сайт", price: "от 5 000 ₽" },
  { title: "Многостраничный сайт", sub: "от 3 страниц", price: "от 12 000 ₽" },
  { title: "Магазин / каталог", sub: "корзина, оплата", price: "от 10 000 ₽" },
  { title: "Сайт-визитка", sub: "1–2 экрана", price: "от 4 000 ₽" },
  { title: "Telegram-бот (простой)", sub: "3 кнопки: адрес, прайс, время", price: "от 3 000 ₽" },
  { title: "Telegram-бот (заявки/оплата)", sub: "от 3–5 дней", price: "от 8 000 ₽" },
  { title: "Оформление ВК / ТГ", sub: "обложка, меню, закреп", price: "от 4 000 ₽" },
  { title: "Автоматизация", sub: "уведомления, связки", price: "от 3 000 ₽" },
];

export default function Services() {
  return (
          <section id="services" className="relative bg-[#0a0b0e] text-white py-14 md:py-20 px-5 md:px-10">
        <div className="max-w-[1200px] mx-auto">
          <div className="text-[#c8ff3d] text-[10px] md:text-xs tracking-[0.25em] uppercase mb-3">
            ЧТО Я ДЕЛАЮ
          </div>
          <div className="grid lg:grid-cols-[1.05fr_1fr] gap-8 lg:gap-12 items-start">
            <div>
              <h2 className="font-serif text-5xl md:text-6xl leading-[0.95] mb-2">
                Услуги.
              </h2>
              <ServicesFloatingCards className="relative w-full max-w-[560px] h-[380px] md:h-[420px] bg-transparent" />
            </div>
            <div>
              <p className="text-white/50 text-sm md:text-base mb-6 max-w-md">
                Наведите курсор на панель — она увеличится и подсветится лаймовым неоном.
              </p>
              <div className="space-y-2">
                {[
                  { title: "Лендинг", sub: "одностраничный сайт", price: "от 5 000 ₽" },
                  { title: "Многостраничный сайт", sub: "от 3 страниц", price: "от 12 000 ₽" },
                  { title: "Магазин / каталог", sub: "корзина, оплата", price: "от 10 000 ₽" },
                  { title: "Сайт-визитка", sub: "1–2 экрана", price: "от 4 000 ₽" },
                  { title: "Telegram-бот (простой)", sub: "3 кнопки: адрес, прайс, время", price: "от 3 000 ₽" },
                  { title: "Telegram-бот (заявки/оплата)", sub: "от 3–5 дней", price: "от 8 000 ₽" },
                  { title: "Оформление ВК / ТГ", sub: "обложка, меню, закреп", price: "от 4 000 ₽" },
                  { title: "Автоматизация", sub: "уведомления, связки", price: "от 3 000 ₽" },
                ].map((s) => (
                  <div key={s.title} className="group flex items-center justify-between gap-4 border border-white/10 bg-white/[0.02] px-4 py-3 hover:border-[#c8ff3d]/60 hover:bg-[#c8ff3d]/[0.06] transition-all duration-200 cursor-pointer">
                    <div>
                      <div className="text-sm md:text-base font-medium text-white group-hover:text-[#c8ff3d] transition-colors">{s.title}</div>
                      <div className="text-xs text-white/45 mt-0.5">{s.sub}</div>
                    </div>
                    <div className="text-sm md:text-base font-serif whitespace-nowrap text-white/90 group-hover:text-[#c8ff3d] transition-colors">{s.price}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
  );
}