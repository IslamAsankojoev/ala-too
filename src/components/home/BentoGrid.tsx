"use client";

import Link from "next/link";
import { BENTO } from "@/lib/data";
import { useViewportWidth } from "@/hooks/useViewportWidth";
import FallbackImage from "../FallbackImage";
import Reveal from "../Reveal";
import RevealLink from "../RevealLink";

export default function BentoGrid() {
  const w = useViewportWidth();
  const mob = w < 760;
  const tab = w < 1100;

  const cols = mob ? "1fr" : tab ? "1fr 1fr" : "1fr 1fr 1fr";
  const areas = mob
    ? `"a" "c" "b" "d" "e" "f" "g"`
    : tab
      ? `"a a" "c b" "c d" "e f" "g g"`
      : `"a a c" "b d c" "e f g"`;
  const row = mob ? "400px" : "340px";

  return (
    <div
      className="grid gap-5"
      style={{ gridTemplateColumns: cols, gridTemplateAreas: areas, gridAutoRows: row }}
    >
      {BENTO.map((o) => (
        <RevealLink
          key={o.area}
          href="/catalog"
          className="relative block overflow-hidden no-underline bg-panel"
          style={{ gridArea: o.area, borderRadius: o.arch ? "240px 240px 8px 8px" : 8 }}
        >
          <span
            className="absolute inset-0 flex items-center justify-center font-mono text-[11px] tracking-[.08em] text-muted-3 uppercase"
            style={{ background: "repeating-linear-gradient(135deg,#0C1B20 0 12px,#10232A 12px 24px)" }}
          >
            {o.ph}
          </span>
          <FallbackImage
            src={o.img}
            alt={o.title}
            className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1400ms] ease-out hover:scale-105"
          />
          <span
            className="pointer-events-none absolute inset-0"
            style={{ background: "linear-gradient(180deg,rgba(0,10,13,0) 38%,rgba(0,10,13,.94) 100%)" }}
          />
          <span className="absolute left-3.5 top-3.5 rounded bg-ink/78 px-2.5 py-1.5 text-[10px] tracking-[.16em] text-cream uppercase">
            {o.badge}
          </span>
          <span className="pointer-events-none absolute right-6 bottom-6 left-6 flex flex-col gap-2">
            <span className="text-[11px] tracking-[.2em] text-cream uppercase">{o.type}</span>
            <span
              className="max-w-[560px] font-display leading-[1.1] text-gold"
              style={{ fontSize: o.fs }}
            >
              {o.title}
            </span>
            <span className="mt-1 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1.5">
              <span className="text-[13px] text-cream">
                {o.district} · {o.meta}
              </span>
              <span className="font-display text-[26px] text-cream">{o.price}</span>
            </span>
          </span>
        </RevealLink>
      ))}
      <Reveal
        className="flex flex-col justify-between gap-6 rounded-lg bg-cream p-8"
        style={{ gridArea: "g" }}
      >
        <span className="text-[11px] tracking-[.2em] text-muted-4 uppercase">Каталог</span>
        <span className="font-display text-[34px] leading-[1.1] text-ink">500+ объектов в базе агентства</span>
        <Link
          href="/catalog"
          className="self-start flex h-[46px] items-center rounded bg-ink px-6 text-[12px] tracking-[.14em] text-cream uppercase no-underline transition-colors hover:bg-panel hover:text-gold"
        >
          Все объекты
        </Link>
      </Reveal>
    </div>
  );
}
