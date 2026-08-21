import PageHeader from "@/components/layout/PageHeader";
import Card from "@/components/ui/Card";
import { customers } from "@/data/mock";

export default function CustomersPage() {
  return (
    <div>
      <PageHeader title="Customers" subtitle="People who bought from this shop" />
      <Card className="p-0">
        <div className="overflow-x-auto">
          <table className="min-w-full text-left text-sm">
            <thead className="bg-mz-bg text-xs uppercase tracking-wide text-mz-muted">
              <tr>
                {["Name", "Phone", "City", "Purchases", "Spent"].map((col) => (
                  <th key={col} className="px-5 py-3 font-medium">
                    {col}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {customers.map((row) => (
                <tr key={row.phone} className="border-t border-mz-border hover:bg-mz-bg/80">
                  <td className="px-5 py-3 font-medium">{row.name}</td>
                  <td className="px-5 py-3">{row.phone}</td>
                  <td className="px-5 py-3">{row.city}</td>
                  <td className="px-5 py-3">{row.purchases}</td>
                  <td className="px-5 py-3 font-medium">{row.spent}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}
