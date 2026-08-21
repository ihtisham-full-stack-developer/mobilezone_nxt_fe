import Link from "next/link";
import Badge, { statusTone } from "@/components/ui/Badge";
import Card from "@/components/ui/Card";
import { ROUTES } from "@/constants/routes";
import { recentSales } from "@/data/mock";

export default function RecentSalesTable() {
  return (
    <Card className="p-0">
      <div className="flex items-center justify-between px-5 py-4">
        <h2 className="text-base font-semibold text-mz-text">Recent sales</h2>
        <Link href={ROUTES.sales} className="text-sm font-medium text-mz-accent hover:text-mz-accent-hover">
          View all
        </Link>
      </div>
      <div className="overflow-x-auto">
        <table className="min-w-full text-left text-sm">
          <thead className="border-y border-mz-border bg-mz-bg text-xs uppercase tracking-wide text-mz-muted">
            <tr>
              <th className="px-5 py-3 font-medium">Invoice</th>
              <th className="px-5 py-3 font-medium">Customer</th>
              <th className="px-5 py-3 font-medium">Product</th>
              <th className="px-5 py-3 font-medium">Payment</th>
              <th className="px-5 py-3 font-medium">Amount</th>
              <th className="px-5 py-3 font-medium">Date</th>
              <th className="px-5 py-3 font-medium">Status</th>
            </tr>
          </thead>
          <tbody>
            {recentSales.map((sale) => (
              <tr key={sale.id} className="border-b border-mz-border last:border-0 hover:bg-mz-bg/80">
                <td className="px-5 py-3 font-medium text-mz-text">{sale.id}</td>
                <td className="px-5 py-3">{sale.customer}</td>
                <td className="px-5 py-3">{sale.product}</td>
                <td className="px-5 py-3">{sale.method}</td>
                <td className="px-5 py-3 font-medium">{sale.amount}</td>
                <td className="px-5 py-3 text-mz-muted">{sale.date}</td>
                <td className="px-5 py-3">
                  <Badge tone={statusTone(sale.status)}>{sale.status}</Badge>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Card>
  );
}
