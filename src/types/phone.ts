export type PhoneCondition = "new" | "used";
export type PhoneStockStatus = "in_stock" | "sold";

export type Phone = {
  id: number;
  brand: string;
  model_name: string;
  imei_number1: string | null;
  imei_number2: string | null;
  color: string;
  ram: string;
  storage: string;
  condition: PhoneCondition;
  stock_status: PhoneStockStatus;
  created_at: string;
};

export type PhonePayload = {
  brand: string;
  model_name: string;
  condition: PhoneCondition;
  imei_number1?: string;
  imei_number2?: string;
  color?: string;
  ram?: string;
  storage?: string;
};

export type PhoneListResponse = {
  message: string;
  phones: Phone[];
};

export type PhoneDetailResponse = {
  message: string;
  phone: Phone;
};
