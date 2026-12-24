import { z } from "zod";
import { phoneSchema } from "@/components/forms/shared";

export type LeadFields = Record<string, string | undefined>;

/** Заявка, как её принимает /api/lead. Одна схема для клиента и сервера. */
export const leadSchema = z.object({
  /** Форма-источник: «Окно заявки», «Контакты» и т. п. */
  source: z.string().trim().min(1).max(100),
  page: z.string().max(300),
  name: z.string().trim().max(100).optional(),
  phone: phoneSchema.max(20),
  /** Остальные поля формы: объект, сообщение и т. п. */
  details: z.record(z.string().max(40), z.string().max(2000)),
  /** Поле-ловушка: люди его не видят, боты заполняют. */
  website: z.string().max(200).optional(),
});

export type Lead = z.infer<typeof leadSchema>;

/**
 * Одна точка отправки заявок со всех форм сайта: шлёт заявку на /api/lead,
 * а сервер создаёт в Битрикс24 контакт и сделку (AGENTS.md, раздел 7).
 * Бросает ошибку, если заявка не принята: форма покажет ссылку в WhatsApp.
 */
export async function submitLead(source: string, fields: LeadFields, website?: string): Promise<void> {
  const { name, phone = "", ...rest } = fields;
  const details = Object.fromEntries(
    Object.entries(rest).filter((e): e is [string, string] => Boolean(e[1]?.trim())),
  );
  const lead: Lead = { source, page: window.location.pathname, name, phone, details, website };

  const res = await fetch("/api/lead", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(lead),
  });
  if (!res.ok) throw new Error(`Заявка не принята: ${res.status}`);
}
