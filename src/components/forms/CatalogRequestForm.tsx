"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useLeadSubmit } from "@/hooks/useLeadSubmit";
import { z } from "zod";
import SendError from "./SendError";
import { ERROR_CLASS, FIELD_CLASS, SUBMIT_CLASS, nameSchema, phoneSchema } from "./shared";
import { Honeypot } from "./Honeypot";

const schema = z.object({
  name: nameSchema,
  phone: phoneSchema,
  query: z.string().optional(),
});

type FormValues = z.infer<typeof schema>;

export default function CatalogRequestForm() {
  const { status, submit } = useLeadSubmit("Каталог: подборка");
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({ resolver: zodResolver(schema) });

  if (status === "sent") {
    return (
      <div className="flex flex-col gap-3">
        <span className="font-script text-4xl text-gold">Спасибо!</span>
        <span className="text-[17px] leading-[1.6] text-cream">Подборка придёт в WhatsApp в течение часа.</span>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit(submit)}
      className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,200px),1fr))] gap-[22px]"
    >
      <div>
        <input placeholder="Имя" className={FIELD_CLASS} {...register("name")} />
        {errors.name && <p className={ERROR_CLASS}>{errors.name.message}</p>}
      </div>
      <div>
        <div className="flex items-center gap-2.5 border-b border-cream/22">
          <span className="text-base text-gold">+996</span>
          <input placeholder="555 000 000" className={`${FIELD_CLASS} min-w-0 flex-1 border-0`} {...register("phone")} />
        </div>
        {errors.phone && <p className={ERROR_CLASS}>{errors.phone.message}</p>}
      </div>
      <input
        placeholder="Что ищете: район, бюджет, комнаты"
        className={`${FIELD_CLASS} col-[1/-1]`}
        {...register("query")}
      />
      <div className="col-[1/-1] flex flex-wrap items-center gap-4 gap-x-6">
        <button type="submit" disabled={isSubmitting} className={SUBMIT_CLASS}>
          Получить подборку
        </button>
        {status === "error" && <SendError />}
        <span className="flex-1 min-w-[220px] text-xs leading-[1.5] text-muted-2">
          Нажимая кнопку, вы соглашаетесь на обработку персональных данных
        </span>
      </div>
      <Honeypot />
    </form>
  );
}
