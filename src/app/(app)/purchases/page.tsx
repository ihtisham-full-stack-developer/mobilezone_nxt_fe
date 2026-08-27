"use client";

import { useCallback, useEffect, useState } from "react";
import PageHeader from "@/components/layout/PageHeader";
import PurchaseDetailsModal from "@/components/purchases/PurchaseDetailsModal";
import PurchaseFormModal from "@/components/purchases/PurchaseFormModal";
import Card from "@/components/ui/Card";
import { getApiErrorMessage } from "@/lib/apiError";
import { notify } from "@/lib/notify";
import {
  formatPurchaseDate,
  formatPurchasePrice,
  purchasePhoneLabel,
} from "@/lib/purchase";
import {
  deletePurchase,
  getPurchase,
  listPurchases,
} from "@/service/purchasesService";
import type { Purchase, PurchasePeriod } from "@/types/purchase";

const periods = [
  { label: "All purchases", value: "all" },
  { label: "This week", value: "this_week" },
  { label: "This month", value: "this_month" },
  { label: "Last 90 days", value: "last_90_days" },
] as const;

type PeriodFilter = (typeof periods)[number]["value"];

export default function PurchasesPage() {
  const [purchases, setPurchases] = useState<Purchase[]>([]);
  const [period, setPeriod] = useState<PeriodFilter>("all");
  const [loading, setLoading] = useState(true);
  const [openingId, setOpeningId] = useState<number | null>(null);
  const [selected, setSelected] = useState<Purchase | null>(null);
  const [editing, setEditing] = useState<Purchase | null>(null);
  const [formOpen, setFormOpen] = useState(false);
  const [deleting, setDeleting] = useState(false);

  const load = useCallback(async (signal?: AbortSignal) => {
    setLoading(true);
    try {
      const selectedPeriod = period === "all" ? undefined : (period as PurchasePeriod);
      const result = await listPurchases(selectedPeriod, signal);
      if (!signal?.aborted) setPurchases(result);
    } catch (error) {
      if (!signal?.aborted) {
        notify.error(getApiErrorMessage(error, "Could not load purchases."));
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
      setSelected(await getPurchase(id));
    } catch (error) {
      notify.error(getApiErrorMessage(error, "Could not load the purchase."));
    } finally {
      setOpeningId(null);
    }
  }

  function onSaved(saved: Purchase) {
    setPurchases((current) => {
      const exists = current.some((purchase) => purchase.id === saved.id);
      return exists
        ? current.map((purchase) => (purchase.id === saved.id ? saved : purchase))
        : [saved, ...current];
    });
    setSelected(saved);
  }

  async function onDelete() {
    if (!selected) return;
    const confirmed = window.confirm(`Delete purchase #${selected.id}?`);
    if (!confirmed) return;

    setDeleting(true);
    try {
      await deletePurchase(selected.id);
      setPurchases((current) => current.filter((purchase) => purchase.id !== selected.id));
      setSelected(null);
      notify.success("Purchase deleted.");
    } catch (error) {
      notify.error(getApiErrorMessage(error, "Could not delete the purchase."));
    } finally {
      setDeleting(false);
    }
  }

  return (
    <div>
      <PageHeader
        title="Purchases"
        subtitle="Phone purchases and supplier details"
        actionLabel="Add purchase"
        onAction={() => {
          setEditing(null);
          setFormOpen(true);
        }}
        extra={
          <select
            value={period}
            onChange={(event) => setPeriod(event.target.value as PeriodFilter)}
            className="h-11 rounded-mz-lg border border-mz-border bg-white px-3 text-sm text-mz-text mz-focus"
            aria-label="Filter purchases by period"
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
                  "Purchase",
                  "Supplier",
                  "Phone",
                  "Contact",
                  "CNIC",
                  "Purchase price",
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
                    Loading purchases…
                  </td>
                </tr>
              ) : purchases.length === 0 ? (
                <tr>
                  <td colSpan={7} className="px-5 py-10 text-center text-mz-muted">
                    No purchases found for this period.
                  </td>
                </tr>
              ) : (
                purchases.map((purchase) => (
                  <tr
                    key={purchase.id}
                    className="cursor-pointer border-t border-mz-border hover:bg-mz-bg/80"
                    onClick={() => openDetails(purchase.id)}
                    aria-busy={openingId === purchase.id}
                  >
                    <td className="px-5 py-3 font-medium">#{purchase.id}</td>
                    <td className="px-5 py-3">{purchase.supplier_name}</td>
                    <td className="px-5 py-3">{purchasePhoneLabel(purchase)}</td>
                    <td className="px-5 py-3 text-mz-muted">{purchase.supplier_contact}</td>
                    <td className="px-5 py-3 text-mz-muted">{purchase.cnic_number}</td>
                    <td className="px-5 py-3 font-medium">
                      {formatPurchasePrice(purchase.purchase_price)}
                    </td>
                    <td className="px-5 py-3 text-mz-muted">
                      {formatPurchaseDate(purchase)}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </Card>

      {selected && !formOpen ? (
        <PurchaseDetailsModal
          purchase={selected}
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
        <PurchaseFormModal
          purchase={editing}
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
