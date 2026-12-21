import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Parallax from "@/components/Parallax";
import Reveal from "@/components/Reveal";
import FallbackImage from "@/components/FallbackImage";
import OwnersEstimateForm from "@/components/forms/OwnersEstimateForm";
import { OWNER_STEPS, SERVICES, WHATSAPP } from "@/lib/data";
import { SHOW } from "@/lib/visibility";

export const metadata: Metadata = {
  title: "Собственникам — Ala-Too Realty",
};

export default function OwnersPage() {
  if (!SHOW.owners) notFound();
  return (
    <>
      <section className="relative min-h-[max(640px,92vh)] overflow-hidden bg-panel">
        <span className="absolute inset-0 flex items-center justify-end pr-[12%] font-mono text-xs tracking-[.08em] text-muted-3 uppercase">
          Передача ключей · OWNER_SELL
        </span>
        <Parallax
          src="/images/video/handshake.jpg"
          alt="Сделка с клиентом"
          className="absolute right-0 top-0 h-full object-cover object-center"
          style={{ width: "min(70%,1100px)" }}
          factor={0.25}
          baseScale={1.06}
        />
        <div
          className="absolute inset-0"
          style={{ background: "linear-gradient(90deg,#000A0D 0%,#000A0D 30%,rgba(0,10,13,.4) 62%,rgba(0,10,13,.2) 100%)" }}
        />
        <div
          className="absolute inset-0"
          style={{ background: "linear-gradient(180deg,rgba(0,10,13,.7) 0%,rgba(0,10,13,0) 30%,rgba(0,10,13,0) 70%,#000A0D 100%)" }}
        />
        <div className="relative mx-auto flex min-h-[max(640px,92vh)] max-w-[1200px] flex-col justify-center gap-8 px-6 pt-[clamp(140px,20vh,200px)] pb-20">
          <span className="text-xs tracking-[.2em] text-gold uppercase">Собственникам</span>
          <h1 className="m-0 max-w-[900px] font-display text-[clamp(42px,6.6vw,96px)] font-light leading-[.98] tracking-[.03em] text-cream uppercase">
            Продадим или сдадим{" "}
            <span className="block" style={{ paddingLeft: "clamp(0px,8vw,120px)" }}>
              вашу недвижимость
            </span>
          </h1>
          <p className="m-0 max-w-[480px] text-[17px] leading-[1.65] text-cream">
            Берём на себя оценку, подготовку документов, съёмку, рекламу и показы. Вы получаете деньги после
            регистрации сделки.
          </p>
          <div className="flex flex-wrap gap-3">
            <a
              href="#estimate"
              className="flex h-12 items-center rounded bg-gold px-[26px] text-[12px] font-medium tracking-[.14em] text-ink uppercase no-underline transition-colors hover:bg-gold-light"
            >
              Оценить недвижимость
            </a>
            <a
              href={WHATSAPP}
              className="flex h-12 items-center rounded border border-cream/50 px-[26px] text-[12px] tracking-[.14em] text-cream uppercase no-underline transition-colors hover:bg-cream hover:text-ink"
            >
              Обсудить в WhatsApp
            </a>
          </div>
        </div>
      </section>

      <section className="pt-[clamp(80px,10vw,140px)]">
        <div className="mx-auto max-w-[1200px] px-6">
          <Reveal as="h2" className="m-0 mb-14 font-display text-[clamp(36px,5vw,60px)] font-light leading-[1.05] tracking-[.03em] text-cream uppercase">
            Услуги
          </Reveal>
          <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,340px),1fr))] gap-5">
            {SERVICES.map((s) => (
              <Reveal
                key={s.t}
                className="flex min-h-[260px] flex-col gap-4 rounded-lg border border-cream/6 bg-panel p-8 transition-colors hover:border-gold/50"
              >
                <span className="font-display text-xl text-gold">{s.n}</span>
                <span className="font-display text-[30px] leading-[1.1] text-cream">{s.t}</span>
                <span className="mt-auto text-[15px] leading-[1.6] text-muted">{s.d}</span>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="pt-[clamp(80px,10vw,140px)]">
        <div className="mx-auto max-w-[1200px] px-6">
          <Reveal className="mb-16 flex flex-wrap justify-between gap-8">
            <h2 className="m-0 font-display text-[clamp(36px,5vw,60px)] font-light leading-[1.05] tracking-[.03em] text-cream uppercase">
              Как мы работаем
            </h2>
            <div className="flex items-baseline gap-4">
              <span className="max-w-[120px] text-sm leading-[1.4] text-muted">В среднем продаём за</span>
              <span className="font-display text-[clamp(72px,8vw,120px)] font-light leading-[.9] text-gold">45</span>
              <span className="font-script text-[32px] text-gold">дней</span>
            </div>
          </Reveal>
          <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,200px),1fr))]">
            {OWNER_STEPS.map((s) => (
              <Reveal key={s.n} className="relative flex flex-col gap-4 border-t border-gold/45 py-7 pr-6">
                <span className="absolute left-0 top-[-5px] h-[9px] w-[9px] rotate-45 bg-gold" />
                <span className="text-xs tracking-[.2em] text-gold uppercase">Шаг {s.n}</span>
                <span className="font-display text-[27px] leading-[1.12] text-cream">{s.t}</span>
                <span className="text-sm leading-[1.6] text-muted">{s.d}</span>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section id="estimate" className="py-[clamp(80px,10vw,140px)]">
        <div className="mx-auto max-w-[1200px] px-6">
          <Reveal className="relative grid grid-cols-[repeat(auto-fit,minmax(min(100%,420px),1fr))] overflow-hidden rounded-lg bg-panel">
            <div className="relative min-h-[320px] bg-panel">
              <span className="absolute inset-0 flex items-center justify-center font-mono text-[11px] tracking-[.08em] text-muted-3 uppercase">
                Подпись договора · OWNER_RENT
              </span>
              <FallbackImage
                src="/images/video/consult-sofa.jpg"
                alt="Консультация с собственником"
                className="absolute inset-0 h-full w-full object-cover"
              />
            </div>
            <div className="flex flex-col gap-6.5 p-8 md:p-15">
              <h2 className="m-0 font-display text-[clamp(32px,3.8vw,48px)] font-light leading-[1.08] tracking-[.03em] text-cream uppercase">
                Оценить мою недвижимость
              </h2>
              <p className="-mt-2 mb-0 text-[15px] leading-[1.6] text-muted">
                Бесплатно. Пришлём отчёт с рыночной ценой и сравнением с похожими объектами за 24 часа.
              </p>
              <OwnersEstimateForm />
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
