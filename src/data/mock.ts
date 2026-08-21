/** UI-only mock data for the dashboard. Swap for API responses later. */

export const stats = [
  {
    id: "today",
    label: "Today's Sales",
    value: "Rs 48,750",
    trend: "↑ 12.5% vs yesterday",
    tone: "success" as const,
    iconBg: "bg-emerald-50 text-mz-accent",
  },
  {
    id: "month",
    label: "Month's Sales",
    value: "Rs 12,64,800",
    trend: "↑ 8.2% vs last month",
    tone: "success" as const,
    iconBg: "bg-sky-50 text-sky-600",
  },
  {
    id: "stock",
    label: "Total Stock",
    value: "1,248",
    trend: "25 low stock items",
    tone: "warning" as const,
    iconBg: "bg-amber-50 text-mz-warning",
  },
  {
    id: "profit",
    label: "Total Profit",
    value: "Rs 3,18,400",
    trend: "↑ 5.4% this month",
    tone: "success" as const,
    iconBg: "bg-violet-50 text-violet-600",
  },
];

export const revenuePoints = [
  { label: "1 May", value: 82000 },
  { label: "5 May", value: 94000 },
  { label: "9 May", value: 88000 },
  { label: "13 May", value: 112000 },
  { label: "15 May", value: 126350 },
  { label: "19 May", value: 118000 },
  { label: "23 May", value: 131000 },
  { label: "27 May", value: 124000 },
  { label: "31 May", value: 142000 },
];

export const paymentMix = [
  { name: "Cash", value: 41, color: "#059669" },
  { name: "UPI", value: 32, color: "#334155" },
  { name: "Card", value: 19, color: "#22C55E" },
  { name: "Bank Transfer", value: 8, color: "#94A3B8" },
];

export const recentSales = [
  {
    id: "INV-1042",
    customer: "Hassan Ali",
    product: "iPhone 15 Pro 256GB",
    method: "UPI",
    amount: "Rs 312,000",
    date: "20 Aug 2026",
    status: "Completed",
    cnic: "17301-1234567-1",
    phone: "0300-1112233",
  },
  {
    id: "INV-1041",
    customer: "Sara Khan",
    product: "Samsung S24 128GB",
    method: "Cash",
    amount: "Rs 214,500",
    date: "20 Aug 2026",
    status: "Completed",
    cnic: "35202-7654321-8",
    phone: "0321-9988776",
  },
  {
    id: "INV-1040",
    customer: "Usman Tariq",
    product: "Pixel 8 128GB",
    method: "Card",
    amount: "Rs 178,000",
    date: "19 Aug 2026",
    status: "Completed",
    cnic: "61101-5566778-3",
    phone: "0333-4455667",
  },
  {
    id: "INV-1039",
    customer: "Ayesha Noor",
    product: "iPhone 14 128GB",
    method: "Bank Transfer",
    amount: "Rs 198,000",
    date: "19 Aug 2026",
    status: "Pending",
    cnic: "42101-8899001-2",
    phone: "0345-6677889",
  },
];

export const stockItems = [
  { brand: "Apple", model: "iPhone 15 Pro 256GB", imei: "356938035643809", condition: "New", status: "In stock", qty: 32, price: "Rs 312,000" },
  { brand: "Samsung", model: "Galaxy S24 128GB", imei: "358761024589012", condition: "New", status: "Low stock", qty: 4, price: "Rs 214,500" },
  { brand: "Google", model: "Pixel 8 128GB", imei: "359112033445566", condition: "Used - A", status: "In stock", qty: 11, price: "Rs 178,000" },
  { brand: "Xiaomi", model: "14 Ultra 512GB", imei: "867412039988776", condition: "New", status: "Out of stock", qty: 0, price: "Rs 195,000" },
  { brand: "Apple", model: "iPhone 14 128GB", imei: "353456789012345", condition: "Open box", status: "In stock", qty: 8, price: "Rs 198,000" },
];

export const purchases = [
  { id: "PO-220", supplier: "Lahore Mobiles WH", product: "iPhone 15 Pro 256GB", qty: 10, amount: "Rs 2,850,000", date: "18 Aug 2026", status: "Received" },
  { id: "PO-219", supplier: "Sattar Traders", product: "Galaxy S24 128GB", qty: 12, amount: "Rs 2,280,000", date: "16 Aug 2026", status: "Received" },
  { id: "PO-218", supplier: "Hall Road Supply", product: "Pixel 8 128GB", qty: 8, amount: "Rs 1,240,000", date: "12 Aug 2026", status: "Pending" },
];

export const customers = [
  { name: "Hassan Ali", phone: "0300-1112233", city: "Lahore", purchases: 4, spent: "Rs 890,000" },
  { name: "Sara Khan", phone: "0321-9988776", city: "Karachi", purchases: 2, spent: "Rs 429,000" },
  { name: "Usman Tariq", phone: "0333-4455667", city: "Islamabad", purchases: 1, spent: "Rs 178,000" },
];

export const suppliers = [
  { name: "Lahore Mobiles WH", city: "Lahore", phone: "042-35789012", lastOrder: "18 Aug 2026" },
  { name: "Sattar Traders", city: "Karachi", phone: "021-34567890", lastOrder: "16 Aug 2026" },
  { name: "Hall Road Supply", city: "Lahore", phone: "042-36221100", lastOrder: "12 Aug 2026" },
];

export const brandSales = [
  { brand: "Apple", units: 42 },
  { brand: "Samsung", units: 31 },
  { brand: "Xiaomi", units: 18 },
  { brand: "Google", units: 12 },
  { brand: "Other", units: 7 },
];

export const profitPoints = [
  { label: "Jan", profit: 210000, sales: 820000 },
  { label: "Feb", profit: 198000, sales: 790000 },
  { label: "Mar", profit: 245000, sales: 910000 },
  { label: "Apr", profit: 268000, sales: 980000 },
  { label: "May", profit: 318400, sales: 1264800 },
];
