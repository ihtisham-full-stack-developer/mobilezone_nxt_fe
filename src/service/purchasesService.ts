/** Purchases API — list/filter, create, get, patch, replace, and delete. */
import axiosInstance from "@/service/axiosInstance";
import type {
  PurchaseDetailResponse,
  PurchaseListResponse,
  PurchaseMultipartPayload,
  PurchasePatchPayload,
  PurchasePeriod,
} from "@/types/purchase";

function toFormData(payload: PurchaseMultipartPayload) {
  const formData = new FormData();
  formData.append("phone_id", String(payload.phone_id));
  formData.append("supplier_name", payload.supplier_name);
  formData.append("supplier_contact", payload.supplier_contact);
  formData.append("supplier_address", payload.supplier_address);
  formData.append("purchase_price", payload.purchase_price);
  formData.append("cnic_number", payload.cnic_number);
  formData.append("cnic_front_pic", payload.cnic_front_pic);
  formData.append("cnic_back_pic", payload.cnic_back_pic);
  return formData;
}

export async function listPurchases(period?: PurchasePeriod, signal?: AbortSignal) {
  const response = await axiosInstance.get<PurchaseListResponse>("purchases/", {
    params: period ? { period } : undefined,
    signal,
  });
  return response.data.purchases;
}

export async function createPurchase(payload: PurchaseMultipartPayload) {
  const response = await axiosInstance.post<PurchaseDetailResponse>(
    "purchases/",
    toFormData(payload),
  );
  return response.data.purchase;
}

export async function getPurchase(id: number) {
  const response = await axiosInstance.get<PurchaseDetailResponse>(`purchases/${id}/`);
  return response.data.purchase;
}

export async function updatePurchase(id: number, payload: PurchasePatchPayload) {
  const response = await axiosInstance.patch<PurchaseDetailResponse>(
    `purchases/${id}/`,
    payload,
  );
  return response.data.purchase;
}

export async function replacePurchase(id: number, payload: PurchaseMultipartPayload) {
  const response = await axiosInstance.put<PurchaseDetailResponse>(
    `purchases/${id}/`,
    toFormData(payload),
  );
  return response.data.purchase;
}

export async function deletePurchase(id: number) {
  const response = await axiosInstance.delete<{ message: string }>(`purchases/${id}/`);
  return response.data;
}

