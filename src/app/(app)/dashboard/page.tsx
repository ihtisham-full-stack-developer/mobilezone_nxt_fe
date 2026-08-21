import type { Metadata } from "next";
import StatCard from "@/components/dashboard/StatCard";
import RevenueChart from "@/components/dashboard/RevenueChart";
import PaymentChart from "@/components/dashboard/PaymentChart";
import RecentSalesTable from "@/components/dashboard/RecentSalesTable";
import { ReportsIcon, SalesIcon, StockIcon, TrendUpIcon } from "@/components/icons/nav";
import { stats } from "@/data/mock";

export const metadata: Metadata = {
  title: "Dashboard — MobileZone",
};

const icons = {
  today: <SalesIcon size={18} />,
  month: <TrendUpIcon size={18} />,
  stock: <StockIcon size={18} />,
  profit: <ReportsIcon size={18} />,
};

export default function DashboardPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-xl font-semibold tracking-tight text-mz-text">Dashboard</h1>
        <p className="mt-1 text-sm text-mz-muted">Sales, stock, and profit at a glance</p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((stat) => (
          <StatCard key={stat.id} {...stat} icon={icons[stat.id as keyof typeof icons]} />
        ))}
      </div>

      <div className="grid gap-4 xl:grid-cols-[1.4fr_0.8fr]">
        <RevenueChart />
        <PaymentChart />
      </div>

      <RecentSalesTable />
    </div>
  );
}
