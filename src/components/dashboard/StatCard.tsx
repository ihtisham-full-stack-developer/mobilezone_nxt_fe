import type { ReactNode } from "react";
import Card from "@/components/ui/Card";
import { cn } from "@/lib/cn";

type StatCardProps = {
  label: string;
  value: string;
  trend: string;
  tone: "success" | "warning" | "danger" | "muted";
  iconBg: string;
  icon: ReactNode;
};

export default function StatCard({ label, value, trend, tone, iconBg, icon }: StatCardProps) {
  const trendColor = {
    success: "text-mz-success",
    warning: "text-mz-warning",
    danger: "text-mz-danger",
    muted: "text-mz-muted",
  }[tone];

  return (
    <Card className="p-4">
      <div className="flex items-start justify-between">
        <p className="text-sm text-mz-muted">{label}</p>
        <span className={cn("flex h-9 w-9 items-center justify-center rounded-mz", iconBg)}>
          {icon}
        </span>
      </div>
      <p className="mt-3 text-2xl font-semibold tracking-tight text-mz-text">{value}</p>
      <p className={cn("mt-2 text-xs font-medium", trendColor)}>
        {trend}
      </p>
    </Card>
  );
}
