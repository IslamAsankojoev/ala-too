import Link from "next/link";
import { CatalogObject } from "@/lib/data";
import { formatMoney, formatPerM2, Currency } from "@/lib/currency";
import FallbackImage from "./FallbackImage";
import { WhatsAppIcon } from "./icons";
import { WHATSAPP } from "@/lib/data";

interface ObjectCardProps {
  o: CatalogObject;
  cur: Currency;
}

export default function ObjectCard({ o, cur }: ObjectCardProps) {
  const badge = o.badge || (o.rent ? "Аренда" : "Продажа");
  const bw = o.beds === 1 ? "спальня" : "спальни";
  const meta = [`${o.area} м²`, `${o.beds} ${bw}`, o.land || o.floor].filter(Boolean).join(" · ");
  const price = formatMoney(o.price, cur, o.rent ? "/мес" : "");
  const ppm = formatPerM2(o.price, o.area, cur, o.rent ? " в месяц" : "");

  return (
    <article className="flex h-full flex-col overflow-hidden rounded-lg bg-panel font-sans">
      <Link href={`/catalog/${o.id}`} className="group relative block aspect-4/3 overflow-hidden bg-panel">
        <span
          className="absolute inset-0 flex items-center justify-center p-4 text-center font-mono text-[11px] tracking-[.08em] text-muted-3 uppercase"
          style={{ background: "repeating-linear-gradient(135deg,#0C1B20 0 12px,#10232A 12px 24px)" }}
        >
          {o.ph}
        </span>
        <FallbackImage
          src={o.img}
          alt={o.title}
          className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-105"
        />
        <span className="absolute left-3.5 top-3.5 rounded bg-ink/78 px-2.5 py-1.5 text-[10px] tracking-[.16em] text-cream uppercase">
          {badge}
        </span>
      </Link>
      <div className="flex flex-1 flex-col gap-2.5 px-[22px] pt-[22px] pb-6">
        <span className="text-[11px] tracking-[.2em] text-muted uppercase">{o.type}</span>
        <Link href={`/catalog/${o.id}`} className="font-display text-[25px] leading-[1.15] text-gold no-underline">
          {o.title}
        </Link>
        <span className="text-sm text-cream">{o.district}</span>
        <span className="text-[13px] text-muted">{meta}</span>
        <div className="mt-auto flex flex-col gap-0.5 border-t border-cream/8 pt-4">
          <span className="font-display text-[30px] leading-[1.1] text-cream">{price}</span>
          <span className="text-xs text-muted-2">{ppm}</span>
        </div>
        <div className="mt-2 flex gap-2">
          <Link
            href={`/catalog/${o.id}`}
            className="flex h-11 flex-1 items-center justify-center rounded bg-gold text-[12px] font-medium tracking-[.14em] text-ink uppercase no-underline transition-colors hover:bg-gold-light"
          >
            Подробнее
          </Link>
          <a
            href={WHATSAPP}
            aria-label="WhatsApp"
            className="flex h-11 w-11 items-center justify-center rounded border border-gold/45 text-gold transition-colors hover:bg-gold hover:text-ink"
          >
            <WhatsAppIcon />
          </a>
        </div>
      </div>
    </article>
  );
}
