import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

export default function Card({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("rounded-mz-xl border border-mz-border bg-mz-card p-5 shadow-[0_1px_2px_rgb(15_23_42_/_0.04)]", className)}>
      {children}
    </div>
  );
}
