import Card from "@/components/ui/Card";
import type { DashboardStock } from "@/types/dashboard";

export default function LowStockCard({ stock }: { stock: DashboardStock }) {
  return (
    <Card className="h-full">
      <div className="mb-4 flex items-start justify-between gap-3">
        <div>
          <h2 className="text-base font-semibold text-mz-text">Low stock</h2>
          <p className="text-sm text-mz-muted">
            {stock.low_stock_items_count.toLocaleString("en-PK")} affected items
          </p>
        </div>
        <span className="rounded-mz border border-mz-border px-2.5 py-1 text-xs text-mz-muted">
          Threshold {stock.low_stock_threshold}
        </span>
      </div>

      {stock.low_stock_items.length === 0 ? (
        <div className="flex min-h-52 items-center justify-center rounded-mz-lg bg-mz-bg px-4 text-center text-sm text-mz-muted">
          No models are at or below the selected threshold.
        </div>
      ) : (
        <ul className="max-h-64 space-y-2 overflow-y-auto pr-1">
          {stock.low_stock_items.map((item) => (
            <li
              key={`${item.brand}-${item.model_name}`}
              className="flex items-center justify-between gap-3 rounded-mz-lg border border-mz-border px-3 py-2.5"
            >
              <div className="min-w-0">
                <p className="truncate text-sm font-medium text-mz-text">{item.model_name}</p>
                <p className="text-xs text-mz-muted">{item.brand}</p>
              </div>
              <span className="shrink-0 rounded-full bg-amber-50 px-2.5 py-1 text-xs font-semibold text-amber-700">
                {item.in_stock_count} left
              </span>
            </li>
          ))}
        </ul>
      )}
    </Card>
  );
}

