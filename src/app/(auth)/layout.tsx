import type { ReactNode } from "react";

/** Auth routes fill the viewport (split layout lives in AuthCard). */
export default function AuthLayout({ children }: { children: ReactNode }) {
  return <>{children}</>;
}
