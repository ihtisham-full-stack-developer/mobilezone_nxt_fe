"use client";

import { useCallback, useEffect, useState } from "react";
import PageHeader from "@/components/layout/PageHeader";
import SaleDetailsModal from "@/components/sales/SaleDetailsModal";
import SaleFormModal from "@/components/sales/SaleFormModal";
import Card from "@/components/ui/Card";
import { getApiErrorMessage } from "@/lib/apiError";
import { notify } from "@/lib/notify";
import { formatSaleDate, formatSalePrice, salePhoneLabel } from "@/lib/sale";
import { deleteSale, getSale, listSales } from "@/service/salesService";
import type { Sale, SalePeriod } from "@/types/sale";

const periods = [
  { label: "All sales", value: "all" },
  { label: "This week", value: "this_week" },
  { label: "This month", value: "this_month" },
  { label: "Last 90 days", value: "last_90_days" },
] as const;

type PeriodFilter = (typeof periods)[number]["value"];

export default function SalesPage() {
  const [sales, setSales] = useState<Sale[]>([]);
  const [period, setPeriod] = useState<PeriodFilter>("all");
  const [loading, setLoading] = useState(true);
  const [openingId, setOpeningId] = useState<number | null>(null);
  const [selected, setSelected] = useState<Sale | null>(null);
  const [editing, setEditing] = useState<Sale | null>(null);
  const [formOpen, setFormOpen] = useState(false);
  const [deleting, setDeleting] = useState(false);

  const load = useCallback(async (signal?: AbortSignal) => {
    setLoading(true);
    try {
      const selectedPeriod = period === "all" ? undefined : (period as SalePeriod);
      const result = await listSales(selectedPeriod, signal);
      if (!signal?.aborted) setSales(result);
    } catch (error) {
      if (!signal?.aborted) {
        notify.error(getApiErrorMessage(error, "Could not load sales."));
      }
    } finally {
      if (!signal?.aborted) setLoading(false);
    }
  }, [period]);

  useEffect(() => {
    const controller = new AbortController();
    load(controller.signal);
    return () => controller.abort();
  }, [load]);

  async function openDetails(id: number) {
    setOpeningId(id);
    try {
      setSelected(await getSale(id));
    } catch (error) {
      notify.error(getApiErrorMessage(error, "Could not load the sale."));
    } finally {
      setOpeningId(null);
    }
  }

  function onSaved(saved: Sale) {
    setSales((current) => {
      const exists = current.some((sale) => sale.id === saved.id);
      return exists
        ? current.map((sale) => (sale.id === saved.id ? saved : sale))
        : [saved, ...current];
    });
    setSelected(saved);
  }

  async function onDelete() {
    if (!selected) return;
    const confirmed = window.confirm(`Delete sale #${selected.id}?`);
    if (!confirmed) return;

    setDeleting(true);
    try {
      await deleteSale(selected.id);
      setSales((current) => current.filter((sale) => sale.id !== selected.id));
      setSelected(null);
      notify.success("Sale deleted.");
    } catch (error) {
      notify.error(getApiErrorMessage(error, "Could not delete the sale."));
    } finally {
      setDeleting(false);
    }
  }

  return (
    <div>
      <PageHeader
        title="Sales"
        subtitle="Recorded phone sales and customer details"
        actionLabel="Record sale"
        onAction={() => {
          setEditing(null);
          setFormOpen(true);
        }}
        extra={
          <select
            value={period}
            onChange={(event) => setPeriod(event.target.value as PeriodFilter)}
            className="h-11 rounded-mz-lg border border-mz-border bg-white px-3 text-sm text-mz-text mz-focus"
            aria-label="Filter sales by period"
          >
            {periods.map((item) => (
              <option key={item.value} value={item.value}>
                {item.label}
              </option>
            ))}
          </select>
        }
      />

      <Card className="p-0">
        <div className="overflow-x-auto">
          <table className="min-w-full text-left text-sm">
            <thead className="bg-mz-bg text-xs uppercase tracking-wide text-mz-muted">
              <tr>
                {[
                  "Sale",
                  "Customer",
                  "Phone",
                  "Contact",
                  "CNIC",
                  "Sale price",
                  "Date",
                ].map((column) => (
                  <th key={column} className="px-5 py-3 font-medium">
                    {column}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr>
                  <td colSpan={7} className="px-5 py-10 text-center text-mz-muted">
                    Loading sales…
                  </td>
                </tr>
              ) : sales.length === 0 ? (
                <tr>
                  <td colSpan={7} className="px-5 py-10 text-center text-mz-muted">
                    No sales found for this period.
                  </td>
                </tr>
              ) : (
                sales.map((sale) => (
                  <tr
                    key={sale.id}
                    className="cursor-pointer border-t border-mz-border hover:bg-mz-bg/80"
                    onClick={() => openDetails(sale.id)}
                    aria-busy={openingId === sale.id}
                  >
                    <td className="px-5 py-3 font-medium">#{sale.id}</td>
                    <td className="px-5 py-3">{sale.customer_name}</td>
                    <td className="px-5 py-3">{salePhoneLabel(sale)}</td>
                    <td className="px-5 py-3 text-mz-muted">{sale.customer_contact}</td>
                    <td className="px-5 py-3 text-mz-muted">{sale.cnic_number}</td>
                    <td className="px-5 py-3 font-medium">
                      {formatSalePrice(sale.sale_price)}
                    </td>
                    <td className="px-5 py-3 text-mz-muted">{formatSaleDate(sale)}</td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </Card>

      {selected && !formOpen ? (
        <SaleDetailsModal
          sale={selected}
          deleting={deleting}
          onClose={() => setSelected(null)}
          onDelete={onDelete}
          onEdit={() => {
            setEditing(selected);
            setFormOpen(true);
          }}
        />
      ) : null}

      {formOpen ? (
        <SaleFormModal
          sale={editing}
          onSaved={onSaved}
          onClose={() => {
            setFormOpen(false);
            setEditing(null);
          }}
        />
      ) : null}
    </div>
  );
}
