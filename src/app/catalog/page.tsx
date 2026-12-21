import type { Metadata } from "next";
import { notFound } from "next/navigation";
import CatalogBrowser from "@/components/catalog/CatalogBrowser";
import CatalogRequestForm from "@/components/forms/CatalogRequestForm";
import { SHOW } from "@/lib/visibility";

export const metadata: Metadata = {
  title: "Каталог недвижимости — Ala-Too Realty",
};

export default function CatalogPage() {
  if (!SHOW.catalog) notFound();
  return (
    <>
      <CatalogBrowser />

      <section className="py-[clamp(88px,11vw,140px)]">
        <div className="mx-auto max-w-[1200px] px-6">
          <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,360px),1fr))] items-center gap-x-16 gap-y-10 rounded-lg bg-panel p-8 md:p-16">
            <div className="flex flex-col gap-4.5">
              <h2 className="m-0 font-display text-[clamp(32px,3.8vw,48px)] font-light leading-[1.08] tracking-[.03em] text-cream uppercase">
                Не нашли подходящий вариант?
              </h2>
              <p className="m-0 text-[15px] leading-[1.6] text-muted">
                Расскажите, что ищете, — подберём объекты из закрытой базы агентства и пришлём подборку в WhatsApp.
              </p>
            </div>
            <CatalogRequestForm />
          </div>
        </div>
      </section>
    </>
  );
}
