"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import Logo from "@/components/brand/Logo";
import { ROUTES } from "@/constants/routes";
import { NAV_ITEMS } from "@/constants/nav";
import { cn } from "@/lib/cn";
import { notify } from "@/lib/notify";
import { logoutRequest } from "@/service/authService";

type SidebarProps = {
  open: boolean;
  onClose: () => void;
};

export default function Sidebar({ open, onClose }: SidebarProps) {
  const pathname = usePathname();
  const router = useRouter();

  async function onLogout() {
    try {
      await logoutRequest();
      notify.success("Logged out.");
    } catch {
      notify.error("Logged out locally. Could not reach the server.");
    } finally {
      router.push(ROUTES.login);
    }
  }

  return (
    <>
      {open && (
        <button
          type="button"
          className="fixed inset-0 z-30 bg-mz-bg-dark/40 lg:hidden"
          aria-label="Close menu"
          onClick={onClose}
        />
      )}

      <aside
        className={cn(
          "fixed inset-y-0 left-0 z-40 flex w-64 flex-col bg-mz-sidebar text-white transition-transform lg:translate-x-0",
          open ? "translate-x-0" : "-translate-x-full"
        )}
      >
        <div className="px-5 py-5">
          <Logo inverted />
        </div>

        <nav className="flex-1 space-y-1 px-3">
          {NAV_ITEMS.map((item) => {
            const active = pathname === item.href;
            const Icon = item.icon;
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={onClose}
                className={cn(
                  "flex items-center gap-3 rounded-mz-lg px-3 py-2.5 text-sm font-medium transition-colors",
                  active
                    ? "bg-mz-accent text-white"
                    : "text-slate-300 hover:bg-white/10 hover:text-white"
                )}
              >
                <Icon size={18} />
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="p-4">
          <button
            type="button"
            onClick={onLogout}
            className="w-full rounded-mz-lg bg-white/10 px-3 py-2.5 text-sm font-medium text-white hover:bg-mz-accent"
          >
            Log out
          </button>
        </div>
      </aside>
    </>
  );
}
