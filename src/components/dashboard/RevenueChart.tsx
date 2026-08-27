"use client";

import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import Card from "@/components/ui/Card";
import { formatDashboardMoney } from "@/lib/dashboard";
import type { DashboardRevenueOverview } from "@/types/dashboard";

function formatDate(value: string, includeYear = false) {
  const date = new Date(`${value}T00:00:00`);
  if (Number.isNaN(date.getTime())) return value;
  return new Intl.DateTimeFormat("en-PK", {
    day: "numeric",
    month: "short",
    year: includeYear ? "numeric" : undefined,
  }).format(date);
}

function periodLabel(value: string) {
  return value.replace(/_/g, " ").replace(/^./, (character) => character.toUpperCase());
}

export default function RevenueChart({ overview }: { overview: DashboardRevenueOverview }) {
  const points = overview.points.map((point) => ({
    ...point,
    label: formatDate(point.date),
    value: Number(point.revenue),
  }));

  return (
    <Card className="h-full">
      <div className="mb-4 flex flex-wrap items-start justify-between gap-3">
        <div>
          <h2 className="text-base font-semibold text-mz-text">Revenue overview</h2>
          <p className="text-sm text-mz-muted">
            {formatDate(overview.start_date, true)} – {formatDate(overview.end_date, true)}
          </p>
        </div>
        <div className="text-right">
          <p className="font-semibold text-mz-text">{formatDashboardMoney(overview.total)}</p>
          <p className="text-xs text-mz-muted">{periodLabel(overview.period)}</p>
        </div>
      </div>

      {points.length === 0 ? (
        <div className="flex h-64 items-center justify-center rounded-mz-lg bg-mz-bg text-sm text-mz-muted">
          No revenue recorded for this period.
        </div>
      ) : (
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={points}>
              <defs>
                <linearGradient id="revenueFill" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#059669" stopOpacity={0.28} />
                  <stop offset="100%" stopColor="#059669" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid stroke="#E2E8F0" vertical={false} />
              <XAxis
                dataKey="label"
                tick={{ fill: "#64748B", fontSize: 12 }}
                axisLine={false}
                tickLine={false}
              />
              <YAxis
                tick={{ fill: "#64748B", fontSize: 12 }}
                axisLine={false}
                tickLine={false}
                tickFormatter={(value) => `${Math.round(Number(value) / 1000)}k`}
              />
              <Tooltip
                contentStyle={{ borderRadius: 12, borderColor: "#E2E8F0" }}
                formatter={(value, name, item) => {
                  if (name !== "value") return [String(value), name];
                  return [
                    `${formatDashboardMoney(String(value))} · ${item.payload.sales_count} sales`,
                    "Revenue",
                  ];
                }}
              />
              <Area
                type="monotone"
                dataKey="value"
                stroke="#059669"
                strokeWidth={2.5}
                fill="url(#revenueFill)"
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      )}
    </Card>
  );
}
