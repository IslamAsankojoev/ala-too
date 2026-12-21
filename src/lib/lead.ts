export type LeadFields = Record<string, string | undefined>;

/**
 * Одна точка отправки заявок со всех форм сайта.
 *
 * Пока заявка только выводится в консоль браузера (решение владельца сайта, 21.12.2026).
 * Когда выберут канал (Telegram или Bitrix24), отправка в него будет здесь — через Route Handler,
 * чтобы токены не попали на клиент (AGENTS.md, раздел 7).
 */
export async function submitLead(source: string, fields: LeadFields): Promise<void> {
  const { phone, ...rest } = fields;
  console.info("Заявка", {
    form: source,
    ...rest,
    phone: phone && `+996 ${phone}`,
    page: window.location.pathname,
    time: new Date().toISOString(),
  });
}
