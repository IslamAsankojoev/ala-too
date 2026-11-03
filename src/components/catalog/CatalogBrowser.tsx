"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { CATALOG } from "@/lib/data";
import { Currency } from "@/lib/currency";
import ObjectCard from "../ObjectCard";

type Mode = "all" | "buy" | "rent";
type Sort = "new" | "asc" | "desc" | "area";

const MODES: { k: Mode; t: string }[] = [
  { k: "all", t: "Все" },
  { k: "buy", t: "Купить" },
  { k: "rent", t: "Снять" },
];

const TYPES = ["Квартира", "Пентхаус", "Дом"];
const DISTRICTS = [
  "Любой",
  "Золотой квадрат",
  "Восток-5",
  "Джал",
  "Асанбай",
  "Филармония",
  "Южная магистраль",
  "Кой-Таш",
  "Чон-Арык",
];

export default function CatalogBrowser() {
  const [mode, setMode] = useState<Mode>("all");
  const [type, setType] = useState("");
  const [sort, setSort] = useState<Sort>("new");
  const [cur, setCur] = useState<Currency>("usd");

  const list = useMemo(() => {
    let result = CATALOG.filter(
      (o) => (mode === "all" || (mode === "rent") === !!o.rent) && (!type || o.type === type)
    );
    if (sort === "asc") result = [...result].sort((a, b) => a.price - b.price);
    if (sort === "desc") result = [...result].sort((a, b) => b.price - a.price);
    if (sort === "area") result = [...result].sort((a, b) => b.area - a.area);
    return result;
  }, [mode, type, sort]);

  const n = list.length;
  const count = `${n} ${n === 1 ? "объект" : n < 5 ? "объекта" : "объектов"}`;

  return (
    <>
      <section className="pt-[clamp(56px,7vw,96px)] pb-10">
        <div className="mx-auto flex max-w-[1200px] flex-col gap-5 px-6">
          <div className="flex gap-2.5 text-xs text-muted-2">
            <Link href="/" className="text-muted-2">Главная</Link>
            <span>/</span>
            <span className="text-cream">Объекты</span>
          </div>
          <div className="flex flex-wrap items-end justify-between gap-5">
            <h1 className="m-0 font-display text-[clamp(40px,6vw,76px)] font-light leading-none tracking-[.03em] text-cream uppercase">
              Каталог
              <br />
              недвижимости
            </h1>
            <span className="text-sm text-muted">Найдено {count} · Бишкек и Чуйская область</span>
          </div>
        </div>
      </section>

      <section className="sticky top-[73px] z-20 border-t border-b border-cream/8 bg-ink/96">
        <div className="mx-auto flex max-w-[1200px] flex-wrap items-end gap-x-5.5 gap-y-4 px-6 py-4">
          <div className="flex items-self-center gap-4.5">
            {MODES.map((m) => (
              <button
                key={m.k}
                onClick={() => setMode(m.k)}
                className="cursor-pointer border-none border-b bg-none py-1.5 text-[12px] tracking-[.14em] uppercase"
                style={{ borderColor: mode === m.k ? "#BF9E77" : "transparent", color: mode === m.k ? "#BF9E77" : "#A9A39C" }}
              >
                {m.t}
              </button>
            ))}
          </div>

          <label className="relative flex flex-1 flex-col gap-0.5" style={{ flexBasis: 130 }}>
            <span className="text-[10px] tracking-[.16em] text-muted-2 uppercase">Тип</span>
            <select
              value={type}
              onChange={(e) => setType(e.target.value)}
              className="appearance-none border-0 border-b border-cream/20 bg-transparent py-2 pr-4.5 text-sm text-cream outline-none"
            >
              <option value="">Все типы</option>
              {TYPES.map((t) => (
                <option key={t}>{t}</option>
              ))}
            </select>
            <span className="pointer-events-none absolute right-[3px] bottom-[15px] h-1.5 w-1.5 rotate-45 border-r border-b border-gold" />
          </label>

          <label className="relative flex flex-1 flex-col gap-0.5" style={{ flexBasis: 140 }}>
            <span className="text-[10px] tracking-[.16em] text-muted-2 uppercase">Район</span>
            <select className="appearance-none border-0 border-b border-cream/20 bg-transparent py-2 pr-4.5 text-sm text-cream outline-none">
              {DISTRICTS.map((d) => (
                <option key={d}>{d}</option>
              ))}
            </select>
            <span className="pointer-events-none absolute right-[3px] bottom-[15px] h-1.5 w-1.5 rotate-45 border-r border-b border-gold" />
          </label>

          <label className="relative flex flex-1 flex-col gap-0.5" style={{ flexBasis: 90 }}>
            <span className="text-[10px] tracking-[.16em] text-muted-2 uppercase">Комнаты</span>
            <select className="appearance-none border-0 border-b border-cream/20 bg-transparent py-2 pr-4.5 text-sm text-cream outline-none">
              <option>Любые</option>
              <option>1</option>
              <option>2</option>
              <option>3</option>
              <option>4+</option>
            </select>
            <span className="pointer-events-none absolute right-[3px] bottom-[15px] h-1.5 w-1.5 rotate-45 border-r border-b border-gold" />
          </label>

          <div className="flex flex-1 flex-col gap-0.5" style={{ flexBasis: 150 }}>
            <span className="text-[10px] tracking-[.16em] text-muted-2 uppercase">Площадь, м²</span>
            <div className="flex gap-2">
              <input placeholder="от" className="w-1/2 border-0 border-b border-cream/20 bg-transparent py-2 text-sm text-cream outline-none" />
              <input placeholder="до" className="w-1/2 border-0 border-b border-cream/20 bg-transparent py-2 text-sm text-cream outline-none" />
            </div>
          </div>

          <div className="flex flex-1 flex-col gap-0.5" style={{ flexBasis: 170 }}>
            <span className="text-[10px] tracking-[.16em] text-muted-2 uppercase">Цена, {cur === "usd" ? "$" : "сом"}</span>
            <div className="flex gap-2">
              <input placeholder="от" className="w-1/2 border-0 border-b border-cream/20 bg-transparent py-2 text-sm text-cream outline-none" />
              <input placeholder="до" className="w-1/2 border-0 border-b border-cream/20 bg-transparent py-2 text-sm text-cream outline-none" />
            </div>
          </div>

          <label className="relative flex flex-1 flex-col gap-0.5" style={{ flexBasis: 150 }}>
            <span className="text-[10px] tracking-[.16em] text-muted-2 uppercase">Сортировка</span>
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value as Sort)}
              className="appearance-none border-0 border-b border-cream/20 bg-transparent py-2 pr-4.5 text-sm text-cream outline-none"
            >
              <option value="new">Сначала новые</option>
              <option value="asc">Сначала дешевле</option>
              <option value="desc">Сначала дороже</option>
              <option value="area">По площади</option>
            </select>
            <span className="pointer-events-none absolute right-[3px] bottom-[15px] h-1.5 w-1.5 rotate-45 border-r border-b border-gold" />
          </label>

          <div className="flex items-self-center overflow-hidden rounded border border-gold/45">
            {(["usd", "som"] as const).map((c) => (
              <button
                key={c}
                onClick={() => setCur(c)}
                className="h-9 cursor-pointer border-none px-3.5 text-xs tracking-[.1em]"
                style={{ background: cur === c ? "#BF9E77" : "transparent", color: cur === c ? "#000A0D" : "#BF9E77" }}
              >
                {c === "usd" ? "$" : "сом"}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="pt-12">
        <div className="mx-auto max-w-[1200px] px-6">
          <div className="grid grid-cols-[repeat(auto-fill,minmax(min(100%,330px),1fr))] gap-x-6 gap-y-7">
            {list.map((o) => (
              <ObjectCard key={o.id} o={o} cur={cur} />
            ))}
          </div>

          <div className="mt-16 flex flex-wrap items-center justify-center gap-2">
            <span className="flex h-11 w-11 items-center justify-center rounded text-base text-muted-5">←</span>
            <span className="flex h-11 w-11 items-center justify-center rounded bg-gold text-sm text-ink">1</span>
            <a href="#" className="flex h-11 w-11 items-center justify-center rounded border border-cream/14 text-sm text-cream">2</a>
            <a href="#" className="flex h-11 w-11 items-center justify-center rounded border border-cream/14 text-sm text-cream">3</a>
            <span className="w-[30px] text-center text-muted-2">…</span>
            <a href="#" className="flex h-11 w-11 items-center justify-center rounded border border-cream/14 text-sm text-cream">63</a>
            <a href="#" className="flex h-11 w-11 items-center justify-center rounded border border-gold/45 text-base text-gold">→</a>
          </div>
        </div>
      </section>
    </>
  );
}
