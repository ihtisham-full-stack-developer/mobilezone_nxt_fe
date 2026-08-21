"use client";

import PageHeader from "@/components/layout/PageHeader";
import { DownloadIcon } from "@/components/icons/nav";
import Badge, { statusTone } from "@/components/ui/Badge";
import Button from "@/components/ui/Button";
import Card from "@/components/ui/Card";
import { purchases } from "@/data/mock";
import { notify } from "@/lib/notify";

export default function PurchasesPage() {
  return (
    <div>
      <PageHeader
        title="Purchases"
        subtitle="Stock received from suppliers"
        extra={
          <Button
            variant="outline"
            onClick={() => notify.info("Export will be connected to the API next.")}
          >
            <DownloadIcon size={16} />
            Export
          </Button>
        }
        actionLabel="Add purchase"
        onAction={() => notify.info("Add purchase will be wired to the API next.")}
      />

      <Card className="p-0">
        <div className="overflow-x-auto">
          <table className="min-w-full text-left text-sm">
            <thead className="bg-mz-bg text-xs uppercase tracking-wide text-mz-muted">
              <tr>
                {["PO", "Supplier", "Product", "Qty", "Amount", "Date", "Status"].map((col) => (
                  <th key={col} className="px-5 py-3 font-medium">
                    {col}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {purchases.map((row) => (
                <tr key={row.id} className="border-t border-mz-border hover:bg-mz-bg/80">
                  <td className="px-5 py-3 font-medium">{row.id}</td>
                  <td className="px-5 py-3">{row.supplier}</td>
                  <td className="px-5 py-3">{row.product}</td>
                  <td className="px-5 py-3">{row.qty}</td>
                  <td className="px-5 py-3 font-medium">{row.amount}</td>
                  <td className="px-5 py-3 text-mz-muted">{row.date}</td>
                  <td className="px-5 py-3">
                    <Badge tone={statusTone(row.status)}>{row.status}</Badge>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}
