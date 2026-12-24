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
  message: z.string().optional(),
});

type FormValues = z.infer<typeof schema>;

export default function ContactForm() {
  const { status, submit } = useLeadSubmit("Контакты");
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({ resolver: zodResolver(schema) });

  if (status === "sent") {
    return (
      <div className="flex flex-col gap-3 rounded-lg bg-panel p-12">
        <span className="font-script text-[40px] text-gold">Спасибо!</span>
        <span className="text-[17px] leading-[1.6] text-cream">Сообщение отправлено. Скоро ответим.</span>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit(submit)}
      className="flex flex-col gap-[22px] rounded-lg bg-panel p-7 md:p-12"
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
      <textarea rows={3} placeholder="Сообщение" className={`${FIELD_CLASS} resize-y`} {...register("message")} />
      <button type="submit" disabled={isSubmitting} className={`${SUBMIT_CLASS} self-start`}>
        Отправить
      </button>
      {status === "error" && <SendError />}
      <span className="text-xs leading-[1.5] text-muted-2">
        Нажимая кнопку, вы соглашаетесь на обработку персональных данных
      </span>
      <Honeypot />
    </form>
  );
}
