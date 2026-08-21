import { forwardRef, type InputHTMLAttributes, type ReactNode } from "react";
import { cn } from "@/lib/cn";

type CheckboxProps = Omit<InputHTMLAttributes<HTMLInputElement>, "type"> & {
  label: ReactNode;
  error?: string;
};

/** Custom emerald checkbox used on Remember me / Terms. */
const Checkbox = forwardRef<HTMLInputElement, CheckboxProps>(function Checkbox(
  { id, label, error, className, name, ...props },
  ref
) {
  const inputId = id ?? name;

  return (
    <div>
      <label
        htmlFor={inputId}
        className={cn("inline-flex cursor-pointer items-center gap-2 text-sm text-mz-text", className)}
      >
        <input
          id={inputId}
          name={name}
          ref={ref}
          type="checkbox"
          aria-invalid={Boolean(error)}
          className="h-4 w-4 rounded border-mz-border text-mz-accent accent-mz-accent mz-focus"
          {...props}
        />
        <span>{label}</span>
      </label>
      {error && <p className="mt-1.5 text-xs text-mz-danger">{error}</p>}
    </div>
  );
});

export default Checkbox;
