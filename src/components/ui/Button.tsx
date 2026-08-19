import type { ButtonHTMLAttributes } from "react";
import { cn } from "@/lib/cn";

type Variant = "primary" | "outline" | "ghost";

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: Variant;
  fullWidth?: boolean;
  loading?: boolean;
};

const styles: Record<Variant, string> = {
  primary:
    "bg-mz-accent text-white hover:bg-mz-accent-hover shadow-sm disabled:opacity-60",
  outline:
    "border border-mz-border bg-white text-mz-text hover:bg-mz-bg disabled:opacity-60",
  ghost: "text-mz-muted hover:text-mz-text hover:bg-mz-bg",
};

/**
 * Shared button. Default = emerald primary (login / submit).
 */
export default function Button({
  variant = "primary",
  fullWidth,
  loading,
  className,
  children,
  disabled,
  type = "button",
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      disabled={disabled || loading}
      className={cn(
        "inline-flex h-11 items-center justify-center gap-2 rounded-mz-lg px-4 text-sm font-semibold transition-colors mz-focus",
        styles[variant],
        fullWidth && "w-full",
        className
      )}
      {...props}
    >
      {loading && (
        <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white" />
      )}
      {children}
    </button>
  );
}
