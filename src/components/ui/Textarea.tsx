import { forwardRef, type TextareaHTMLAttributes } from "react";
import { cn } from "@/lib/cn";

type TextareaProps = TextareaHTMLAttributes<HTMLTextAreaElement> & {
  label: string;
  hint?: string;
  error?: string;
};

/** Multi-line field matching Input styles (shop address, notes). */
const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(function Textarea(
  { id, label, hint, error, className, name, rows = 3, ...props },
  ref
) {
  const inputId = id ?? name;

  return (
    <div className="w-full">
      <label
        htmlFor={inputId}
        className="mb-1.5 block text-sm font-medium text-mz-text"
      >
        {label}
      </label>

      <textarea
        id={inputId}
        name={name}
        ref={ref}
        rows={rows}
        aria-invalid={Boolean(error)}
        className={cn(
          "w-full resize-y rounded-mz-lg border bg-white px-3 py-2.5 text-sm text-mz-text placeholder:text-mz-muted outline-none transition-shadow",
          error
            ? "border-mz-danger"
            : "border-mz-border focus:border-mz-accent focus:shadow-[0_0_0_3px_color-mix(in_srgb,var(--mz-accent)_28%,transparent)]",
          className
        )}
        {...props}
      />

      {error ? (
        <p className="mt-1.5 text-xs text-mz-danger">{error}</p>
      ) : hint ? (
        <p className="mt-1.5 text-xs text-mz-muted">{hint}</p>
      ) : null}
    </div>
  );
});

export default Textarea;
