import { z } from "zod";

const optionalFiles = z.custom<FileList>().optional();

export const saleSchema = z.object({
  phoneId: z.string().min(1, "Choose a phone"),
  customerName: z.string().trim().min(1, "Enter the customer name"),
  customerContact: z.string().trim().min(1, "Enter the customer contact"),
  customerAddress: z.string().trim().min(1, "Enter the customer address"),
  salePrice: z
    .string()
    .trim()
    .regex(/^\d+(?:\.\d{1,2})?$/, "Enter a valid sale price")
    .refine((value) => Number(value) > 0, "Sale price must be greater than zero"),
  cnicNumber: z.string().trim().min(1, "Enter the CNIC number"),
  cnicFront: optionalFiles,
  cnicBack: optionalFiles,
});

export type SaleFormValues = z.infer<typeof saleSchema>;

