"use client";

import { useMemo, useState } from "react";
import PageHeader from "@/components/layout/PageHeader";
import Badge, { statusTone } from "@/components/ui/Badge";
import Card from "@/components/ui/Card";
import Input from "@/components/ui/Input";
import { SearchIcon } from "@/components/icons/nav";
import { stockItems } from "@/data/mock";
import { notify } from "@/lib/notify";

const filters = ["All", "Low stock", "Out of stock"] as const;

export default function StockPage() {
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState<(typeof filters)[number]>("All");

  const rows = useMemo(() => {
    return stockItems.filter((item) => {
      const haystack = `${item.brand} ${item.model} ${item.imei}`.toLowerCase();
      const matchesQuery = haystack.includes(query.toLowerCase());
      const matchesFilter =
        filter === "All" ||
        (filter === "Low stock" && item.status === "Low stock") ||
        (filter === "Out of stock" && item.status === "Out of stock");
      return matchesQuery && matchesFilter;
    });
  }, [query, filter]);

  return (
    <div>
      <PageHeader
        title="Stock"
        subtitle="Phones currently in inventory"
        actionLabel="Add phone"
        onAction={() => notify.info("Add phone will be wired to the API next.")}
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
            onChange={(e) => setFilter(e.target.value as (typeof filters)[number])}
            className="h-11 rounded-mz-lg border border-mz-border bg-white px-3 text-sm text-mz-text mz-focus"
          >
            {filters.map((item) => (
              <option key={item}>{item}</option>
            ))}
          </select>
        </div>

        <div className="overflow-x-auto">
          <table className="min-w-full text-left text-sm">
            <thead className="bg-mz-bg text-xs uppercase tracking-wide text-mz-muted">
              <tr>
                {["Brand", "Model", "IMEI", "Condition", "Status", "Price"].map((col) => (
                  <th key={col} className="px-5 py-3 font-medium">
                    {col}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((item) => (
                <tr key={item.imei} className="border-t border-mz-border hover:bg-mz-bg/80">
                  <td className="px-5 py-3 font-medium">{item.brand}</td>
                  <td className="px-5 py-3">{item.model}</td>
                  <td className="px-5 py-3 text-mz-muted">{item.imei}</td>
                  <td className="px-5 py-3">{item.condition}</td>
                  <td className="px-5 py-3">
                    <Badge tone={statusTone(item.status)}>{item.status}</Badge>
                  </td>
                  <td className="px-5 py-3 font-medium">{item.price}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}
