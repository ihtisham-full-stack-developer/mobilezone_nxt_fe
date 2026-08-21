import { forwardRef, type InputHTMLAttributes, type ReactNode } from "react";
import { cn } from "@/lib/cn";

type InputProps = InputHTMLAttributes<HTMLInputElement> & {
  label?: string;
  hint?: string;
  error?: string;
  leftIcon?: ReactNode;
  rightSlot?: ReactNode;
};

/**
 * Labeled text field with optional left icon (mail / lock) and right slot (show password).
 * Forwards ref so react-hook-form can focus the first invalid field.
 */
const Input = forwardRef<HTMLInputElement, InputProps>(function Input(
  { id, label, hint, error, leftIcon, rightSlot, className, name, ...props },
  ref
) {
  const inputId = id ?? name;

  return (
    <div className="w-full">
      {label ? (
        <label
          htmlFor={inputId}
          className="mb-1.5 block text-sm font-medium text-mz-text"
        >
          {label}
        </label>
      ) : null}

      <div
        className={cn(
          "flex h-11 items-center gap-2 rounded-mz-lg border bg-white px-3 transition-shadow",
          error
            ? "border-mz-danger"
            : "border-mz-border focus-within:border-mz-accent focus-within:shadow-[0_0_0_3px_color-mix(in_srgb,var(--mz-accent)_28%,transparent)]"
        )}
      >
        {leftIcon && (
          <span className="shrink-0 text-mz-muted" aria-hidden="true">
            {leftIcon}
          </span>
        )}

        <input
          id={inputId}
          name={name}
          ref={ref}
          aria-invalid={Boolean(error)}
          className={cn(
            "h-full w-full bg-transparent text-sm text-mz-text placeholder:text-mz-muted outline-none",
            className
          )}
          {...props}
        />

        {rightSlot}
      </div>

      {error ? (
        <p className="mt-1.5 text-xs text-mz-danger">{error}</p>
      ) : hint ? (
        <p className="mt-1.5 text-xs text-mz-muted">{hint}</p>
      ) : null}
    </div>
  );
});

export default Input;
