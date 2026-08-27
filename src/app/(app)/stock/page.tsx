"use client";

import { useCallback, useEffect, useState } from "react";
import PhoneFormModal from "@/components/stock/PhoneFormModal";
import PageHeader from "@/components/layout/PageHeader";
import Badge, { statusTone } from "@/components/ui/Badge";
import Card from "@/components/ui/Card";
import Input from "@/components/ui/Input";
import { SearchIcon } from "@/components/icons/nav";
import { getApiErrorMessage } from "@/lib/apiError";
import { notify } from "@/lib/notify";
import {
  deletePhone,
  getPhone,
  listPhones,
  searchPhones,
} from "@/service/phonesService";
import type { Phone, PhoneStockStatus } from "@/types/phone";

const filters = [
  { label: "All", value: "all" },
  { label: "In stock", value: "in_stock" },
  { label: "Sold", value: "sold" },
] as const;

function statusLabel(status: Phone["stock_status"]) {
  return status === "in_stock" ? "In stock" : "Sold";
}

function conditionLabel(condition: Phone["condition"]) {
  return condition === "new" ? "New" : "Used";
}

export default function StockPage() {
  const [phones, setPhones] = useState<Phone[]>([]);
  const [loading, setLoading] = useState(true);
  const [query, setQuery] = useState("");
  const [debouncedQuery, setDebouncedQuery] = useState("");
  const [filter, setFilter] = useState<(typeof filters)[number]["value"]>("all");
  const [formOpen, setFormOpen] = useState(false);
  const [editing, setEditing] = useState<Phone | null>(null);

  const load = useCallback(async (signal?: AbortSignal) => {
    setLoading(true);
    try {
      const stockStatus = filter === "all" ? undefined : (filter as PhoneStockStatus);
      const result = debouncedQuery
        ? await searchPhones(debouncedQuery, signal)
        : await listPhones(stockStatus, signal);

      if (signal?.aborted) return;
      setPhones(
        stockStatus && debouncedQuery
          ? result.filter((phone) => phone.stock_status === stockStatus)
          : result,
      );
    } catch (error) {
      if (signal?.aborted) return;
      notify.error(
        getApiErrorMessage(
          error,
          debouncedQuery ? "Could not search phones." : "Could not load phones.",
        ),
      );
    } finally {
      if (!signal?.aborted) setLoading(false);
    }
  }, [debouncedQuery, filter]);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setDebouncedQuery(query.trim());
    }, 300);

    return () => window.clearTimeout(timer);
  }, [query]);

  useEffect(() => {
    const controller = new AbortController();
    load(controller.signal);

    return () => controller.abort();
  }, [load]);

  function onSaved(phone: Phone) {
    setPhones((prev) => {
      const matchesFilter = filter === "all" || phone.stock_status === filter;
      const exists = prev.some((item) => item.id === phone.id);
      if (exists) {
        if (!matchesFilter) return prev.filter((item) => item.id !== phone.id);
        return prev.map((item) => (item.id === phone.id ? phone : item));
      }
      if (!matchesFilter) return prev;
      return [phone, ...prev];
    });
  }

  async function openEdit(id: number) {
    try {
      const phone = await getPhone(id);
      setEditing(phone);
      setFormOpen(true);
    } catch (error) {
      notify.error(getApiErrorMessage(error, "Could not load phone."));
    }
  }

  async function onDelete(phone: Phone) {
    const ok = window.confirm(`Delete ${phone.brand} ${phone.model_name}?`);
    if (!ok) return;
    try {
      await deletePhone(phone.id);
      setPhones((prev) => prev.filter((item) => item.id !== phone.id));
      notify.success("Phone deleted.");
    } catch (error) {
      notify.error(getApiErrorMessage(error, "Could not delete phone."));
    }
  }

  return (
    <div>
      <PageHeader
        title="Stock"
        subtitle="Phones currently in inventory"
        actionLabel="Add phone"
        onAction={() => {
          setEditing(null);
          setFormOpen(true);
        }}
      />

      <Card className="p-0">
        <div className="flex flex-wrap items-center gap-3 border-b border-mz-border px-5 py-4">
          <div className="min-w-[220px] flex-1">
            <Input
              name="stock-search"
              placeholder="Search brand, model, IMEI"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              leftIcon={<SearchIcon size={16} />}
            />
          </div>
          <select
            value={filter}
            onChange={(e) => setFilter(e.target.value as (typeof filters)[number]["value"])}
            className="h-11 rounded-mz-lg border border-mz-border bg-white px-3 text-sm text-mz-text mz-focus"
          >
            {filters.map((item) => (
              <option key={item.value} value={item.value}>
                {item.label}
              </option>
            ))}
          </select>
        </div>

        <div className="overflow-x-auto">
          <table className="min-w-full text-left text-sm">
            <thead className="bg-mz-bg text-xs uppercase tracking-wide text-mz-muted">
              <tr>
                {["Brand", "Model", "IMEI", "Color", "RAM", "Storage", "Condition", "Status", ""].map((col) => (
                  <th key={col || "actions"} className="px-5 py-3 font-medium">
                    {col}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr>
                  <td colSpan={9} className="px-5 py-10 text-center text-mz-muted">
                    Loading phones…
                  </td>
                </tr>
              ) : phones.length === 0 ? (
                <tr>
                  <td colSpan={9} className="px-5 py-10 text-center text-mz-muted">
                    No phones found.
                  </td>
                </tr>
              ) : (
                phones.map((item) => (
                  <tr
                    key={item.id}
                    className="cursor-pointer border-t border-mz-border hover:bg-mz-bg/80"
                    onClick={() => openEdit(item.id)}
                  >
                    <td className="px-5 py-3 font-medium">{item.brand}</td>
                    <td className="px-5 py-3">{item.model_name}</td>
                    <td className="px-5 py-3 text-mz-muted">
                      {item.imei_number1 || "—"}
                      {item.imei_number2 ? (
                        <span className="block text-xs">{item.imei_number2}</span>
                      ) : null}
                    </td>
                    <td className="px-5 py-3 capitalize">{item.color || "—"}</td>
                    <td className="px-5 py-3">{item.ram || "—"}</td>
                    <td className="px-5 py-3">{item.storage || "—"}</td>
                    <td className="px-5 py-3">{conditionLabel(item.condition)}</td>
                    <td className="px-5 py-3">
                      <Badge tone={statusTone(item.stock_status)}>
                        {statusLabel(item.stock_status)}
                      </Badge>
                    </td>
                    <td className="px-5 py-3 text-right">
                      <button
                        type="button"
                        className="text-sm font-medium text-mz-danger hover:underline"
                        onClick={(event) => {
                          event.stopPropagation();
                          onDelete(item);
                        }}
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </Card>

      {formOpen && (
        <PhoneFormModal
          phone={editing}
          onClose={() => {
            setFormOpen(false);
            setEditing(null);
          }}
          onSaved={onSaved}
        />
      )}
    </div>
  );
}
