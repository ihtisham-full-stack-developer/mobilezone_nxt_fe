import type { ReactNode } from "react";
import Button from "@/components/ui/Button";

type PageHeaderProps = {
  title: string;
  subtitle?: string;
  actionLabel?: string;
  onAction?: () => void;
  extra?: ReactNode;
};

export default function PageHeader({
  title,
  subtitle,
  actionLabel,
  onAction,
  extra,
}: PageHeaderProps) {
  return (
    <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
      <div>
        <h1 className="text-xl font-semibold tracking-tight text-mz-text">{title}</h1>
        {subtitle && <p className="mt-1 text-sm text-mz-muted">{subtitle}</p>}
      </div>
      <div className="flex items-center gap-2">
        {extra}
        {actionLabel && onAction && (
          <Button type="button" onClick={onAction}>
            {actionLabel}
          </Button>
        )}
      </div>
    </div>
  );
}
