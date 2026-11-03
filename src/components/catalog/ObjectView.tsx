"use client";

import Link from "next/link";
import { useState } from "react";
import { CatalogObject, INFRA_2, SPECS_2, WHATSAPP, similarTo } from "@/lib/data";
import { Currency, formatMoney, formatPerM2 } from "@/lib/currency";
import { useViewportWidth } from "@/hooks/useViewportWidth";
import FallbackImage from "../FallbackImage";
import MapBlock from "../MapBlock";
import ObjectCard from "../ObjectCard";
import { WhatsAppIcon } from "../icons";

export default function ObjectView({ o }: { o: CatalogObject }) {
  const [cur, setCur] = useState<Currency>("usd");
  const w = useViewportWidth();
  const mobile = w < 760;

  const similar = similarTo(o.id);
  const bw = o.beds === 1 ? "спальня" : "спальни";

  return (
    <>
      <section className="pt-8">
        <div className="mx-auto flex max-w-[1200px] flex-col gap-6 px-6">
          <div className="flex flex-wrap gap-2.5 text-xs text-muted-2">
            <Link href="/" className="text-muted-2">Главная</Link>
            <span>/</span>
            <Link href="/catalog" className="text-muted-2">Объекты</Link>
            <span>/</span>
            <Link href="/catalog" className="text-muted-2">{o.type}ы</Link>
            <span>/</span>
            <span className="text-cream">{o.title}</span>
          </div>

          <div
            className="grid gap-3"
            style={{
              gridTemplateColumns: mobile ? "1fr 1fr" : "2fr 1fr",
              gridTemplateRows: mobile ? "280px 140px" : "1fr 1fr",
              height: mobile ? "auto" : 560,
            }}
          >
            <div
              className="relative overflow-hidden rounded-lg bg-panel"
              style={{ gridRow: mobile ? "auto" : "1 / 3", gridColumn: mobile ? "1 / 3" : "auto" }}
            >
              <span
                className="absolute inset-0 flex items-center justify-center font-mono text-[11px] tracking-[.08em] text-muted-3 uppercase"
                style={{ background: "repeating-linear-gradient(135deg,#0C1B20 0 12px,#10232A 12px 24px)" }}
              >
                {o.ph}
              </span>
              <FallbackImage src={o.img} alt={o.title} className="absolute inset-0 h-full w-full object-cover" />
              <span className="absolute left-4 top-4 rounded bg-ink/78 px-2.5 py-1.5 text-[10px] tracking-[.16em] text-cream uppercase">
                {o.badge || (o.rent ? "Аренда" : "Продажа")} · Эксклюзив
              </span>
            </div>
            <a href="#" className="relative block overflow-hidden rounded-lg bg-panel">
              <span className="absolute inset-0 flex items-center justify-center font-mono text-[11px] tracking-[.08em] text-muted-3 uppercase">
                Доп. фото
              </span>
              <span className="absolute inset-0 flex items-center justify-center bg-ink/55 font-display text-[34px] text-cream">
                +10 фото
              </span>
            </a>
            <a href="#" className="flex flex-col justify-between rounded-lg bg-cream p-6 text-ink transition-colors hover:bg-[#E7DED3]">
              <svg width={30} height={30} viewBox="0 0 24 24" fill="none" stroke="#000A0D" strokeWidth={1.2}>
                <path d="M6 3h8l4 4v14H6z" />
                <path d="M14 3v4h4" />
                <path d="M12 10v7M9 14l3 3 3-3" />
              </svg>
              <span className="flex flex-col gap-1.5">
                <span className="text-[12px] font-medium tracking-[.14em] uppercase">Скачать презентацию</span>
                <span className="text-xs text-muted-4">PDF · 14 страниц · 8,4 МБ</span>
              </span>
            </a>
          </div>
        </div>
      </section>

      <section className="pt-12">
        <div className="mx-auto flex max-w-[1200px] flex-wrap items-start gap-x-14 gap-y-12 px-6">
          <div className="flex min-w-0 flex-1 flex-col gap-16" style={{ flexBasis: 560 }}>
            <div className="flex flex-col gap-4">
              <span className="text-xs tracking-[.2em] text-muted uppercase">
                {o.type} · Лот № AT-{String(o.id).padStart(4, "0")}
              </span>
              <h1 className="m-0 font-display text-[clamp(36px,4.4vw,56px)] leading-[1.05] text-gold">{o.title}</h1>
              <span className="text-base text-cream">{o.district}</span>
              <div className="mt-2 flex flex-wrap gap-2.5">
                <span className="rounded border border-cream/14 px-4 py-2.5 text-sm">{o.area} м²</span>
                <span className="rounded border border-cream/14 px-4 py-2.5 text-sm">
                  {o.beds} {bw}
                </span>
                <span className="rounded border border-cream/14 px-4 py-2.5 text-sm">{o.land || o.floor}</span>
              </div>
            </div>

            <div className="flex flex-col gap-6">
              <h2 className="m-0 font-display text-[clamp(30px,3.4vw,42px)] font-light tracking-[.03em] text-cream uppercase">
                Характеристики
              </h2>
              <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,260px),1fr))] gap-x-12">
                {SPECS_2.map((s) => (
                  <div key={s.k} className="flex justify-between gap-4 border-b border-cream/8 py-3.5 text-[15px]">
                    <span className="text-muted">{s.k}</span>
                    <span className="text-right text-cream">{s.v}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex flex-col gap-5">
              <h2 className="m-0 font-display text-[clamp(30px,3.4vw,42px)] font-light tracking-[.03em] text-cream uppercase">
                Описание
              </h2>
              <p className="m-0 text-base leading-[1.75] text-cream">
                {o.title}, {o.area} м². Планировка и ремонт выполнены с вниманием к деталям, объект готов к показу и
                сделке.
              </p>
              <p className="m-0 text-base leading-[1.75] text-cream">
                Район {o.district} — развитая инфраструктура, рядом школы, магазины и остановки общественного
                транспорта.
              </p>
              <p className="m-0 text-base leading-[1.75] text-muted">
                Один собственник, документы проверены юристом агентства. Возможна ипотека.
              </p>
            </div>

            <div className="flex flex-col gap-6">
              <h2 className="m-0 font-display text-[clamp(30px,3.4vw,42px)] font-light tracking-[.03em] text-cream uppercase">
                Инфраструктура рядом
              </h2>
              <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,240px),1fr))] gap-3">
                {INFRA_2.map((i) => (
                  <div key={i.t} className="flex items-center gap-3.5 rounded-md bg-panel px-4.5 py-4">
                    <span className="h-2 w-2 flex-shrink-0 rotate-45 bg-gold" />
                    <span className="flex-1 text-[15px] text-cream">{i.t}</span>
                    <span className="whitespace-nowrap text-[13px] text-muted">{i.d}</span>
                  </div>
                ))}
              </div>
              <div className="h-[380px]">
                <MapBlock label={`${o.district} · Лот AT-${String(o.id).padStart(4, "0")}`} className="h-full" />
              </div>
            </div>
          </div>

          <aside
            className="sticky top-[97px] flex flex-1 flex-col gap-5.5 rounded-lg border border-cream/8 bg-panel p-7"
            style={{ flexBasis: 340, maxWidth: w < 1000 ? "100%" : 380 }}
          >
            <div className="flex items-center justify-between">
              <span className="text-[11px] tracking-[.2em] text-muted uppercase">Стоимость</span>
              <div className="flex overflow-hidden rounded border border-gold/45">
                {(["usd", "som"] as const).map((c) => (
                  <button
                    key={c}
                    onClick={() => setCur(c)}
                    className="h-[30px] cursor-pointer border-none px-3 text-xs"
                    style={{ background: cur === c ? "#BF9E77" : "transparent", color: cur === c ? "#000A0D" : "#BF9E77" }}
                  >
                    {c === "usd" ? "$" : "сом"}
                  </button>
                ))}
              </div>
            </div>
            <div className="flex flex-col gap-1">
              <span className="font-display text-[44px] leading-none text-cream">
                {formatMoney(o.price, cur, o.rent ? "/мес" : "")}
              </span>
              <span className="text-[13px] text-muted">
                {formatPerM2(o.price, o.area, cur, o.rent ? " в месяц" : "")} · курс 87,5 сом/$
              </span>
            </div>
            <div className="flex items-center gap-3.5 border-t border-b border-cream/8 py-4">
              <div className="relative h-[60px] w-[60px] flex-shrink-0 overflow-hidden rounded-full border border-gold/50 bg-ink">
                <FallbackImage
                  src="/images/team/team.webp"
                  alt="Бегимай"
                  className="absolute top-0 left-1/2 w-auto max-w-none"
                  style={{ height: "260%", transform: "translateX(-22%)" }}
                />
              </div>
              <div className="flex flex-col gap-0.5">
                <span className="text-base text-cream">Бегимай</span>
                <span className="text-xs text-muted">Старший агент, новостройки</span>
              </div>
            </div>
            <Link
              href="/contacts"
              className="flex h-[50px] items-center justify-center rounded bg-gold text-[12px] font-medium tracking-[.14em] text-ink uppercase no-underline transition-colors hover:bg-gold-light"
            >
              Записаться на просмотр
            </Link>
            <a
              href={WHATSAPP}
              className="flex h-[50px] items-center justify-center gap-2.5 rounded bg-cream text-[12px] font-medium tracking-[.14em] text-ink uppercase no-underline transition-colors hover:bg-white"
            >
              <WhatsAppIcon /> Написать в WhatsApp
            </a>
            <span className="text-center text-xs leading-[1.5] text-muted-2">
              Показ в удобное время, в том числе по видеосвязи
            </span>
          </aside>
        </div>
      </section>

      <section className="py-[clamp(88px,11vw,140px)]">
        <div className="mx-auto max-w-[1200px] px-6">
          <div className="mb-12 flex flex-wrap items-end justify-between gap-5">
            <h2 className="m-0 font-display text-[clamp(36px,5vw,60px)] font-light leading-[1.05] tracking-[.03em] text-cream uppercase">
              Похожие объекты
            </h2>
            <Link href="/catalog" className="border-b border-gold/50 pb-[3px] text-[12px] tracking-[.14em] text-gold uppercase">
              Весь каталог
            </Link>
          </div>
          <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,330px),1fr))] gap-6">
            {similar.map((s) => (
              <ObjectCard key={s.id} o={s} cur={cur} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
