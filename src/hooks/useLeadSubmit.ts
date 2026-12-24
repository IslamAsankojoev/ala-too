"use client";

import { useState, type BaseSyntheticEvent } from "react";
import { submitLead, type LeadFields } from "@/lib/lead";

/** Отправляет форму через общую submitLead() и хранит итог: «Спасибо» или ошибку. */
export function useLeadSubmit(source: string) {
  const [status, setStatus] = useState<"idle" | "sent" | "error">("idle");

  /** Подходит прямо в handleSubmit(submit): вторым аргументом приходит событие формы. */
  async function submit(fields: LeadFields, event?: BaseSyntheticEvent) {
    const form = event?.target as HTMLFormElement | undefined;
    const trap = form?.elements?.namedItem?.("website");
    try {
      await submitLead(source, fields, trap instanceof HTMLInputElement ? trap.value : undefined);
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  }

  return { status, submit };
}
