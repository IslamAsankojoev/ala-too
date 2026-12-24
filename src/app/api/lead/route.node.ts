import { createDeal } from "@/lib/bitrix";
import { leadSchema } from "@/lib/lead";

/*
 * POST /api/lead — заявка с сайта → контакт и сделка в Битрикс24.
 *
 * Расширение .node.ts: файл подключается только в сборке с сервером (build:node, dev).
 * В build:static (output: "export") POST-обработчики не работают, и next.config.ts
 * этот файл не видит — там формы получат 404 и покажут ссылку в WhatsApp.
 */

const WINDOW_MS = 10 * 60_000;
const MAX_PER_WINDOW = 5;
/** Ограничение частоты по IP. В памяти процесса: на нескольких инстансах лимит у каждого свой. */
const hits = new Map<string, number[]>();

function tooMany(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 10_000) hits.clear();
  return recent.length > MAX_PER_WINDOW;
}

export async function POST(request: Request) {
  const parsed = leadSchema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) return Response.json({ ok: false }, { status: 400 });

  // Бот заполнил поле-ловушку: отвечаем «принято», но никуда не отправляем.
  if (parsed.data.website) return Response.json({ ok: true });

  const ip = request.headers.get("x-forwarded-for")?.split(",")[0].trim() || "unknown";
  if (tooMany(ip)) return Response.json({ ok: false }, { status: 429 });

  try {
    await createDeal(parsed.data);
    return Response.json({ ok: true });
  } catch (error) {
    console.error(error instanceof Error ? error.message : "Bitrix: неизвестная ошибка");
    return Response.json({ ok: false }, { status: 502 });
  }
}
