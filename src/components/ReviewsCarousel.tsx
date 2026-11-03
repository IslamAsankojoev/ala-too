"use client";

import { useRef } from "react";
import { REVIEWS } from "@/lib/data";

export default function ReviewsCarousel() {
  const scRef = useRef<HTMLDivElement>(null);

  return (
    <section className="py-20 font-sans md:py-[140px]">
      <div className="mx-auto max-w-[1200px] px-6">
        <div className="mb-14 flex flex-wrap items-end justify-between gap-8">
          <div className="flex flex-col gap-4">
            <span className="text-[11px] tracking-[.2em] text-gold uppercase">Отзывы</span>
            <h2 className="m-0 font-display text-[36px] leading-[1.05] font-light tracking-[.03em] text-cream uppercase md:text-[60px]">
              Отзывы клиентов
            </h2>
          </div>
          <div className="flex flex-wrap gap-3">
            <div className="flex items-center gap-3.5 rounded-md border border-cream/8 bg-panel px-5 py-3.5">
              <span className="text-[13px] font-medium tracking-[.06em] text-cream">2GIS</span>
              <span className="font-display text-[32px] leading-none text-gold">4.9</span>
              <span className="flex flex-col gap-0.5">
                <span className="text-[11px] tracking-[2px] text-gold">★★★★★</span>
                <span className="text-[11px] text-muted">127 оценок</span>
              </span>
            </div>
            <div className="flex items-center gap-3.5 rounded-md border border-cream/8 bg-panel px-5 py-3.5">
              <span className="text-[13px] font-medium tracking-[.06em] text-cream">Google</span>
              <span className="font-display text-[32px] leading-none text-gold">4.8</span>
              <span className="flex flex-col gap-0.5">
                <span className="text-[11px] tracking-[2px] text-gold">★★★★★</span>
                <span className="text-[11px] text-muted">64 оценки</span>
              </span>
            </div>
          </div>
        </div>

        <div ref={scRef} className="no-scrollbar flex gap-5 overflow-x-auto pb-1" style={{ scrollSnapType: "x mandatory" }}>
          {REVIEWS.map((r) => (
            <div
              key={r.n}
              className="flex flex-col gap-5 rounded-lg bg-panel p-8"
              style={{ flex: "0 0 min(380px,86vw)", scrollSnapAlign: "start" }}
            >
              <div className="flex items-center gap-3.5">
                <span className="flex h-[52px] w-[52px] items-center justify-center rounded-full border border-gold font-display text-[19px] text-gold">
                  {r.i}
                </span>
                <span className="flex flex-col gap-1">
                  <span className="text-base text-cream">{r.n}</span>
                  <span className="text-[13px] tracking-[3px] text-gold">★★★★★</span>
                </span>
                <span className="ml-auto text-[11px] tracking-[.06em] text-muted-2">{r.s}</span>
              </div>
              <p className="m-0 text-base leading-[1.65] text-cream">{r.t}</p>
              <a href="#" className="mt-auto self-start border-b border-gold/50 pb-1 text-[12px] tracking-[.14em] text-gold uppercase">
                Читать полностью
              </a>
            </div>
          ))}
        </div>

        <div className="mt-8 flex gap-2.5">
          <button
            onClick={() => scRef.current?.scrollBy({ left: -400, behavior: "smooth" })}
            aria-label="Назад"
            className="flex h-12 w-12 cursor-pointer items-center justify-center rounded-full border border-gold/50 bg-transparent text-lg text-gold transition-colors hover:bg-gold hover:text-ink"
          >
            ←
          </button>
          <button
            onClick={() => scRef.current?.scrollBy({ left: 400, behavior: "smooth" })}
            aria-label="Вперёд"
            className="flex h-12 w-12 cursor-pointer items-center justify-center rounded-full border border-gold/50 bg-transparent text-lg text-gold transition-colors hover:bg-gold hover:text-ink"
          >
            →
          </button>
        </div>
      </div>
    </section>
  );
}
