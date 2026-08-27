import { API_ORIGIN } from "@/constants/api";
import type { Purchase } from "@/types/purchase";

export function purchasePhoneLabel(purchase: Purchase) {
  return [purchase.phone.brand, purchase.phone.model_name, purchase.phone.storage]
    .filter(Boolean)
    .join(" ");
}

export function formatPurchasePrice(value: string) {
  const amount = Number(value);
  if (!Number.isFinite(amount)) return value;
  return `Rs ${new Intl.NumberFormat("en-PK", { maximumFractionDigits: 2 }).format(amount)}`;
}

export function formatPurchaseDate(purchase: Purchase) {
  const value = purchase.created_at ?? purchase.purchase_date;
  if (!value) return "—";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return value;
  return new Intl.DateTimeFormat("en-PK", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  }).format(date);
}

export function purchaseMediaUrl(value: string | null) {
  if (!value) return null;
  try {
    return new URL(value, `${API_ORIGIN}/`).toString();
  } catch {
    return value;
  }
}

