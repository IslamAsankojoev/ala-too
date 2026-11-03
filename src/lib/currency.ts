export type Currency = "usd" | "som";

const RATE = 87.5;

function group(n: number) {
  return Math.round(n)
    .toString()
    .replace(/\B(?=(\d{3})+(?!\d))/g, " ");
}

export function formatMoney(usd: number, cur: Currency, suffix = "") {
  const formatted =
    cur === "som" ? `${group(usd * RATE)} сом` : `$${group(usd)}`;
  return `${formatted}${suffix}`;
}

export function formatPerM2(usd: number, area: number, cur: Currency, suffix = "") {
  return `${formatMoney(usd / area, cur)}/м²${suffix}`;
}

export const EXCHANGE_RATE = RATE;
