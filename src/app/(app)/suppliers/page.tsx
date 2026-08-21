import PageHeader from "@/components/layout/PageHeader";
import Card from "@/components/ui/Card";
import { suppliers } from "@/data/mock";

export default function SuppliersPage() {
  return (
    <div>
      <PageHeader title="Suppliers" subtitle="Wholesale partners" />
      <Card className="p-0">
        <div className="overflow-x-auto">
          <table className="min-w-full text-left text-sm">
            <thead className="bg-mz-bg text-xs uppercase tracking-wide text-mz-muted">
              <tr>
                {["Name", "City", "Phone", "Last order"].map((col) => (
                  <th key={col} className="px-5 py-3 font-medium">
                    {col}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {suppliers.map((row) => (
                <tr key={row.phone} className="border-t border-mz-border hover:bg-mz-bg/80">
                  <td className="px-5 py-3 font-medium">{row.name}</td>
                  <td className="px-5 py-3">{row.city}</td>
                  <td className="px-5 py-3">{row.phone}</td>
                  <td className="px-5 py-3 text-mz-muted">{row.lastOrder}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}
