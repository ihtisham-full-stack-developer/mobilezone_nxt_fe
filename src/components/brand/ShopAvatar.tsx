import { cn } from "@/lib/cn";

type ShopAvatarProps = {
  src?: string | null;
  name: string;
  size?: number;
  className?: string;
};

function initials(name: string) {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? "")
    .join("");
}

/** Circular shop photo from the API, with initials if no image. */
export default function ShopAvatar({ src, name, size = 36, className }: ShopAvatarProps) {
  return (
    <span
      className={cn(
        "inline-flex shrink-0 items-center justify-center overflow-hidden rounded-full bg-mz-accent-soft text-mz-accent",
        className
      )}
      style={{ width: size, height: size }}
    >
      {src ? (
        // Django media URL (e.g. http://127.0.0.1:8000/media/...)
        // eslint-disable-next-line @next/next/no-img-element
        <img src={src} alt={name} className="h-full w-full object-cover" />
      ) : (
        <span className="text-xs font-semibold">{initials(name) || "MZ"}</span>
      )}
    </span>
  );
}
