import type { Phone } from "@/types/phone";

export type SalePeriod = "this_week" | "this_month" | "last_90_days";

export type Sale = {
  id: number;
  phone: Phone;
  customer_name: string;
  customer_contact: string;
  customer_address: string;
  sale_price: string;
  cnic_number: string;
  cnic_front_pic: string | null;
  cnic_back_pic: string | null;
  created_at?: string;
  sale_date?: string;
  updated_at?: string;
};

export type SaleFields = {
  phone_id: number;
  customer_name: string;
  customer_contact: string;
  customer_address: string;
  sale_price: string;
  cnic_number: string;
};

export type SaleMultipartPayload = SaleFields & {
  cnic_front_pic: File;
  cnic_back_pic: File;
};

export type SalePatchPayload = Partial<SaleFields>;

export type SaleListResponse = {
  message: string;
  sales: Sale[];
};

export type SaleDetailResponse = {
  message: string;
  sale: Sale;
};

