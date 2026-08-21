"use client";

import { Cell, Pie, PieChart, ResponsiveContainer } from "recharts";
import Card from "@/components/ui/Card";
import { paymentMix } from "@/data/mock";

export default function PaymentChart() {
  return (
    <Card className="h-full">
      <h2 className="text-base font-semibold text-mz-text">Sales by payment</h2>
      <p className="mb-4 text-sm text-mz-muted">This month mix</p>
      <div className="flex items-center gap-4">
        <div className="h-44 w-44">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={paymentMix}
                dataKey="value"
                innerRadius={48}
                outerRadius={72}
                paddingAngle={3}
                strokeWidth={0}
              >
                {paymentMix.map((entry) => (
                  <Cell key={entry.name} fill={entry.color} />
                ))}
              </Pie>
            </PieChart>
          </ResponsiveContainer>
        </div>
        <ul className="space-y-2 text-sm">
          {paymentMix.map((item) => (
            <li key={item.name} className="flex items-center gap-2 text-mz-text">
              <span className="h-2.5 w-2.5 rounded-full" style={{ background: item.color }} />
              <span className="text-mz-muted">{item.name}</span>
              <span className="ml-auto font-medium">{item.value}%</span>
            </li>
          ))}
        </ul>
      </div>
    </Card>
  );
}
