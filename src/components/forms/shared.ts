import { z } from "zod";

export const nameSchema = z.string().trim().min(2, "Укажите имя");
export const phoneSchema = z
  .string()
  .trim()
  .min(7, "Укажите номер телефона")
  .regex(/^[0-9\s]+$/, "Только цифры");

export const FIELD_CLASS =
  "w-full bg-transparent border-0 border-b border-cream/22 text-cream text-base py-3 outline-none placeholder:text-muted-5";

export const SELECT_CLASS =
  "w-full appearance-none bg-transparent border-0 border-b border-cream/22 text-cream text-base py-3 pr-6 outline-none";

export const ERROR_CLASS = "text-xs text-[#d98a8a]";

export const SUBMIT_CLASS =
  "self-start h-12 px-[30px] rounded border-none bg-gold text-ink text-[12px] font-medium tracking-[.14em] uppercase cursor-pointer transition-colors hover:bg-gold-light disabled:opacity-60 disabled:cursor-not-allowed";
