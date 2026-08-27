import type { DashboardTrend } from "@/types/dashboard";

export function formatDashboardMoney(value: string) {
  const amount = Number(value);
  if (!Number.isFinite(amount)) return value;
  return `Rs ${new Intl.NumberFormat("en-PK", { maximumFractionDigits: 2 }).format(amount)}`;
}

export function trendText(
  trend: DashboardTrend,
  percentage: number,
  comparisonAvailable: boolean,
  comparisonLabel: string,
) {
  if (!comparisonAvailable) return `No ${comparisonLabel} comparison`;
  const symbol = trend === "up" ? "↑" : trend === "down" ? "↓" : "→";
  return `${symbol} ${Math.abs(percentage).toLocaleString("en-PK", {
    maximumFractionDigits: 2,
  })}% vs ${comparisonLabel}`;
}

export function trendTone(
  trend: DashboardTrend,
  comparisonAvailable: boolean,
): "success" | "danger" | "muted" {
  if (!comparisonAvailable || trend === "neutral") return "muted";
  return trend === "up" ? "success" : "danger";
}

