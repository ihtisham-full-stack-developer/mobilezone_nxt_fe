import type { ComponentType, SVGProps } from "react";
import { ROUTES } from "@/constants/routes";
import {
  CustomersIcon,
  DashboardIcon,
  PurchasesIcon,
  ReportsIcon,
  SalesIcon,
  SettingsIcon,
  StockIcon,
  SuppliersIcon,
} from "@/components/icons/nav";

type IconType = ComponentType<SVGProps<SVGSVGElement> & { size?: number }>;

export const NAV_ITEMS: Array<{
  href: string;
  label: string;
  icon: IconType;
}> = [
  { href: ROUTES.dashboard, label: "Dashboard", icon: DashboardIcon },
  { href: ROUTES.stock, label: "Stock", icon: StockIcon },
  { href: ROUTES.sales, label: "Sales", icon: SalesIcon },
  { href: ROUTES.reports, label: "Reports", icon: ReportsIcon },
  { href: ROUTES.purchases, label: "Purchases", icon: PurchasesIcon },
  { href: ROUTES.customers, label: "Customers", icon: CustomersIcon },
  { href: ROUTES.suppliers, label: "Suppliers", icon: SuppliersIcon },
  { href: ROUTES.settings, label: "Settings", icon: SettingsIcon },
];
