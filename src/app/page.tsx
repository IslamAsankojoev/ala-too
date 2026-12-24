import Link from "next/link";
import type { Metadata } from "next";
import Parallax from "@/components/Parallax";
import Reveal from "@/components/Reveal";
import RevealLink from "@/components/RevealLink";
import MapBlock from "@/components/MapBlock";
import OfficeCarousel from "@/components/OfficeCarousel";
import ReviewsCarousel from "@/components/ReviewsCarousel";
import LeadForm from "@/components/forms/LeadForm";
import HomeSearchBar from "@/components/home/HomeSearchBar";
import BentoGrid from "@/components/home/BentoGrid";
import ObjectsStrip from "@/components/home/ObjectsStrip";
import { SHOW } from "@/lib/visibility";
import { ADDRESS, CATEGORIES, HOME_OWNERS, PHONE, PHONE_HREF, STATS, WHATSAPP, WHY } from "@/lib/data";
import FallbackImage from "@/components/FallbackImage";

export const metadata: Metadata = {
  title: "Ala-Too Realty — агентство недвижимости в Бишкеке",
};

const WAVE_D =
  "M0 150 L90 122 L150 132 L230 84 L280 104 L360 46 L410 76 L470 58 L520 88 L600 24 L660 64 L720 44 L790 92 L850 56 L910 74 L980 30 L1050 78 L1110 60 L1180 102 L1250 86 L1320 118 L1440 108";

export default function HomePage() {
  return (
    <>
      <section className="relative min-h-[max(700px,100vh)] overflow-hidden bg-ink">
        <div className="absolute inset-0 bg-panel">
          <span className="absolute inset-0 flex items-center justify-center font-mono text-xs tracking-[.08em] text-muted-3 uppercase">
            Фото команды агентства · TEAM_PHOTO
          </span>
          <Parallax
            src="/images/team/hero-1920.webp"
            srcSet="/images/team/hero-1280.webp 1280w, /images/team/hero-1920.webp 1920w, /images/team/hero-2560.webp 2560w, /images/team/hero-3840.webp 3840w"
            // Фото ~2,06:1 под object-cover и scale(1.08): на узком экране ширину задаёт высота hero.
            sizes="max(100vw, 223vh, 1560px)"
            fetchPriority="high"
            alt="Команда Ala-Too Realty"
            className="absolute inset-0 h-full w-full object-cover"
            style={{ objectPosition: "center 30%" }}
          />
        </div>
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg,rgba(0,10,13,.88) 0%,rgba(0,10,13,.25) 30%,rgba(0,10,13,.2) 55%,#000A0D 97%)",
          }}
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(90deg,rgba(0,10,13,.9) 0%,rgba(0,10,13,0) 16%,rgba(0,10,13,0) 84%,rgba(0,10,13,.9) 100%)",
          }}
        />
        <div className="relative mx-auto flex min-h-[max(700px,100vh)] max-w-[1320px] flex-col justify-end gap-[clamp(24px,4.5vh,64px)] px-6 pt-[clamp(110px,15vh,170px)] pb-[clamp(24px,4vh,48px)]">
          <h1 className="m-0 flex flex-col font-display font-light leading-[1.02] tracking-[.02em] text-cream uppercase">
            <span className="mb-1 font-script text-[clamp(34px,4.4vw,64px)] leading-none tracking-normal text-gold normal-case">
              Мы первые,
            </span>
            <span className="text-[clamp(26px,4vw,64px)]">
              кто работает только
              <br />
              с профинансированными объектами.
            </span>
          </h1>

          <div className="relative flex flex-wrap items-end justify-between gap-10">
            {/* Волна идёт за бейджем и кнопками, над списком объектов. */}
            <svg
              viewBox="0 0 1440 160"
              preserveAspectRatio="none"
              aria-hidden
              className="pointer-events-none absolute bottom-[26px] left-1/2 h-[130px] w-screen -translate-x-1/2"
            >
              <path d={WAVE_D} fill="none" stroke="#BF9E77" strokeWidth={1} strokeOpacity={0.5} />
            </svg>
            <div className="relative h-[clamp(112px,17vh,156px)] w-[clamp(112px,17vh,156px)] flex-shrink-0">
              <svg viewBox="0 0 200 200" className="absolute inset-0 h-full w-full animate-spin-slow">
                <defs>
                  <path id="badgeCircle" d="M100,100 m-80,0 a80,80 0 1,1 160,0 a80,80 0 1,1 -160,0" />
                </defs>
                <text style={{ fontFamily: "var(--font-sans)", fontSize: 14.5, letterSpacing: 2, fill: "#F0EAE3" }}>
                  <textPath href="#badgeCircle" textLength={498} lengthAdjust="spacing">
                    ПЕРВЫЙ БРОКЕРСКИЙ КЛУБ КЫРГЫЗСТАНА ·
                  </textPath>
                </text>
              </svg>
              <div className="absolute inset-[24%] flex items-center justify-center rounded-full border border-gold bg-ink/60">
                <svg className="h-[45%] w-[45%]" viewBox="0 0 24 24" fill="none" stroke="#BF9E77" strokeWidth={1.2} strokeLinecap="round" strokeLinejoin="round">
                  <path d="M7 4h10v5a5 5 0 0 1-10 0V4z" />
                  <path d="M7 6H4v1.5A3.5 3.5 0 0 0 7.5 11M17 6h3v1.5a3.5 3.5 0 0 1-3.5 3.5" />
                  <path d="M12 14v3M8.5 20h7M9.5 20l.5-3h4l.5 3" />
                </svg>
              </div>
            </div>

            <div className="relative flex max-w-[540px] flex-col gap-7">
              <p className="m-0 text-[clamp(17px,1.5vw,24px)] leading-[1.45] text-cream">
                Наш принцип — чтобы каждый клиент получил свою квартиру вовремя.
              </p>
              <div className="flex flex-wrap gap-3">
                <a
                  href="#objects"
                  className="flex h-12 items-center rounded bg-gold px-[26px] text-[12px] font-medium tracking-[.14em] text-ink uppercase no-underline transition-colors hover:bg-gold-light"
                >
                  Подобрать объект
                </a>
                {SHOW.owners && (
                  <Link
                    href="/owners"
                    className="flex h-12 items-center rounded border border-cream/50 px-[26px] text-[12px] tracking-[.14em] text-cream uppercase no-underline transition-colors hover:bg-cream hover:text-ink"
                  >
                    Продать через нас
                  </Link>
                )}
              </div>
            </div>
          </div>

          <ObjectsStrip />
        </div>
      </section>

      {SHOW.catalog && <HomeSearchBar />}

      {SHOW.catalog && (
  <section className="pt-[clamp(88px,11vw,150px)]">
          <div className="mx-auto max-w-[1200px] px-6">
            <div className="mb-14 flex flex-wrap items-end justify-between gap-x-10 gap-y-5">
              <div className="flex flex-col gap-4.5">
                <h2 className="m-0 font-display text-[clamp(36px,5vw,60px)] font-light leading-[1.05] tracking-[.03em] text-cream uppercase">
                  Лучшие предложения
                </h2>
                <p className="m-0 text-base text-muted">
                  Подборка недели: новые объекты, старты продаж и квартиры в аренду
                </p>
              </div>
            </div>
            <BentoGrid />
          </div>
        </section>
      )}

      {SHOW.catalog && (
  <section className="pt-[clamp(88px,11vw,150px)]">
          <div className="mx-auto max-w-[1200px] px-6">
            <Reveal as="h2" className="m-0 mb-18 font-display text-[clamp(36px,5vw,60px)] font-light leading-[1.05] tracking-[.03em] text-cream uppercase">
              Подобрать
              <br />
              недвижимость
            </Reveal>
            <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,320px),1fr))] gap-x-7 gap-y-14">
              {CATEGORIES.map((c) => (
                <div key={c.h} className="flex flex-col gap-5">
                  <div className="flex items-baseline justify-between border-b border-cream/10 pb-3.5">
                    <span className="font-display text-[30px] tracking-[.03em] text-cream uppercase">{c.h}</span>
                    <Link href="/catalog" className="text-[12px] tracking-[.14em] text-gold uppercase">
                      Все →
                    </Link>
                  </div>
                  <div className="flex flex-col gap-[46px] pt-7">
                    {c.items.map((t) => (
                      <RevealLink
                        key={t.t}
                        href="/catalog"
                        className="group relative flex h-[136px] flex-col justify-between overflow-hidden rounded-lg border border-cream/6 bg-panel px-6 py-[22px] no-underline transition-colors hover:bg-panel-3"
                      >
                        <span className="relative z-[1] max-w-[52%] text-[17px] leading-[1.3] text-cream">{t.t}</span>
                        <span className="relative z-[1] text-xs text-muted">{t.n}</span>
                        <FallbackImage
                          src={t.img}
                          alt=""
                          className="pointer-events-none absolute right-[-6px] bottom-0 max-w-[58%] object-contain object-right-bottom"
                          style={{ height: "150%", transform: t.flip ? "scaleX(-1)" : "none", opacity: t.flip ? 0.7 : 1 }}
                        />
                      </RevealLink>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {SHOW.owners && (
  <section className="pt-[clamp(88px,11vw,150px)]">
          <div className="mx-auto max-w-[1200px] px-6">
            <Reveal className="mb-14 flex flex-wrap items-end justify-between gap-5">
              <h2 className="m-0 font-display text-[clamp(36px,5vw,60px)] font-light leading-[1.05] tracking-[.03em] text-cream uppercase">
                Собственникам
              </h2>
              <Link href="/owners" className="border-b border-gold/50 pb-[3px] text-[12px] tracking-[.14em] text-gold uppercase">
                Все услуги
              </Link>
            </Reveal>
            <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,480px),1fr))] gap-6">
              {HOME_OWNERS.map((o) => (
                <RevealLink
                  key={o.t}
                  href="/owners"
                  className="relative flex min-h-[440px] flex-col justify-between overflow-hidden rounded-lg bg-panel p-10 no-underline"
                >
                  <FallbackImage
                    src={o.img}
                    alt=""
                    className="absolute right-0 bottom-0 h-full w-[68%] object-cover object-center"
                    style={{
                      WebkitMaskImage: "linear-gradient(90deg,transparent 0%,#000 45%)",
                      maskImage: "linear-gradient(90deg,transparent 0%,#000 45%)",
                    }}
                  />
                  <div className="relative flex max-w-[300px] flex-col gap-3.5">
                    <span className="text-[11px] tracking-[.2em] text-muted uppercase">{o.e}</span>
                    <span className="font-display text-[clamp(30px,3vw,40px)] leading-[1.08] tracking-[.03em] text-gold uppercase">
                      {o.t}
                    </span>
                    <span className="text-[15px] leading-[1.6] text-cream">{o.d}</span>
                  </div>
                  <span className="relative flex h-11 w-fit items-center self-start rounded bg-cream px-[22px] text-[12px] font-medium tracking-[.14em] text-ink uppercase">
                    {o.b}
                  </span>
                </RevealLink>
              ))}
            </div>
          </div>
        </section>
      )}



      <section className="pt-[clamp(88px,11vw,150px)]">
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

      <section className="pt-[clamp(88px,11vw,150px)]">
        <div className="mx-auto grid max-w-[1200px] grid-cols-[repeat(auto-fit,minmax(min(100%,360px),1fr))] gap-x-20 gap-y-14 px-6">
          <Reveal className="flex flex-col gap-6">
            <h2 className="m-0 font-display text-[clamp(36px,5vw,60px)] font-light leading-[1.05] tracking-[.03em] text-cream uppercase">
              Почему
              <br />
              выбирают нас
            </h2>
            <span className="font-script text-[30px] text-gold">работаем только с профинансированными объектами</span>
          </Reveal>
          <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,240px),1fr))] gap-x-10 gap-y-12">
            {WHY.map((w) => (
              <Reveal key={w.n} className="flex flex-col gap-3.5 border-t border-gold/40 pt-5.5">
                <span className="font-display text-[22px] text-gold">{w.n}</span>
                <span className="text-[19px] leading-[1.35] text-cream">{w.t}</span>
                <span className="text-sm leading-[1.6] text-muted">{w.d}</span>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <ReviewsCarousel />
      <OfficeCarousel />

      <section>
        <div className="mx-auto max-w-[1200px] px-6">
          <Reveal className="relative overflow-hidden rounded-lg bg-panel p-8 md:p-16">
            <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,380px),1fr))] items-center gap-x-16 gap-y-10">
              <div className="flex flex-col gap-4.5">
                <h2 className="m-0 font-display text-[clamp(32px,3.8vw,48px)] font-light leading-[1.08] tracking-[.03em] text-cream uppercase">
                  Подберём недвижимость под ваш запрос
                </h2>
                <p className="m-0 text-[15px] leading-[1.6] text-muted">
                  Эксперт перезвонит в течение 15 минут в рабочее время
                </p>
              </div>
              <LeadForm source="Форма на главной" />
            </div>
          </Reveal>
        </div>
      </section>

      <section className="py-[clamp(88px,11vw,150px)]">
        <div className="mx-auto grid max-w-[1200px] grid-cols-[repeat(auto-fit,minmax(min(100%,340px),1fr))] items-stretch gap-10 px-6">
          <Reveal className="col-span-1 min-h-[460px] md:col-span-2">
            <MapBlock className="h-full" />
          </Reveal>
          <Reveal className="flex flex-col justify-center gap-6.5">
            <h2 className="m-0 font-display text-[clamp(36px,5vw,60px)] font-light leading-[1.05] tracking-[.03em] text-cream uppercase">
              Наш офис
            </h2>
            <div className="flex flex-col gap-1.5">
              <span className="text-[11px] tracking-[.2em] text-muted-2 uppercase">Адрес</span>
              <span className="text-[18px] leading-[1.5] text-cream">{ADDRESS}</span>
            </div>
            <div className="flex flex-col gap-1.5">
              <span className="text-[11px] tracking-[.2em] text-muted-2 uppercase">Телефон</span>
              <a href={PHONE_HREF} className="font-display text-[30px] text-gold">
                {PHONE}
              </a>
            </div>
            <div className="flex flex-col gap-1.5">
              <span className="text-[11px] tracking-[.2em] text-muted-2 uppercase">Часы работы</span>
              <span className="text-base text-cream">Пн–Сб 9:00–19:00, Вс — по записи</span>
            </div>
            <a
              href={WHATSAPP}
              className="flex h-12 w-fit items-center rounded bg-gold px-7 text-[12px] font-medium tracking-[.14em] text-ink uppercase no-underline transition-colors hover:bg-gold-light"
            >
              Написать нам
            </a>
          </Reveal>
        </div>
      </section>
    </>
  );
}
