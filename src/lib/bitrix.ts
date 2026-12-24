import type { Lead } from "./lead";

/**
 * Битрикс24 через входящий вебхук (права: только CRM). Только для сервера:
 * адрес вебхука — секрет, он берётся из BITRIX_WEBHOOK_URL и на клиент не попадает.
 */

const LABELS: Record<string, string> = {
  object: "Объект",
  message: "Сообщение",
  query: "Запрос",
  request: "Что ищете",
  propertyType: "Тип недвижимости",
  area: "Площадь",
  address: "Адрес или ЖК",
};

type BitrixResponse<T> = { result?: T; error?: string; error_description?: string };

async function call<T>(method: string, params: object): Promise<T> {
  const base = process.env.BITRIX_WEBHOOK_URL;
  if (!base) throw new Error("BITRIX_WEBHOOK_URL не задан");

  const res = await fetch(base.replace(/\/?$/, "/") + method, {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify(params),
    signal: AbortSignal.timeout(10_000),
  });
  const data = (await res.json().catch(() => ({}))) as BitrixResponse<T>;
  if (!res.ok || data.error || data.result === undefined) {
    // Только метод и код ошибки: имя и телефон в логи не пишем.
    throw new Error(`Bitrix ${method}: ${res.status} ${data.error ?? ""} ${data.error_description ?? ""}`.trim());
  }
  return data.result;
}

/** Контакт с этим телефоном: находит существующий, иначе создаёт. */
async function contactId(name: string, phone: string): Promise<number> {
  const found = await call<{ CONTACT?: number[] } | []>("crm.duplicate.findbycomm", {
    entity_type: "CONTACT",
    type: "PHONE",
    values: [phone],
  });
  const existing = Array.isArray(found) ? undefined : found.CONTACT?.[0];
  if (existing) return existing;

  return call<number>("crm.contact.add", {
    fields: {
      NAME: name,
      PHONE: [{ VALUE: phone, VALUE_TYPE: "WORK" }],
      SOURCE_ID: "WEB",
      OPENED: "Y",
    },
  });
}

/** Создаёт сделку «Лид с сайта: <объект>» и привязывает к ней контакт с именем и телефоном. Возвращает id сделки. */
export async function createDeal(lead: Lead): Promise<number> {
  const phone = "+996" + lead.phone.replace(/\D/g, "");
  const contact = await contactId(lead.name || "Без имени", phone);

  const { object, ...rest } = lead.details;
  const comments = [
    `Форма: ${lead.source}`,
    `Страница: ${lead.page}`,
    ...Object.entries(rest).map(([k, v]) => `${LABELS[k] ?? k}: ${v}`),
  ].join("\n");

  return call<number>("crm.deal.add", {
    fields: {
      TITLE: `${object || lead.source}`,
      CONTACT_IDS: [contact],
      SOURCE_ID: "WEB",
      SOURCE_DESCRIPTION: `Сайт, форма «${lead.source}»`,
      COMMENTS: comments,
      OPENED: "Y",
    },
    params: { REGISTER_SONET_EVENT: "Y" },
  });
}
