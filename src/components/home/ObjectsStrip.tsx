"use client";

import { useRef, useState } from "react";
import { flushSync } from "react-dom";
import FallbackImage from "@/components/FallbackImage";
import LeadForm from "@/components/forms/LeadForm";
import { OBJECTS } from "@/lib/objects";

const PLACEHOLDER_BG = "repeating-linear-gradient(135deg,#0C1B20 0 12px,#10232A 12px 24px)";
const SHADE_BG = "linear-gradient(0deg,rgba(0,10,13,.95) 0%,rgba(0,10,13,.45) 45%,rgba(0,10,13,0) 100%)";

/** Наши объекты внизу hero: карточка открывает окно заявки с этим объектом. */
export default function ObjectsStrip() {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const cardRef = useRef<HTMLButtonElement | null>(null);
  const pressedOnBackdrop = useRef(false);
  // id растёт с каждым открытием: форма монтируется заново с выбранным объектом.
  const [request, setRequest] = useState<{ id: number; object: string } | null>(null);

  function open(object: string, card: HTMLButtonElement) {
    cardRef.current = card;
    // Форма должна быть в DOM до showModal(): тогда браузер сам поставит фокус в поле «Имя».
    flushSync(() => setRequest((r) => ({ id: (r?.id ?? 0) + 1, object })));
    dialogRef.current?.showModal();
  }

  const close = () => dialogRef.current?.close();

  return (
    <div id="objects" className="scroll-mt-24">
      <p className="m-0 mb-4 text-[11px] tracking-[.2em] text-muted uppercase">Наши объекты</p>
      <ul className="no-scrollbar -mx-6 flex snap-x snap-mandatory scroll-px-6 gap-3 overflow-x-auto px-6 md:mx-0 md:grid md:grid-cols-3 md:gap-4 md:overflow-visible md:px-0 lg:grid-cols-6">
        {OBJECTS.map((o) => (
          <li key={o.slug} className="w-[68%] flex-shrink-0 snap-start md:w-auto">
            <button
              type="button"
              aria-label={`Оставить заявку: ЖК «${o.name}»`}
              onClick={(e) => open(o.slug, e.currentTarget)}
              className="group relative block h-[clamp(200px,32vh,280px)] w-full cursor-pointer overflow-hidden rounded-lg border-0 bg-panel p-0 text-left focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-gold md:h-[clamp(140px,22vh,220px)]"
            >
              <span
                aria-hidden
                className="absolute inset-0 flex items-center justify-center p-4 text-center font-mono text-[11px] tracking-[.08em] text-muted-3 uppercase"
                style={{ background: PLACEHOLDER_BG }}
              >
                {o.name}
              </span>
              {o.cover && (
                <FallbackImage
                  src={o.cover}
                  alt={`ЖК «${o.name}»`}
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-105"
                />
              )}
              <span aria-hidden className="absolute inset-x-0 bottom-0 h-3/4" style={{ background: SHADE_BG }} />
              <span className="absolute inset-x-0 bottom-0 p-4 font-display text-[clamp(18px,1.5vw,23px)] leading-[1.1] tracking-[.03em] text-cream uppercase transition-colors duration-300 group-hover:text-gold">
                {o.name}
              </span>
            </button>
          </li>
        ))}
      </ul>

      <dialog
        ref={dialogRef}
        aria-labelledby="lead-dialog-title"
        onClose={() => cardRef.current?.focus({ preventScroll: true })}
        // Клик по фону закрывает окно, но не если нажали внутри и отпустили снаружи (выделение текста).
        onPointerDown={(e) => (pressedOnBackdrop.current = e.target === e.currentTarget)}
        onClick={(e) => {
          if (pressedOnBackdrop.current && e.target === e.currentTarget) close();
        }}
        className="m-0 h-dvh max-h-none w-full max-w-none border-0 bg-panel p-0 text-cream backdrop:bg-ink/80 sm:m-auto sm:h-fit sm:max-h-[calc(100dvh-48px)] sm:w-[min(460px,calc(100vw-48px))] sm:rounded-lg"
      >
        <div className="relative flex min-h-full flex-col gap-7 p-7 pt-16 sm:p-10 sm:pt-12">
          <div className="flex flex-col gap-2 pr-10">
            <h2
              id="lead-dialog-title"
              className="m-0 font-display text-[clamp(28px,3vw,36px)] font-light leading-[1.1] tracking-[.03em] text-cream uppercase"
            >
              Оставить заявку
            </h2>
            <p className="m-0 text-[15px] leading-[1.6] text-muted">Менеджер перезвонит и расскажет об объекте</p>
          </div>
          {request && <LeadForm key={request.id} object={request.object} source="Окно заявки" onClose={close} />}
          {/* Крестик последний в DOM, чтобы первым фокус получило поле «Имя». */}
          <button
            type="button"
            onClick={close}
            aria-label="Закрыть"
            className="absolute top-4 right-4 flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-cream/20 bg-transparent text-cream transition-colors hover:border-gold hover:text-gold"
          >
            <svg width={16} height={16} viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth={1.4} aria-hidden>
              <path d="M2 2l12 12M14 2L2 14" />
            </svg>
          </button>
        </div>
      </dialog>
    </div>
  );
}
