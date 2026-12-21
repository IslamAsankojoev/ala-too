import Link from "next/link";
import { INSTAGRAM, PHONE_HREF, TELEGRAM, WHATSAPP } from "@/lib/data";
import { OBJECTS } from "@/lib/objects";
import { SHOW } from "@/lib/visibility";

const WAVE_D1 =
  "M0 150 L90 122 L150 132 L230 84 L280 104 L360 46 L410 76 L470 58 L520 88 L600 24 L660 64 L720 44 L790 92 L850 56 L910 74 L980 30 L1050 78 L1110 60 L1180 102 L1250 86 L1320 118 L1440 108";
const WAVE_D2 =
  "M0 160 L120 138 L260 128 L380 108 L520 122 L640 96 L780 120 L900 104 L1040 126 L1180 116 L1300 134 L1440 128";

export default function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-cream/8 bg-ink pt-24">
      <div className="relative z-[1] mx-auto grid max-w-[1200px] grid-cols-[repeat(auto-fit,minmax(200px,1fr))] gap-x-10 gap-y-12 px-6">
        <div className="flex flex-col gap-[22px]">
          <Link href="/" className="flex flex-col items-start leading-none no-underline">
            <span className="font-display text-[34px] tracking-[.08em] text-cream">ALA-TOO</span>
            <span className="mt-1.5 pl-[.2em] text-[10px] tracking-[.62em] text-gold">REALTY</span>
          </Link>
          <p className="m-0 max-w-[240px] text-sm leading-[1.6] text-muted">
            Агентство недвижимости в Бишкеке и Чуйской области. С 2018 года.
          </p>
        </div>

        <div className="flex flex-col gap-3">
          <span className="mb-1.5 text-[11px] tracking-[.2em] text-gold uppercase">Объекты</span>
          {OBJECTS.map((o) => (
            <Link key={o.slug} href="/#objects" className="text-sm text-cream no-underline">{o.name}</Link>
          ))}
          {SHOW.catalog && (
            <>
              <Link href="/catalog" className="text-sm text-cream no-underline">Квартиры в новостройках</Link>
              <Link href="/catalog" className="text-sm text-cream no-underline">Вторичное жильё</Link>
              <Link href="/catalog" className="text-sm text-cream no-underline">Аренда квартир</Link>
              <Link href="/catalog" className="text-sm text-cream no-underline">Дома и участки</Link>
              <Link href="/catalog" className="text-sm text-cream no-underline">Коммерческая</Link>
            </>
          )}
        </div>

        <div className="flex flex-col gap-3">
          <span className="mb-1.5 text-[11px] tracking-[.2em] text-gold uppercase">Компания</span>
          {SHOW.owners && <Link href="/owners" className="text-sm text-cream no-underline">Собственникам</Link>}
          <Link href="/about" className="text-sm text-cream no-underline">О компании</Link>
          <Link href="/about" className="text-sm text-cream no-underline">Команда</Link>
          <Link href="/contacts" className="text-sm text-cream no-underline">Контакты</Link>
        </div>

        <div className="flex flex-col gap-3">
          <span className="mb-1.5 text-[11px] tracking-[.2em] text-gold uppercase">Связаться</span>
          <a href={PHONE_HREF} className="text-lg text-cream no-underline">+996 555 123 456</a>
          <a href="tel:+996700123456" className="text-lg text-cream no-underline">+996 700 123 456</a>
          <a href="mailto:info@alatoo-realty.kg" className="text-sm text-muted no-underline">info@alatoo-realty.kg</a>
          <span className="text-sm text-muted">г. Бишкек, бул. Эркиндик, 35, 3 этаж</span>
          <div className="mt-1.5 flex gap-2">
            <a href={WHATSAPP} className="rounded border border-gold/45 px-3 py-[9px] text-[11px] tracking-[.12em] text-gold uppercase">WhatsApp</a>
            <a href={TELEGRAM} className="rounded border border-gold/45 px-3 py-[9px] text-[11px] tracking-[.12em] text-gold uppercase">Telegram</a>
            <a href={INSTAGRAM} className="rounded border border-gold/45 px-3 py-[9px] text-[11px] tracking-[.12em] text-gold uppercase">Instagram</a>
          </div>
        </div>
      </div>

      <svg viewBox="0 0 1440 160" preserveAspectRatio="none" className="mt-16 block h-[140px] w-full">
        <path d={WAVE_D1} fill="none" stroke="#BF9E77" strokeWidth={1} strokeOpacity={0.55} />
        <path d={WAVE_D2} fill="none" stroke="#BF9E77" strokeWidth={1} strokeOpacity={0.22} />
      </svg>

      <div className="border-t border-cream/8">
        <div className="mx-auto flex max-w-[1200px] flex-wrap justify-between gap-x-8 gap-y-3 px-6 py-[22px] pb-7 text-xs text-muted-2">
          <span>ОсОО «Ала-Тоо Риэлти», ИНН 01234567890123 · © 2026</span>
          <div className="flex flex-wrap gap-6">
            <a href="#" className="text-muted-2">Политика конфиденциальности</a>
            <a href="#" className="text-muted-2">Пользовательское соглашение</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
