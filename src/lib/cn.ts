/**
 * Tiny className helper (no extra package).
 * Skips false / null / undefined so we can write:
 *   cn("base", isActive && "bg-mz-accent")
 */
export function cn(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(" ");
}
