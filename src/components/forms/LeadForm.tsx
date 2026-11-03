"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { ERROR_CLASS, FIELD_CLASS, SELECT_CLASS, SUBMIT_CLASS, nameSchema, phoneSchema } from "./shared";

const schema = z.object({
  name: nameSchema,
  phone: phoneSchema,
  request: z.string().optional(),
});

type FormValues = z.infer<typeof schema>;

const REQUEST_OPTIONS = [
  "Квартиру в новостройке",
  "Вторичное жильё",
  "Аренду квартиры",
  "Дом или таунхаус",
  "Участок",
  "Коммерческую недвижимость",
];

export default function LeadForm() {
  const [sent, setSent] = useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({ resolver: zodResolver(schema) });

  if (sent) {
    return (
      <div className="flex flex-col gap-3">
        <span className="font-script text-4xl text-gold">Спасибо!</span>
        <span className="text-[17px] leading-[1.6] text-cream">
          Заявка принята. Эксперт свяжется с вами в течение 15 минут.
        </span>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(() => setSent(true))} className="flex flex-col gap-[22px]">
      <div>
        <input placeholder="Имя" className={FIELD_CLASS} {...register("name")} />
        {errors.name && <p className={ERROR_CLASS}>{errors.name.message}</p>}
      </div>
      <div className="flex items-center gap-2.5 border-b border-cream/22">
        <span className="text-base text-gold">+996</span>
        <input placeholder="555 000 000" className={`${FIELD_CLASS} flex-1 border-0`} {...register("phone")} />
      </div>
      {errors.phone && <p className={ERROR_CLASS}>{errors.phone.message}</p>}
      <label className="relative block">
        <select className={SELECT_CLASS} defaultValue="" {...register("request")}>
          <option value="">Что ищете?</option>
          {REQUEST_OPTIONS.map((o) => (
            <option key={o}>{o}</option>
          ))}
        </select>
        <span className="pointer-events-none absolute right-1 top-[18px] h-[7px] w-[7px] rotate-45 border-r border-b border-gold" />
      </label>
      <button type="submit" disabled={isSubmitting} className={SUBMIT_CLASS}>
        Оставить заявку
      </button>
      <span className="text-xs leading-[1.5] text-muted-2">
        Нажимая кнопку, вы соглашаетесь на обработку персональных данных в соответствии с{" "}
        <a href="#" className="text-muted underline">
          Политикой конфиденциальности
        </a>
      </span>
    </form>
  );
}
