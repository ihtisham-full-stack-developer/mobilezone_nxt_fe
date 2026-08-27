import axiosInstance from "@/service/axiosInstance";
import type { DashboardResponse } from "@/types/dashboard";

export async function getDashboard(lowStockThreshold?: number, signal?: AbortSignal) {
  const response = await axiosInstance.get<DashboardResponse>("dashboard/", {
    params:
      lowStockThreshold === undefined
        ? undefined
        : { low_stock_threshold: lowStockThreshold },
    signal,
  });
  return response.data.dashboard;
}

