import { cn } from "@/lib/cn";

type BadgeTone = "success" | "warning" | "danger" | "muted";

const tones: Record<BadgeTone, string> = {
  success: "bg-emerald-50 text-emerald-700",
  warning: "bg-amber-50 text-amber-700",
  danger: "bg-red-50 text-red-700",
  muted: "bg-slate-100 text-slate-600",
};

export function statusTone(status: string): BadgeTone {
  const value = status.toLowerCase().replace(/_/g, " ");
  if (
    value.includes("complete") ||
    value.includes("received") ||
    value.includes("in stock")
  ) {
    return "success";
  }
  if (value.includes("low") || value.includes("pending")) return "warning";
  if (value.includes("out") || value === "sold") return "danger";
  return "muted";
}

export default function Badge({
  children,
  tone = "muted",
}: {
  children: string;
  tone?: BadgeTone;
}) {
  return (
    <span className={cn("inline-flex rounded-full px-2.5 py-0.5 text-xs font-medium", tones[tone])}>
      {children}
    </span>
  );
}
