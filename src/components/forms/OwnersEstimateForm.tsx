"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useLeadSubmit } from "@/hooks/useLeadSubmit";
import { z } from "zod";
import SendError from "./SendError";
import { ERROR_CLASS, FIELD_CLASS, SELECT_CLASS, SUBMIT_CLASS, phoneSchema } from "./shared";
import { Honeypot } from "./Honeypot";

const schema = z.object({
  propertyType: z.string().optional(),
  area: z.string().optional(),
  address: z.string().trim().min(2, "Укажите адрес или ЖК"),
  phone: phoneSchema,
});

type FormValues = z.infer<typeof schema>;

const TYPES = ["Тип: квартира", "Дом", "Таунхаус", "Участок", "Коммерческая"];

export default function OwnersEstimateForm() {
  const { status, submit } = useLeadSubmit("Собственникам: оценка");
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({ resolver: zodResolver(schema) });

  if (status === "sent") {
    return (
      <div className="flex flex-col gap-3">
        <span className="font-script text-4xl text-gold">Спасибо!</span>
        <span className="text-[17px] leading-[1.6] text-cream">Эксперт по оценке свяжется с вами сегодня.</span>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit(submit)}
      className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,180px),1fr))] gap-[22px]"
    >
      <label className="relative block">
        <select className={SELECT_CLASS} defaultValue="" {...register("propertyType")}>
          {TYPES.map((t) => (
            <option key={t} value={t === TYPES[0] ? "" : t}>
              {t}
            </option>
          ))}
        </select>
        <span className="pointer-events-none absolute right-1 top-[18px] h-[7px] w-[7px] rotate-45 border-r border-b border-gold" />
      </label>
      <input placeholder="Площадь, м²" className={`${FIELD_CLASS} min-w-0`} {...register("area")} />
      <div className="col-[1/-1]">
        <input placeholder="Адрес или ЖК" className={FIELD_CLASS} {...register("address")} />
        {errors.address && <p className={ERROR_CLASS}>{errors.address.message}</p>}
      </div>
      <div className="col-[1/-1]">
        <div className="flex items-center gap-2.5 border-b border-cream/22">
          <span className="text-base text-gold">+996</span>
          <input placeholder="555 000 000" className={`${FIELD_CLASS} min-w-0 flex-1 border-0`} {...register("phone")} />
        </div>
        {errors.phone && <p className={ERROR_CLASS}>{errors.phone.message}</p>}
      </div>
      <button type="submit" disabled={isSubmitting} className={`${SUBMIT_CLASS} justify-self-start`}>
        Получить оценку
      </button>
      {status === "error" && <SendError />}
      <span className="col-[1/-1] text-xs leading-[1.5] text-muted-2">
        Нажимая кнопку, вы соглашаетесь на обработку персональных данных
      </span>
      <Honeypot />
    </form>
  );
}
