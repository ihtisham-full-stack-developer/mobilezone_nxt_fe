import type { ReactNode } from "react";
import Logo from "@/components/brand/Logo";

type AuthCardProps = {
  title: string;
  subtitle: string;
  children: ReactNode;
};

const highlights = [
  { title: "Stock", text: "Track every phone, IMEI, and condition in one place." },
  { title: "Sales", text: "Record invoices, payments, and customer details fast." },
  { title: "Reports", text: "See profit, trends, and top brands at a glance." },
];

/**
 * Desktop auth layout: full-width split (brand panel + form).
 * Not a narrow mobile card — the page fills the screen.
 */
export default function AuthCard({ title, subtitle, children }: AuthCardProps) {
  return (
    <div className="grid min-h-screen w-full lg:grid-cols-[1.05fr_1fr]">
      {/* Left — graphite brand panel (hidden on small phones) */}
      <aside className="relative hidden overflow-hidden bg-mz-sidebar px-12 py-10 text-white lg:flex lg:flex-col">
        <div className="pointer-events-none absolute inset-0" aria-hidden="true">
          <div className="absolute -left-16 top-20 h-72 w-72 rounded-full bg-mz-accent/20 blur-3xl" />
          <div className="absolute -bottom-20 right-0 h-80 w-80 rounded-full bg-black/20 blur-3xl" />
        </div>

        <Logo inverted />

        <div className="relative mt-10 max-w-lg">
          <p className="text-sm font-medium uppercase tracking-[0.18em] text-emerald-300/90">
            Shop management
          </p>
          <h2 className="mt-4 text-4xl font-semibold leading-tight tracking-tight">
            Run your mobile shop with confidence.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-300">
            Stock, sales, purchases, and reports — built for retailers who need a
            clear view of every rupee.
          </p>

          <ul className="mt-10 space-y-5">
            {highlights.map((item) => (
              <li key={item.title} className="flex gap-3">
                <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-mz-accent" />
                <div>
                  <p className="font-medium">{item.title}</p>
                  <p className="mt-0.5 text-sm text-slate-300">{item.text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>

        <p className="relative mt-auto pt-10 text-sm text-slate-400">© 2026 MobileZone</p>
      </aside>

      {/* Right — form column, uses the remaining half of the screen */}
      <section className="flex min-h-screen items-start justify-center bg-mz-bg px-6 py-10 sm:px-10 lg:px-16 lg:py-16">
        <div className="w-full max-w-xl">
          <div className="mb-8 lg:hidden">
            <Logo />
          </div>
          <h1 className="text-3xl font-semibold tracking-tight text-mz-text">{title}</h1>
          <p className="mt-2 text-base text-mz-muted">{subtitle}</p>
          <div className="mt-8">{children}</div>
        </div>
      </section>
    </div>
  );
}
