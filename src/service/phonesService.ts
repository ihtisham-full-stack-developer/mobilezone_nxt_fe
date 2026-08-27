/**
 * Phone / stock API — list, search, create, get, update, delete.
 */
import axiosInstance from "@/service/axiosInstance";
import type {
  PhoneDetailResponse,
  PhoneListResponse,
  PhonePayload,
  PhoneStockStatus,
} from "@/types/phone";

export async function listPhones(stockStatus?: PhoneStockStatus, signal?: AbortSignal) {
  const response = await axiosInstance.get<PhoneListResponse>("phones/", {
    params: stockStatus ? { stock_status: stockStatus } : undefined,
    signal,
  });
  return response.data.phones;
}

export async function searchPhones(query: string, signal?: AbortSignal) {
  const response = await axiosInstance.get<PhoneListResponse>("phones/search/", {
    params: { q: query },
    signal,
  });
  return response.data.phones;
}

export async function createPhone(payload: PhonePayload) {
  const response = await axiosInstance.post<PhoneDetailResponse>("phones/", payload);
  return response.data.phone;
}

export async function getPhone(id: number) {
  const response = await axiosInstance.get<PhoneDetailResponse>(`phones/${id}/`);
  return response.data.phone;
}

export async function updatePhone(id: number, payload: Partial<PhonePayload>) {
  const response = await axiosInstance.patch<PhoneDetailResponse>(`phones/${id}/`, payload);
  return response.data.phone;
}

export async function deletePhone(id: number) {
  const response = await axiosInstance.delete<{ message: string }>(`phones/${id}/`);
  return response.data;
}
