import { z } from "zod";

const optionalText = z.string().trim().optional();

export const phoneSchema = z.object({
  brand: z.string().trim().min(1, "Enter the brand"),
  modelName: z.string().trim().min(1, "Enter the model"),
  condition: z.enum(["new", "used"], { message: "Choose new or used" }),
  imei1: optionalText,
  imei2: optionalText,
  color: optionalText,
  ram: optionalText,
  storage: optionalText,
});

export type PhoneFormValues = z.infer<typeof phoneSchema>;
