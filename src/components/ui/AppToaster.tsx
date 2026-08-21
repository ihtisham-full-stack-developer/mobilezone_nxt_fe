"use client";

import { Toaster } from "sonner";

/** Graphite Emerald toast host — mount once in the root layout. */
export default function AppToaster() {
  return (
    <Toaster
      position="top-right"
      richColors={false}
      toastOptions={{
        className:
          "!border !border-mz-border !bg-mz-card !text-mz-text !shadow-[0_10px_40px_-12px_rgb(15_23_42_/_0.18)] !rounded-mz-lg",
      }}
    />
  );
}
