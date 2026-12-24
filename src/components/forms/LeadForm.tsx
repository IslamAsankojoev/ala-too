"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useLeadSubmit } from "@/hooks/useLeadSubmit";
import { OBJECTS, objectName } from "@/lib/objects";
import { SHOW } from "@/lib/visibility";
import SendError from "./SendError";
import { ERROR_CLASS, FIELD_CLASS, SELECT_CLASS, SUBMIT_CLASS, nameSchema, phoneSchema } from "./shared";
import { Honeypot } from "./Honeypot";

const schema = z.object({
  name: nameSchema,
  phone: phoneSchema,
  object: z.string().min(1, "Выберите объект"),
  request: z.string().optional(),
});

type FormValues = z.infer<typeof schema>;

// «Что ищете?» скрыто вместе с каталогом (SHOW.catalog): сейчас объекты — это 6 ЖК.
const REQUEST_OPTIONS = [
  "Квартиру в новостройке",
  "Вторичное жильё",
  "Аренду квартиры",
  "Дом или таунхаус",
  "Участок",
  "Коммерческую недвижимость",
];

const ARROW = (
  <span className="pointer-events-none absolute right-1 top-[18px] h-[7px] w-[7px] rotate-45 border-r border-b border-gold" />
);

type Props = {
  /** Откуда заявка — попадёт в заявку. */
  source: string;
  /** slug объекта, выбранного заранее. */
  object?: string;
  /** В окне заявки: кнопка «Закрыть» после отправки. */
  onClose?: () => void;
};

export default function LeadForm({ source, object = "", onClose }: Props) {
  const { status, submit } = useLeadSubmit(source);
  const {
    register,
    handleSubmit,
    getValues,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({ resolver: zodResolver(schema), defaultValues: { object } });

  if (status === "sent") {
    return (
      <div className="flex flex-col gap-3">
        <span className="font-script text-4xl text-gold">Спасибо!</span>
        <span className="text-[17px] leading-[1.6] text-cream">
          Заявка принята. Менеджер свяжется с вами в течение 15 минут в рабочее время.
        </span>
        {onClose && (
          <button type="button" onClick={onClose} className={`${SUBMIT_CLASS} mt-3`}>
            Закрыть
          </button>
        )}
      </div>
    );
  }

  return (
    <form
      noValidate
      onSubmit={handleSubmit((v, e) => submit({ ...v, object: objectName(v.object) }, e))}
      className="flex flex-col gap-[22px]"
    >
      <div>
        <input placeholder="Имя" aria-label="Имя" autoComplete="name" className={FIELD_CLASS} {...register("name")} />
        {errors.name && <p className={ERROR_CLASS}>{errors.name.message}</p>}
      </div>
      <div>
        <div className="flex items-center gap-2.5 border-b border-cream/22">
          <span className="text-base text-gold">+996</span>
          <input
            placeholder="555 000 000"
            aria-label="Телефон"
            type="tel"
            inputMode="tel"
            autoComplete="tel-national"
            className={`${FIELD_CLASS} min-w-0 flex-1 border-0`}
            {...register("phone")}
          />
        </div>
        {errors.phone && <p className={ERROR_CLASS}>{errors.phone.message}</p>}
      </div>
      <div>
        <label className="relative block">
          <select aria-label="Объект" className={SELECT_CLASS} {...register("object")}>
            <option value="" disabled>
              Выберите объект
            </option>
            {OBJECTS.map((o) => (
              <option key={o.slug} value={o.slug}>
                {o.name}
              </option>
            ))}
          </select>
          {ARROW}
        </label>
        {errors.object && <p className={ERROR_CLASS}>{errors.object.message}</p>}
      </div>
      {SHOW.catalog && (
        <label className="relative block">
          <select className={SELECT_CLASS} defaultValue="" {...register("request")}>
            <option value="">Что ищете?</option>
            {REQUEST_OPTIONS.map((o) => (
              <option key={o}>{o}</option>
            ))}
          </select>
          {ARROW}
        </label>
      )}
      <button type="submit" disabled={isSubmitting} className={SUBMIT_CLASS}>
        Оставить заявку
      </button>
      {status === "error" && (
        <SendError
          message={
            objectName(getValues("object"))
              ? `Здравствуйте! Интересует ЖК «${objectName(getValues("object"))}»`
              : "Здравствуйте!"
          }
        />
      )}
      <span className="text-xs leading-[1.5] text-muted-2">
        Нажимая кнопку, вы соглашаетесь на обработку персональных данных в соответствии с{" "}
        <a href="#" className="text-muted underline">
          Политикой конфиденциальности
        </a>
      </span>
      <Honeypot />
    </form>
  );
}
