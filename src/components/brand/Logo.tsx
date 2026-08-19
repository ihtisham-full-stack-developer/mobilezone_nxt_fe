import { cn } from "@/lib/cn";

type LogoProps = {
  /** Show "MobileZone" text next to the mark */
  withWordmark?: boolean;
  /** White wordmark for the dark sidebar / auth panel */
  inverted?: boolean;
  className?: string;
};

/**
 * Brand mark: overlapping graphite + emerald tiles (Concept C).
 */
export default function Logo({ withWordmark = true, inverted = false, className }: LogoProps) {
  return (
    <div className={cn("inline-flex items-center gap-2.5", className)}>
      <svg
        width="38"
        height="38"
        viewBox="0 0 38 38"
        fill="none"
        aria-hidden="true"
      >
        <rect x="0" y="4" width="26" height="26" rx="8" fill="#334155" />
        <rect x="12" y="8" width="26" height="26" rx="8" fill="#059669" />
        <path
          d="M18.2 14.2h2.35L23.4 20l2.85-5.8h2.35v10.4h-2.05v-6.55L24.1 22.4h-1.4l-2.45-4.35V24.6h-2.05V14.2z"
          fill="white"
        />
      </svg>

      {withWordmark && (
        <span
          className={cn(
            "text-[17px] font-semibold tracking-tight",
            inverted ? "text-white" : "text-mz-text"
          )}
        >
          MobileZone
        </span>
      )}
    </div>
  );
}
