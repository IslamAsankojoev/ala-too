import { WHATSAPP } from "@/lib/data";
import { ERROR_CLASS } from "./shared";

/** Заявка не ушла: введённое остаётся в форме, а написать можно в WhatsApp. */
export default function SendError({ message = "Здравствуйте!" }: { message?: string }) {
  return (
    <p role="alert" className={`m-0 ${ERROR_CLASS}`}>
      Не получилось отправить заявку.{" "}
      <a href={`${WHATSAPP}?text=${encodeURIComponent(message)}`} className="text-gold underline">
        Напишите нам в WhatsApp
      </a>
    </p>
  );
}
