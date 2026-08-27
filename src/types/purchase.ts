import type { Phone } from "@/types/phone";

export type PurchasePeriod = "this_week" | "this_month" | "last_90_days";

export type Purchase = {
  id: number;
  phone: Phone;
  supplier_name: string;
  supplier_contact: string;
  supplier_address: string;
  purchase_price: string;
  cnic_number: string;
  cnic_front_pic: string | null;
  cnic_back_pic: string | null;
  created_at?: string;
  purchase_date?: string;
  updated_at?: string;
};

export type PurchaseFields = {
  phone_id: number;
  supplier_name: string;
  supplier_contact: string;
  supplier_address: string;
  purchase_price: string;
  cnic_number: string;
};

export type PurchaseMultipartPayload = PurchaseFields & {
  cnic_front_pic: File;
  cnic_back_pic: File;
};

export type PurchasePatchPayload = Partial<PurchaseFields>;

export type PurchaseListResponse = {
  message: string;
  purchases: Purchase[];
};

export type PurchaseDetailResponse = {
  message: string;
  purchase: Purchase;
};

