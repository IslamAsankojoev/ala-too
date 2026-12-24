import type { Metadata } from "next";
import Parallax from "@/components/Parallax";
import Reveal from "@/components/Reveal";
import FallbackImage from "@/components/FallbackImage";
import OfficeCarousel from "@/components/OfficeCarousel";
import ReviewsCarousel from "@/components/ReviewsCarousel";
import { AGENTS, STATS, VALUES, WHATSAPP } from "@/lib/data";
import { WhatsAppIcon } from "@/components/icons";

export const metadata: Metadata = {
  title: "О компании — Ala-Too Realty",
};

const WAVE_D =
  "M0 150 L90 122 L150 132 L230 84 L280 104 L360 46 L410 76 L470 58 L520 88 L600 24 L660 64 L720 44 L790 92 L850 56 L910 74 L980 30 L1050 78 L1110 60 L1180 102 L1250 86 L1320 118 L1440 108";

export default function AboutPage() {
  return (
    <>
      <section className="relative min-h-[max(640px,92vh)] overflow-hidden bg-panel">
        <span className="absolute inset-0 flex items-center justify-center font-mono text-xs tracking-[.08em] text-muted-3 uppercase">
          Фото команды · TEAM_PHOTO
        </span>
        <Parallax
          src="/images/video/team-model.jpg"
          alt="Команда Ala-Too Realty"
          className="absolute inset-0 h-full w-full object-cover"
          style={{ objectPosition: "center 25%" }}
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg,rgba(0,10,13,.85) 0%,rgba(0,10,13,.2) 35%,rgba(0,10,13,.35) 60%,#000A0D 98%)",
          }}
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(90deg,rgba(0,10,13,.85) 0%,rgba(0,10,13,0) 25%,rgba(0,10,13,0) 75%,rgba(0,10,13,.85) 100%)",
          }}
        />
        <svg viewBox="0 0 1440 160" preserveAspectRatio="none" className="pointer-events-none absolute right-0 left-0 bottom-[60px] h-[120px] w-full">
          <path d={WAVE_D} fill="none" stroke="#BF9E77" strokeWidth={1} strokeOpacity={0.5} />
        </svg>
        <div className="relative mx-auto flex min-h-[max(640px,92vh)] max-w-[1320px] flex-col justify-end gap-5 px-6 pt-[clamp(120px,17vh,180px)] pb-20">
          <span className="text-xs tracking-[.2em] text-gold uppercase">О компании</span>
          <h1 className="m-0 flex flex-col font-display font-light leading-[.95] tracking-[.03em] text-cream uppercase">
            <span className="text-[clamp(44px,7.6vw,118px)]">Команда,</span>
            <span className="text-[clamp(30px,4.6vw,72px)]" style={{ paddingLeft: "clamp(0px,14vw,230px)" }}>
              которой доверяют ключи
            </span>
          </h1>
        </div>
      </section>

      <section className="pt-[clamp(80px,10vw,140px)]">
        <div className="mx-auto grid max-w-[1200px] grid-cols-[repeat(auto-fit,minmax(min(100%,360px),1fr))] items-center gap-x-20 gap-y-10 px-6">
          <Reveal className="flex items-baseline gap-4.5">
            <span className="font-display text-[clamp(110px,14vw,200px)] font-light leading-[.8] text-gold">2026</span>
            <span className="font-script text-[28px] text-cream">начало</span>
          </Reveal>
          <Reveal className="flex flex-col gap-6">
            <p className="m-0 font-display text-[clamp(24px,2.4vw,32px)] font-light leading-[1.4] text-cream">
              ALA TOO Broker Club основан совместно с международными инвесторами. Мы объединили специалистов с опытом
              работы в Кыргызстане, Китае, ОАЭ и Казахстане
            </p>
            <p className="m-0 text-base leading-[1.6] text-muted">
              Работаем с профинансированными объектами: помогаем сравнить условия, выбрать недвижимость под свой
              бюджет и сопровождаем покупку.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="pt-[clamp(80px,10vw,140px)]">
        <div className="mx-auto max-w-[1200px] px-6">
          <Reveal className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,400px),1fr))] overflow-hidden rounded-lg bg-panel">
            <div className="relative min-h-[520px] bg-panel">
              <span className="absolute inset-0 flex items-center justify-center font-mono text-[11px] tracking-[.08em] text-muted-3 uppercase">
                Портрет основателя · CEO_PHOTO
              </span>
              <FallbackImage
                src="/images/team/ceo.webp"
                alt="Таалайбек уулу Бек"
                className="absolute inset-0 h-full w-full object-cover object-top"
              />
              <span
                className="pointer-events-none absolute inset-0"
                style={{ background: "linear-gradient(90deg,rgba(12,27,32,0) 60%,#0C1B20 100%)" }}
              />
            </div>
            <div className="flex flex-col justify-center gap-8 p-9 md:p-18">
              <span className="font-display text-[90px] leading-[.5] text-gold">&ldquo;</span>
              <p className="m-0 font-display text-[clamp(24px,2.5vw,34px)] font-light italic leading-[1.35] text-cream">
                Недвижимость — это не квадратные метры, а решение, с которым человек живёт годами. Наша задача —
                чтобы это решение было спокойным и верным
              </p>
              <div className="flex flex-col gap-1.5">
                <span className="font-script text-[34px] text-gold">Таалайбек уулу Бек</span>
                <span className="text-[13px] tracking-[.14em] text-muted uppercase">
                  Основатель и генеральный директор
                </span>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/*<section className="pt-[clamp(80px,10vw,140px)]">
        <div className="mx-auto max-w-[1200px] px-6">
          <Reveal className="mb-14 flex flex-wrap items-end justify-between gap-5">
            <h2 className="m-0 font-display text-[clamp(36px,5vw,60px)] font-light leading-[1.05] tracking-[.03em] text-cream uppercase">
              Наши эксперты
            </h2>
            <span className="text-sm text-muted">25 специалистов · 6 направлений</span>
          </Reveal>
          <div className="grid grid-cols-[repeat(auto-fill,minmax(min(100%,340px),1fr))] gap-6">
            {AGENTS.map((a) => (
              <Reveal key={a.n} className="flex flex-col overflow-hidden rounded-lg bg-panel">
                <div
                  className="relative overflow-hidden"
                  style={{ aspectRatio: "4/4.4", background: "radial-gradient(ellipse at 50% 30%,#163038 0%,#0C1B20 70%)" }}
                >
                  <span className="absolute inset-0 flex items-center justify-center font-mono text-[11px] tracking-[.08em] text-muted-3 uppercase">
                    Портрет · {a.n}
                  </span>
                  <FallbackImage
                    src={a.img}
                    alt={a.n}
                    className="absolute top-0 left-1/2 w-auto max-w-none"
                    style={{ height: "180%", transform: `translateX(${a.x})`, filter: "saturate(.85)" }}
                  />
                  <span
                    className="pointer-events-none absolute inset-0"
                    style={{ background: "linear-gradient(180deg,rgba(12,27,32,0) 55%,#0C1B20 100%)" }}
                  />
                </div>
                <div className="flex items-end justify-between gap-4 px-6 pt-1 pb-6">
                  <div className="flex flex-col gap-1.5">
                    <span className="font-display text-[30px] leading-none text-gold">{a.n}</span>
                    <span className="text-sm text-cream">{a.r}</span>
                  </div>
                  <a
                    href={WHATSAPP}
                    aria-label="WhatsApp"
                    className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded bg-gold text-ink transition-colors hover:bg-gold-light"
                  >
                    <WhatsAppIcon />
                  </a>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>*/}

      <section className="pt-[clamp(80px,10vw,140px)]">
        <div className="mx-auto max-w-[1200px] px-6">
          <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,220px),1fr))] border-t border-b border-cream/10">
            {STATS.map((s) => (
              <Reveal key={s.l} className="flex flex-col gap-2.5 px-2 py-11">
                <span className="font-display text-[clamp(60px,6.4vw,92px)] font-light leading-none text-gold">{s.n}</span>
                <span className="text-xs tracking-[.18em] text-cream uppercase">{s.l}</span>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="pt-[clamp(80px,10vw,140px)]">
        <div className="mx-auto max-w-[1200px] px-6">
          <Reveal as="h2" className="m-0 mb-14 font-display text-[clamp(36px,5vw,60px)] font-light leading-[1.05] tracking-[.03em] text-cream uppercase">
            Ценности
          </Reveal>
          <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,300px),1fr))] gap-5">
            {VALUES.map((v) => (
              <Reveal
                key={v.t}
                className="flex min-h-[280px] flex-col gap-4.5 rounded-lg border border-gold/30 p-9"
              >
                <span className="h-3 w-3 rotate-45 bg-gold" />
                <span className="mt-auto font-display text-[36px] tracking-[.03em] text-cream uppercase">{v.t}</span>
                <span className="text-[15px] leading-[1.6] text-muted">{v.d}</span>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <OfficeCarousel />
      <ReviewsCarousel />
    </>
  );
}
