import type { Metadata } from "next";
import Link from "next/link";
import MapBlock from "@/components/MapBlock";
import ContactForm from "@/components/forms/ContactForm";
import { INSTAGRAM, TELEGRAM, WHATSAPP } from "@/lib/data";
import { InstagramIcon, TelegramIcon, WhatsAppIcon } from "@/components/icons";

export const metadata: Metadata = {
  title: "Контакты — Ala-Too Realty",
};

export default function ContactsPage() {
  return (
    <>
      <section className="pt-[clamp(56px,7vw,96px)] pb-12">
        <div className="mx-auto flex max-w-[1200px] flex-col gap-5 px-6">
          <div className="flex gap-2.5 text-xs text-muted-2">
            <Link href="/" className="text-muted-2">Главная</Link>
            <span>/</span>
            <span className="text-cream">Контакты</span>
          </div>
          <h1 className="m-0 font-display text-[clamp(44px,7vw,96px)] font-light leading-none tracking-[.03em] text-cream uppercase">
            Контакты
          </h1>
        </div>
      </section>

      <section>
        <div className="mx-auto grid max-w-[1200px] grid-cols-[repeat(auto-fit,minmax(min(100%,250px),1fr))] gap-px overflow-hidden rounded-lg border border-cream/8 bg-cream/8 px-6">
          <div className="flex flex-col gap-2.5 bg-ink p-8">
            <span className="text-[11px] tracking-[.2em] text-muted-2 uppercase">Адрес</span>
            <span className="text-[18px] leading-[1.5] text-cream">г. Бишкек, бул. Эркиндик, 35, 3 этаж</span>
          </div>
          <div className="flex flex-col gap-2.5 bg-ink p-8">
            <span className="text-[11px] tracking-[.2em] text-muted-2 uppercase">Телефоны</span>
            <a href="tel:+996555123456" className="font-display text-2xl text-gold">+996 555 123 456</a>
            <span className="-mt-1.5 text-xs text-muted">WhatsApp</span>
            <a href="tel:+996700123456" className="font-display text-2xl text-gold">+996 700 123 456</a>
          </div>
          <div className="flex flex-col gap-2.5 bg-ink p-8">
            <span className="text-[11px] tracking-[.2em] text-muted-2 uppercase">Почта и соцсети</span>
            <a href="mailto:info@alatoo-realty.kg" className="text-[18px] text-cream">info@alatoo-realty.kg</a>
            <a href={INSTAGRAM} className="text-[15px] text-muted">Instagram @ala_too_realty</a>
            <a href={TELEGRAM} className="text-[15px] text-muted">Telegram @alatoo_realty</a>
          </div>
          <div className="flex flex-col gap-2.5 bg-ink p-8">
            <span className="text-[11px] tracking-[.2em] text-muted-2 uppercase">Часы работы</span>
            <span className="text-[18px] text-cream">Пн–Сб 9:00–19:00</span>
            <span className="text-[15px] text-muted">Вс — по записи</span>
            <span className="mt-1.5 flex items-center gap-[7px] text-xs text-muted">
              <span className="h-1.5 w-1.5 rounded-full bg-online shadow-[0_0_0_3px_rgba(76,195,138,.18)]" />
              Сейчас работаем
            </span>
          </div>
        </div>
      </section>

      <section className="pt-6">
        <div className="mx-auto max-w-[1200px] px-6">
          <div style={{ height: "clamp(380px,48vw,580px)" }}>
            <MapBlock className="h-full" />
          </div>
        </div>
      </section>

      <section className="py-[clamp(80px,10vw,130px)]">
        <div className="mx-auto grid max-w-[1200px] grid-cols-[repeat(auto-fit,minmax(min(100%,380px),1fr))] gap-x-20 gap-y-12 px-6">
          <div className="flex flex-col gap-5.5">
            <h2 className="m-0 font-display text-[clamp(36px,4.6vw,56px)] font-light leading-[1.05] tracking-[.03em] text-cream uppercase">
              Напишите нам
            </h2>
            <p className="m-0 max-w-[400px] text-base leading-[1.6] text-muted">
              Ответим в течение 15 минут в рабочее время. Удобнее в мессенджере — выберите ниже.
            </p>
            <div className="mt-2 flex flex-wrap gap-2.5">
              <a
                href={WHATSAPP}
                className="flex h-12 items-center gap-2.5 rounded bg-gold px-[22px] text-[12px] font-medium tracking-[.14em] text-ink uppercase no-underline transition-colors hover:bg-gold-light"
              >
                <WhatsAppIcon /> WhatsApp
              </a>
              <a
                href={TELEGRAM}
                className="flex h-12 items-center gap-2.5 rounded bg-cream px-[22px] text-[12px] font-medium tracking-[.14em] text-ink uppercase no-underline transition-colors hover:bg-white"
              >
                <TelegramIcon /> Telegram
              </a>
              <a
                href={INSTAGRAM}
                className="flex h-12 items-center gap-2.5 rounded border border-gold/50 px-[22px] text-[12px] tracking-[.14em] text-gold uppercase no-underline transition-colors hover:bg-gold hover:text-ink"
              >
                <InstagramIcon /> Instagram
              </a>
            </div>
          </div>
          <ContactForm />
        </div>
      </section>
    </>
  );
}
