import { z } from "zod";

const optionalFiles = z.custom<FileList>().optional();

export const purchaseSchema = z.object({
  phoneId: z.string().min(1, "Choose a phone"),
  supplierName: z.string().trim().min(1, "Enter the supplier name"),
  supplierContact: z.string().trim().min(1, "Enter the supplier contact"),
  supplierAddress: z.string().trim().min(1, "Enter the supplier address"),
  purchasePrice: z
    .string()
    .trim()
    .regex(/^\d+(?:\.\d{1,2})?$/, "Enter a valid purchase price")
    .refine((value) => Number(value) > 0, "Purchase price must be greater than zero"),
  cnicNumber: z.string().trim().min(1, "Enter the CNIC number"),
  cnicFront: optionalFiles,
  cnicBack: optionalFiles,
});

export type PurchaseFormValues = z.infer<typeof purchaseSchema>;

