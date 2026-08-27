export type DashboardTrend = "up" | "down" | "neutral";

export type DashboardSalesMetric = {
  amount: string;
  sales_count: number;
  change_percentage: number;
  trend: DashboardTrend;
  comparison_available: boolean;
};

export type DashboardTodaySales = DashboardSalesMetric & {
  yesterday_amount: string;
};

export type DashboardMonthSales = DashboardSalesMetric & {
  previous_month_amount: string;
};

export type DashboardLowStockItem = {
  brand: string;
  model_name: string;
  in_stock_count: number;
};

export type DashboardStock = {
  count: number;
  low_stock_threshold: number;
  low_stock_items_count: number;
  low_stock_items: DashboardLowStockItem[];
};

export type DashboardProfit = {
  amount: string;
  priced_sales_count: number;
  unpriced_sales_count: number;
  this_month_amount: string;
  previous_month_amount: string;
  change_percentage: number;
  trend: DashboardTrend;
  comparison_available: boolean;
};

export type DashboardRevenuePoint = {
  date: string;
  revenue: string;
  sales_count: number;
};

export type DashboardRevenueOverview = {
  period: string;
  start_date: string;
  end_date: string;
  total: string;
  points: DashboardRevenuePoint[];
};

export type Dashboard = {
  today_sales: DashboardTodaySales;
  month_sales: DashboardMonthSales;
  total_stock: DashboardStock;
  total_profit: DashboardProfit;
  revenue_overview: DashboardRevenueOverview;
};

export type DashboardResponse = {
  message: string;
  dashboard: Dashboard;
};

