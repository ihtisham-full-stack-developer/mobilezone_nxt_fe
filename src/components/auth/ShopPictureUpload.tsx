"use client";

import { useEffect, useRef, useState } from "react";
import { CameraIcon } from "@/components/icons";
import { cn } from "@/lib/cn";

type ShopPictureUploadProps = {
  value?: File;
  error?: string;
  onChange: (file: File | undefined) => void;
};

/**
 * Circular shop photo control — empty placeholder, then live preview on upload.
 */
export default function ShopPictureUpload({
  value,
  error,
  onChange,
}: ShopPictureUploadProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [preview, setPreview] = useState<string | null>(null);

  useEffect(() => {
    if (!value) {
      setPreview(null);
      return;
    }
    const url = URL.createObjectURL(value);
    setPreview(url);
    return () => URL.revokeObjectURL(url);
  }, [value]);

  return (
    <div className="flex flex-col items-center">
      <button
        type="button"
        onClick={() => inputRef.current?.click()}
        className="relative h-24 w-24 mz-focus rounded-full"
        aria-label="Upload shop picture"
      >
        <span
          className={cn(
            "flex h-full w-full items-center justify-center overflow-hidden rounded-full border-2 bg-mz-accent-soft bg-cover bg-center transition-colors",
            error ? "border-mz-danger" : "border-mz-border hover:border-mz-accent"
          )}
          style={preview ? { backgroundImage: `url(${preview})` } : undefined}
        >
          {!preview && (
            <span className="text-mz-accent">
              <CameraIcon size={26} />
            </span>
          )}
        </span>

        <span className="absolute bottom-0 right-0 flex h-7 w-7 items-center justify-center rounded-full bg-mz-accent text-white shadow-sm">
          <CameraIcon size={13} />
        </span>
      </button>

      <input
        ref={inputRef}
        type="file"
        accept="image/jpeg,image/png,image/webp"
        className="sr-only"
        onChange={(event) => {
          onChange(event.target.files?.[0]);
          event.target.value = "";
        }}
      />

      <p className="mt-2.5 text-sm font-medium text-mz-text">Shop picture</p>
      <p className="text-xs text-mz-muted">JPG, PNG or WebP · up to 5MB</p>
      {error && <p className="mt-1.5 text-xs text-mz-danger">{error}</p>}
    </div>
  );
}
