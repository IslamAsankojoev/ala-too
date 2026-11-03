"use client";

import { useEffect, useRef, useState } from "react";
import { OFFICE_SLIDES } from "@/lib/data";
import FallbackImage from "./FallbackImage";

export default function OfficeCarousel() {
  const [i, setI] = useState(0);
  const timer = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    timer.current = setInterval(() => setI((v) => (v + 1) % OFFICE_SLIDES.length), 6000);
    return () => {
      if (timer.current) clearInterval(timer.current);
    };
  }, []);

  const go = (n: number) => {
    if (timer.current) clearInterval(timer.current);
    setI((n + OFFICE_SLIDES.length) % OFFICE_SLIDES.length);
  };

  return (
    <section className="relative overflow-hidden py-20 font-sans md:py-[140px]">
      <div className="mx-auto flex max-w-[1200px] flex-col gap-12 px-6">
        <div className="flex flex-wrap items-end justify-between gap-6 gap-x-16">
          <h2 className="m-0 font-display text-[36px] leading-[1.05] font-light tracking-[.03em] text-cream uppercase md:text-[60px]">
            В офисе,
            <br />
            <span className="font-script text-[1.05em] tracking-normal text-gold normal-case">как дома</span>
          </h2>
          <p className="m-0 max-w-[440px] text-[17px] leading-[1.65] text-cream">
            Мы встречаем клиентов в уютном офисе в центре Бишкека: кофе, переговорные и спокойная атмосфера для важных решений
          </p>
        </div>

        <div className="relative">
          <FallbackImage
            src="/images/illustrations/office-leaves-left.png"
            alt=""
            className="pointer-events-none absolute -left-[110px] -bottom-10 z-[2] hidden w-[clamp(120px,16vw,220px)] md:block"
          />
          <FallbackImage
            src="/images/illustrations/office-leaves-right.png"
            alt=""
            className="pointer-events-none absolute -right-[110px] -top-10 z-[2] hidden w-[clamp(120px,16vw,220px)] md:block"
          />
          <div className="relative min-h-[280px] overflow-hidden rounded-lg" style={{ aspectRatio: "16/8" }}>
            <div
              className="flex h-full transition-transform duration-[900ms]"
              style={{ transform: `translateX(-${i * 100}%)`, transitionTimingFunction: "cubic-bezier(.6,0,.2,1)" }}
            >
              {OFFICE_SLIDES.map((s) => (
                <div key={s.src} className="relative h-full flex-[0_0_100%]">
                  <span
                    className="absolute inset-0 flex items-center justify-center font-mono text-[11px] tracking-[.08em] text-muted-3 uppercase"
                    style={{ background: "repeating-linear-gradient(135deg,#0C1B20 0 12px,#10232A 12px 24px)" }}
                  >
                    {s.ph}
                  </span>
                  <FallbackImage src={s.src} alt="Офис Ala-Too Realty" className="absolute inset-0 h-full w-full object-cover" />
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between gap-5">
          <div className="flex gap-2.5">
            {OFFICE_SLIDES.map((s, n) => (
              <button
                key={s.src}
                onClick={() => go(n)}
                aria-label="Слайд"
                className="h-0.5 cursor-pointer border-none p-0 transition-[width] duration-400"
                style={{ width: n === i ? 48 : 20, background: n === i ? "#BF9E77" : "rgba(240,234,227,.25)" }}
              />
            ))}
          </div>
          <div className="flex gap-2.5">
            <button
              onClick={() => go(i - 1)}
              aria-label="Назад"
              className="flex h-12 w-12 cursor-pointer items-center justify-center rounded-full border border-gold/50 bg-transparent text-lg text-gold transition-colors hover:bg-gold hover:text-ink"
            >
              ←
            </button>
            <button
              onClick={() => go(i + 1)}
              aria-label="Вперёд"
              className="flex h-12 w-12 cursor-pointer items-center justify-center rounded-full border border-gold/50 bg-transparent text-lg text-gold transition-colors hover:bg-gold hover:text-ink"
            >
              →
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
