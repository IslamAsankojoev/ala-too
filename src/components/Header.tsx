"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { INSTAGRAM, NAV_LINKS, PHONE, PHONE_HREF, TELEGRAM, WHATSAPP } from "@/lib/data";
import { InstagramIcon, PhoneIcon, TelegramIcon, WhatsAppIcon } from "./icons";

const OVERLAY_PATHS = ["/", "/owners", "/about"];
const LANGS = ["RU", "KG", "EN"] as const;

function activeKeyFor(pathname: string) {
  if (pathname.startsWith("/catalog")) return "catalog";
  if (pathname.startsWith("/owners")) return "owners";
  if (pathname.startsWith("/about")) return "about";
  if (pathname.startsWith("/contacts")) return "contacts";
  return "home";
}

export default function Header() {
  const pathname = usePathname();
  const overlay = OVERLAY_PATHS.includes(pathname);
  const active = activeKeyFor(pathname);

  const [mobile, setMobile] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [lang, setLang] = useState<(typeof LANGS)[number]>("RU");

  useEffect(() => {
    const onChange = () => {
      setMobile(window.innerWidth < 1180);
      setScrolled(window.scrollY > 40);
    };
    onChange();
    window.addEventListener("resize", onChange);
    window.addEventListener("scroll", onChange, { passive: true });
    return () => {
      window.removeEventListener("resize", onChange);
      window.removeEventListener("scroll", onChange);
    };
  }, []);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- closes the mobile menu on navigation
    setOpen(false);
  }, [pathname]);

  const solid = !overlay || scrolled || open;
  const bg = solid ? "rgba(0,10,13,.94)" : "rgba(0,10,13,0)";
  const line = solid ? "rgba(240,234,227,.08)" : "rgba(240,234,227,0)";
  const spacer = !overlay;

  return (
    <>
      <div
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          zIndex: 100,
          background: bg,
          backdropFilter: "blur(12px)",
          WebkitBackdropFilter: "blur(12px)",
          borderBottom: `1px solid ${line}`,
          transition: "background .4s ease, border-color .4s ease",
        }}
      >
        <div className="mx-auto flex max-w-[1320px] items-center justify-between gap-6 px-6 py-3.5">
          <Link href="/" className="flex flex-shrink-0 items-center gap-3.5 no-underline">
            <span className="flex flex-col items-center leading-none">
              <span className="font-display text-[27px] font-normal tracking-[.08em] text-cream">ALA-TOO</span>
              <span className="mt-[5px] pl-[.62em] font-sans text-[9px] tracking-[.62em] text-gold">REALTY</span>
            </span>
            <span className="hidden h-[30px] w-px bg-cream/18 sm:block" />
            <span className="hidden w-[92px] text-[11px] leading-[1.35] text-muted sm:block">Агентство недвижимости</span>
          </Link>

          {!mobile && (
            <>
              <nav className="flex gap-8">
                {NAV_LINKS.map((n) => (
                  <Link
                    key={n.k}
                    href={n.h}
                    className={`border-b pb-1.5 text-[12px] tracking-[.14em] uppercase no-underline transition-colors ${
                      n.k === active ? "border-gold text-gold" : "border-transparent text-cream hover:text-gold"
                    }`}
                  >
                    {n.t}
                  </Link>
                ))}
              </nav>
              <div className="flex items-center gap-[22px]">
                <div className="flex gap-2">
                  {[
                    { href: WHATSAPP, title: "WhatsApp", Icon: WhatsAppIcon },
                    { href: TELEGRAM, title: "Telegram", Icon: TelegramIcon },
                    { href: INSTAGRAM, title: "Instagram", Icon: InstagramIcon },
                  ].map(({ href, title, Icon }) => (
                    <a
                      key={title}
                      href={href}
                      title={title}
                      className="flex h-9 w-9 items-center justify-center rounded-full border border-gold/45 text-gold transition-colors hover:bg-gold hover:text-ink"
                    >
                      <Icon />
                    </a>
                  ))}
                </div>
                <div className="flex flex-col gap-1">
                  <a href={PHONE_HREF} className="whitespace-nowrap font-sans text-[15px] text-cream no-underline">
                    {PHONE}
                  </a>
                  <span className="flex items-center gap-[7px] font-sans text-[11px] text-muted">
                    <span className="h-1.5 w-1.5 rounded-full bg-online shadow-[0_0_0_3px_rgba(76,195,138,.18)]" />
                    Сейчас работаем
                  </span>
                </div>
                <div className="flex gap-2.5 border-l border-cream/14 pl-[18px]">
                  {LANGS.map((l) => (
                    <button
                      key={l}
                      onClick={() => setLang(l)}
                      className="cursor-pointer border-none bg-transparent p-1 font-sans text-[12px] tracking-[.1em]"
                      style={{ color: l === lang ? "#BF9E77" : "#8A9294" }}
                    >
                      {l}
                    </button>
                  ))}
                </div>
              </div>
            </>
          )}

          {mobile && (
            <div className="flex items-center gap-2.5">
              <a
                href={PHONE_HREF}
                className="flex h-11 w-11 items-center justify-center rounded-full border border-gold/45 text-gold"
              >
                <PhoneIcon />
              </a>
              <button
                onClick={() => setOpen((v) => !v)}
                aria-label="Меню"
                className="flex h-11 w-11 flex-col items-center justify-center gap-1.5 rounded-full border border-cream/25 bg-transparent"
              >
                <span
                  className="h-px w-[18px] bg-cream transition-transform duration-300"
                  style={{ transform: open ? "translateY(3.5px) rotate(45deg)" : "none" }}
                />
                <span
                  className="h-px w-[18px] bg-cream transition-transform duration-300"
                  style={{ transform: open ? "translateY(-3.5px) rotate(-45deg)" : "none" }}
                />
              </button>
            </div>
          )}
        </div>

        {open && (
          <div className="flex h-[calc(100vh-73px)] flex-col gap-9 overflow-auto border-t border-cream/8 px-6 pt-8 pb-12">
            <nav className="flex flex-col gap-[18px]">
              {NAV_LINKS.map((n) => (
                <Link
                  key={n.k}
                  href={n.h}
                  // «Объекты» ведёт на /#objects: на главной путь не меняется, поэтому закрываем меню сами.
                  onClick={() => setOpen(false)}
                  className="font-display text-[38px] font-light tracking-[.03em] uppercase no-underline"
                  style={{ color: n.k === active ? "#BF9E77" : "#F0EAE3" }}
                >
                  {n.t}
                </Link>
              ))}
            </nav>
            <div className="flex flex-col gap-1.5">
              <a href={PHONE_HREF} className="font-sans text-xl text-cream no-underline">
                {PHONE}
              </a>
              <span className="flex items-center gap-[7px] font-sans text-xs text-muted">
                <span className="h-1.5 w-1.5 rounded-full bg-online" />
                Сейчас работаем · Пн–Сб 9:00–19:00
              </span>
            </div>
            <div className="flex flex-wrap gap-2.5">
              <a href={WHATSAPP} className="rounded bg-gold px-[18px] py-[13px] font-sans text-[12px] tracking-[.14em] text-ink uppercase">
                WhatsApp
              </a>
              <a href={TELEGRAM} className="rounded border border-gold/50 px-[18px] py-[13px] font-sans text-[12px] tracking-[.14em] text-gold uppercase">
                Telegram
              </a>
              <a href={INSTAGRAM} className="rounded border border-gold/50 px-[18px] py-[13px] font-sans text-[12px] tracking-[.14em] text-gold uppercase">
                Instagram
              </a>
            </div>
            <div className="flex gap-[18px]">
              {LANGS.map((l) => (
                <button
                  key={l}
                  onClick={() => setLang(l)}
                  className="cursor-pointer border-none bg-transparent py-2 font-sans text-sm tracking-[.1em]"
                  style={{ color: l === lang ? "#BF9E77" : "#8A9294" }}
                >
                  {l}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      {spacer && <div className="h-[73px]" />}

      {mobile && (
        <a
          href={WHATSAPP}
          aria-label="WhatsApp"
          className="fixed right-[18px] bottom-[18px] z-[99] flex h-[58px] w-[58px] items-center justify-center rounded-full bg-gold text-ink shadow-[0_10px_30px_rgba(0,0,0,.45)]"
        >
          <WhatsAppIcon size={26} />
        </a>
      )}
    </>
  );
}
