"use client";

import { useState } from "react";
import PageHeader from "@/components/layout/PageHeader";
import { CloseIcon, DownloadIcon } from "@/components/icons/nav";
import Badge, { statusTone } from "@/components/ui/Badge";
import Button from "@/components/ui/Button";
import Card from "@/components/ui/Card";
import { recentSales } from "@/data/mock";
import { notify } from "@/lib/notify";

type Sale = (typeof recentSales)[number];

export default function SalesPage() {
  const [selected, setSelected] = useState<Sale | null>(null);

  return (
    <div>
      <PageHeader
        title="Sales"
        subtitle="All recorded invoices"
        extra={
          <div className="flex items-center gap-2">
            <select className="h-11 rounded-mz-lg border border-mz-border bg-white px-3 text-sm text-mz-text mz-focus">
              <option>This week</option>
              <option>This month</option>
              <option>Last 90 days</option>
            </select>
            <Button
              variant="outline"
              onClick={() => notify.info("Export will be connected to the API next.")}
            >
              <DownloadIcon size={16} />
              Export
            </Button>
          </div>
        }
      />

      <Card className="p-0">
        <div className="overflow-x-auto">
          <table className="min-w-full text-left text-sm">
            <thead className="bg-mz-bg text-xs uppercase tracking-wide text-mz-muted">
              <tr>
                {["Invoice", "Customer", "Product", "Payment", "Amount", "Date", "Status"].map((col) => (
                  <th key={col} className="px-5 py-3 font-medium">
                    {col}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {recentSales.map((sale) => (
                <tr
                  key={sale.id}
                  className="cursor-pointer border-t border-mz-border hover:bg-mz-bg/80"
                  onClick={() => setSelected(sale)}
                >
                  <td className="px-5 py-3 font-medium">{sale.id}</td>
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

      {selected && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-mz-bg-dark/40 p-4">
          <div className="w-full max-w-lg rounded-mz-xl border border-mz-border bg-white p-6 shadow-[0_10px_40px_-12px_rgb(15_23_42_/_0.2)]">
            <div className="mb-4 flex items-start justify-between">
              <div>
                <h2 className="text-lg font-semibold">{selected.id}</h2>
                <p className="text-sm text-mz-muted">{selected.date}</p>
              </div>
              <button type="button" onClick={() => setSelected(null)} className="rounded-mz p-1 text-mz-muted hover:bg-mz-bg">
                <CloseIcon />
              </button>
            </div>

            <dl className="grid grid-cols-2 gap-3 text-sm">
              <div>
                <dt className="text-mz-muted">Customer</dt>
                <dd className="font-medium">{selected.customer}</dd>
              </div>
              <div>
                <dt className="text-mz-muted">Phone</dt>
                <dd className="font-medium">{selected.phone}</dd>
              </div>
              <div>
                <dt className="text-mz-muted">CNIC</dt>
                <dd className="font-medium">{selected.cnic}</dd>
              </div>
              <div>
                <dt className="text-mz-muted">Amount</dt>
                <dd className="font-medium">{selected.amount}</dd>
              </div>
              <div className="col-span-2">
                <dt className="text-mz-muted">Product</dt>
                <dd className="font-medium">{selected.product}</dd>
              </div>
            </dl>

            <p className="mt-5 mb-2 text-sm font-medium">CNIC images</p>
            <div className="grid grid-cols-2 gap-3">
              {["Front", "Back"].map((side) => (
                <div
                  key={side}
                  className="flex h-28 items-center justify-center rounded-mz-lg border border-dashed border-mz-border bg-mz-bg text-sm text-mz-muted"
                >
                  CNIC {side}
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
