"use client";

import { useState } from "react";
import Link from "next/link";
import Reveal from "../Reveal";

const TABS = [
  { k: "buy", t: "Купить" },
  { k: "rent", t: "Снять" },
] as const;

const DISTRICTS = [
  "Любой район",
  "Золотой квадрат",
  "Восток-5",
  "Джал",
  "Асанбай",
  "Филармония",
  "Южная магистраль",
  "Кой-Таш",
  "Чон-Арык",
];

const TYPES = ["Квартира", "Дом", "Таунхаус", "Участок", "Коммерческая"];

export default function HomeSearchBar() {
  const [mode, setMode] = useState<"buy" | "rent">("buy");

  return (
    <section className="relative z-[2] -mt-2">
      <div className="mx-auto max-w-[1200px] px-6">
        <Reveal className="flex flex-wrap items-end gap-x-7 gap-y-5 rounded-lg border border-cream/8 bg-panel px-7 py-[22px]">
          <div className="flex items-self-center gap-[22px]">
            {TABS.map((t) => (
              <button
                key={t.k}
                onClick={() => setMode(t.k)}
                className="cursor-pointer border-none border-b bg-none py-1.5 text-[13px] tracking-[.14em] uppercase"
                style={{
                  borderColor: mode === t.k ? "#BF9E77" : "transparent",
                  color: mode === t.k ? "#BF9E77" : "#A9A39C",
                }}
              >
                {t.t}
              </button>
            ))}
          </div>
          <label className="relative flex flex-1 flex-col gap-1 self-center" style={{ flexBasis: 170 }}>
            <span className="text-[11px] tracking-[.16em] text-muted-2 uppercase">Тип недвижимости</span>
            <select className="appearance-none border-0 border-b border-cream/20 bg-transparent py-2.5 pr-5 text-[15px] text-cream outline-none">
              {TYPES.map((t) => (
                <option key={t}>{t}</option>
              ))}
            </select>
            <span className="pointer-events-none absolute right-1 bottom-[18px] h-[7px] w-[7px] rotate-45 border-r border-b border-gold" />
          </label>
          <label className="relative flex flex-1 flex-col gap-1" style={{ flexBasis: 170 }}>
            <span className="text-[11px] tracking-[.16em] text-muted-2 uppercase">Район</span>
            <select className="appearance-none border-0 border-b border-cream/20 bg-transparent py-2.5 pr-5 text-[15px] text-cream outline-none">
              {DISTRICTS.map((d) => (
                <option key={d}>{d}</option>
              ))}
            </select>
            <span className="pointer-events-none absolute right-1 bottom-[18px] h-[7px] w-[7px] rotate-45 border-r border-b border-gold" />
          </label>
          <label className="flex flex-1 flex-col gap-1" style={{ flexBasis: 150 }}>
            <span className="text-[11px] tracking-[.16em] text-muted-2 uppercase">Бюджет, $</span>
            <input
              placeholder="до 300 000"
              className="w-full border-0 border-b border-cream/20 bg-transparent py-2.5 text-[15px] text-cream outline-none"
            />
          </label>
          <Link
            href="/catalog"
            className="flex h-12 flex-none items-center justify-center rounded bg-gold px-10 text-[12px] font-medium tracking-[.16em] text-ink uppercase no-underline transition-colors hover:bg-gold-light"
          >
            Найти
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
