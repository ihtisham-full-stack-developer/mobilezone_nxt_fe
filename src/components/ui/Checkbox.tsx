import type { InputHTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/cn";

type CheckboxProps = Omit<InputHTMLAttributes<HTMLInputElement>, "type"> & {
  label: ReactNode;
};

/** Custom emerald checkbox used on Remember me / Terms. */
export default function Checkbox({
  id,
  label,
  className,
  ...props
}: CheckboxProps) {
  const inputId = id ?? props.name;

  return (
    <label
      htmlFor={inputId}
      className={cn("inline-flex cursor-pointer items-center gap-2 text-sm text-mz-text", className)}
    >
      <input
        id={inputId}
        type="checkbox"
        className="h-4 w-4 rounded border-mz-border text-mz-accent accent-mz-accent mz-focus"
        {...props}
      />
      <span>{label}</span>
    </label>
  );
}
