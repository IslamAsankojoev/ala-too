"use client";

import { useState } from "react";
import { submitLead, type LeadFields } from "@/lib/lead";

/** Отправляет форму через общую submitLead() и хранит итог: «Спасибо» или ошибку. */
export function useLeadSubmit(source: string) {
  const [status, setStatus] = useState<"idle" | "sent" | "error">("idle");

  async function submit(fields: LeadFields) {
    try {
      await submitLead(source, fields);
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  }

  return { status, submit };
}
