"use client";

import { useEffect, useMemo, useState } from "react";
import LowStockCard from "@/components/dashboard/LowStockCard";
import RevenueChart from "@/components/dashboard/RevenueChart";
import StatCard from "@/components/dashboard/StatCard";
import { ReportsIcon, SalesIcon, StockIcon, TrendUpIcon } from "@/components/icons/nav";
import PageHeader from "@/components/layout/PageHeader";
import Button from "@/components/ui/Button";
import Card from "@/components/ui/Card";
import { getApiErrorMessage } from "@/lib/apiError";
import { formatDashboardMoney, trendText, trendTone } from "@/lib/dashboard";
import { getDashboard } from "@/service/dashboardService";
import type { Dashboard } from "@/types/dashboard";

const thresholds = [
  { label: "Default threshold", value: "default" },
  { label: "Low stock ≤ 3", value: "3" },
  { label: "Low stock ≤ 5", value: "5" },
  { label: "Low stock ≤ 10", value: "10" },
] as const;

export default function DashboardView() {
  const [dashboard, setDashboard] = useState<Dashboard | null>(null);
  const [threshold, setThreshold] = useState("default");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [retryKey, setRetryKey] = useState(0);

  useEffect(() => {
    const controller = new AbortController();

    async function load() {
      setLoading(true);
      setError("");
      try {
        const selectedThreshold = threshold === "default" ? undefined : Number(threshold);
        const result = await getDashboard(selectedThreshold, controller.signal);
        if (!controller.signal.aborted) setDashboard(result);
      } catch (requestError) {
        if (!controller.signal.aborted) {
          setError(getApiErrorMessage(requestError, "Could not load the dashboard."));
        }
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    }

    load();
    return () => controller.abort();
  }, [retryKey, threshold]);

  const stats = useMemo(() => {
    if (!dashboard) return [];
    const today = dashboard.today_sales;
    const month = dashboard.month_sales;
    const stock = dashboard.total_stock;
    const profit = dashboard.total_profit;

    return [
      {
        id: "today",
        label: "Today's sales",
        value: formatDashboardMoney(today.amount),
        trend: `${today.sales_count} sales · ${trendText(today.trend, today.change_percentage, today.comparison_available, "yesterday")}`,
        tone: trendTone(today.trend, today.comparison_available),
        iconBg: "bg-emerald-50 text-mz-accent",
        icon: <SalesIcon size={18} />,
      },
      {
        id: "month",
        label: "Month's sales",
        value: formatDashboardMoney(month.amount),
        trend: `${month.sales_count} sales · ${trendText(month.trend, month.change_percentage, month.comparison_available, "last month")}`,
        tone: trendTone(month.trend, month.comparison_available),
        iconBg: "bg-sky-50 text-sky-600",
        icon: <TrendUpIcon size={18} />,
      },
      {
        id: "stock",
        label: "Total stock",
        value: stock.count.toLocaleString("en-PK"),
        trend: `${stock.low_stock_items_count.toLocaleString("en-PK")} low-stock items`,
        tone: stock.low_stock_items_count > 0 ? ("warning" as const) : ("success" as const),
        iconBg: "bg-amber-50 text-mz-warning",
        icon: <StockIcon size={18} />,
      },
      {
        id: "profit",
        label: "Total profit",
        value: formatDashboardMoney(profit.amount),
        trend: `${profit.priced_sales_count} priced · ${profit.unpriced_sales_count} unpriced · ${trendText(profit.trend, profit.change_percentage, profit.comparison_available, "last month")}`,
        tone: trendTone(profit.trend, profit.comparison_available),
        iconBg: "bg-violet-50 text-violet-600",
        icon: <ReportsIcon size={18} />,
      },
    ];
  }, [dashboard]);

  return (
    <div>
      <PageHeader
        title="Dashboard"
        subtitle="Sales, stock, and profit at a glance"
        extra={
          <select
            value={threshold}
            onChange={(event) => setThreshold(event.target.value)}
            disabled={loading}
            className="h-11 rounded-mz-lg border border-mz-border bg-white px-3 text-sm text-mz-text mz-focus disabled:opacity-60"
            aria-label="Low-stock threshold"
          >
            {thresholds.map((item) => (
              <option key={item.value} value={item.value}>
                {item.label}
              </option>
            ))}
          </select>
        }
      />

      {loading && !dashboard ? (
        <DashboardSkeleton />
      ) : error && !dashboard ? (
        <Card className="py-12 text-center">
          <p className="text-sm text-mz-danger">{error}</p>
          <Button className="mt-4" onClick={() => setRetryKey((value) => value + 1)}>
            Try again
          </Button>
        </Card>
      ) : dashboard ? (
        <>
          {error ? <p className="mb-4 text-sm text-mz-danger">{error}</p> : null}
          <div
            className={`grid gap-4 sm:grid-cols-2 xl:grid-cols-4 ${loading ? "opacity-60" : ""}`}
          >
            {stats.map((stat) => (
              <StatCard key={stat.id} {...stat} />
            ))}
          </div>

          <div
            className={`mt-6 grid gap-4 xl:grid-cols-[1.4fr_0.8fr] ${loading ? "opacity-60" : ""}`}
          >
            <RevenueChart overview={dashboard.revenue_overview} />
            <LowStockCard stock={dashboard.total_stock} />
          </div>
        </>
      ) : null}
    </div>
  );
}

function DashboardSkeleton() {
  return (
    <>
      <div className="grid animate-pulse gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {[0, 1, 2, 3].map((item) => (
          <Card key={item} className="h-36 bg-white">
            <span className="sr-only">Loading statistic</span>
          </Card>
        ))}
      </div>
      <div className="mt-6 grid animate-pulse gap-4 xl:grid-cols-[1.4fr_0.8fr]">
        <Card className="h-80 bg-white">
          <span className="sr-only">Loading revenue</span>
        </Card>
        <Card className="h-80 bg-white">
          <span className="sr-only">Loading low stock</span>
        </Card>
      </div>
    </>
  );
}
