/** Sales API — list/filter, create, get, patch, replace, and delete. */
import axiosInstance from "@/service/axiosInstance";
import type {
  SaleDetailResponse,
  SaleListResponse,
  SaleMultipartPayload,
  SalePatchPayload,
  SalePeriod,
} from "@/types/sale";

function toFormData(payload: SaleMultipartPayload) {
  const formData = new FormData();
  formData.append("phone_id", String(payload.phone_id));
  formData.append("customer_name", payload.customer_name);
  formData.append("customer_contact", payload.customer_contact);
  formData.append("customer_address", payload.customer_address);
  formData.append("sale_price", payload.sale_price);
  formData.append("cnic_number", payload.cnic_number);
  formData.append("cnic_front_pic", payload.cnic_front_pic);
  formData.append("cnic_back_pic", payload.cnic_back_pic);
  return formData;
}

export async function listSales(period?: SalePeriod, signal?: AbortSignal) {
  const response = await axiosInstance.get<SaleListResponse>("sales/", {
    params: period ? { period } : undefined,
    signal,
  });
  return response.data.sales;
}

export async function createSale(payload: SaleMultipartPayload) {
  const response = await axiosInstance.post<SaleDetailResponse>(
    "sales/",
    toFormData(payload),
  );
  return response.data.sale;
}

export async function getSale(id: number) {
  const response = await axiosInstance.get<SaleDetailResponse>(`sales/${id}/`);
  return response.data.sale;
}

export async function updateSale(id: number, payload: SalePatchPayload) {
  const response = await axiosInstance.patch<SaleDetailResponse>(`sales/${id}/`, payload);
  return response.data.sale;
}

export async function replaceSale(id: number, payload: SaleMultipartPayload) {
  const response = await axiosInstance.put<SaleDetailResponse>(
    `sales/${id}/`,
    toFormData(payload),
  );
  return response.data.sale;
}

export async function deleteSale(id: number) {
  const response = await axiosInstance.delete<{ message: string }>(`sales/${id}/`);
  return response.data;
}

