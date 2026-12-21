import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CATALOG, getObjectById } from "@/lib/data";
import ObjectView from "@/components/catalog/ObjectView";
import { SHOW } from "@/lib/visibility";

export function generateStaticParams() {
  return CATALOG.map((o) => ({ id: String(o.id) }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const o = getObjectById(Number(id));
  return { title: o ? `${o.title} — Ala-Too Realty` : "Объект — Ala-Too Realty" };
}

export default async function ObjectPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  if (!SHOW.catalog) notFound();
  const { id } = await params;
  const o = getObjectById(Number(id));
  if (!o) notFound();
  return <ObjectView o={o} />;
}
