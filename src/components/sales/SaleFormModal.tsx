"use client";

import { useEffect, useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm, type UseFormRegisterReturn } from "react-hook-form";
import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";
import Modal from "@/components/ui/Modal";
import { getApiErrorMessage, getApiFieldErrors } from "@/lib/apiError";
import { notify } from "@/lib/notify";
import { saleSchema, type SaleFormValues } from "@/lib/validations/sale";
import { listPhones } from "@/service/phonesService";
import { createSale, replaceSale, updateSale } from "@/service/salesService";
import type { Phone } from "@/types/phone";
import type { Sale, SaleFields } from "@/types/sale";

const FIELD_MAP = {
  phone: "phoneId",
  phone_id: "phoneId",
  customer_name: "customerName",
  customer_contact: "customerContact",
  customer_address: "customerAddress",
  sale_price: "salePrice",
  cnic_number: "cnicNumber",
  cnic_front_pic: "cnicFront",
  cnic_back_pic: "cnicBack",
} as const;

const empty: SaleFormValues = {
  phoneId: "",
  customerName: "",
  customerContact: "",
  customerAddress: "",
  salePrice: "",
  cnicNumber: "",
  cnicFront: undefined,
  cnicBack: undefined,
};

function valuesFor(sale?: Sale | null): SaleFormValues {
  if (!sale) return empty;
  return {
    phoneId: String(sale.phone.id),
    customerName: sale.customer_name,
    customerContact: sale.customer_contact,
    customerAddress: sale.customer_address,
    salePrice: sale.sale_price,
    cnicNumber: sale.cnic_number,
    cnicFront: undefined,
    cnicBack: undefined,
  };
}

function phoneLabel(phone: Phone) {
  const label = [phone.brand, phone.model_name, phone.storage].filter(Boolean).join(" ");
  return phone.imei_number1 ? `${label} · ${phone.imei_number1}` : label;
}

type SaleFormModalProps = {
  sale?: Sale | null;
  onClose: () => void;
  onSaved: (sale: Sale) => void;
};

export default function SaleFormModal({ sale, onClose, onSaved }: SaleFormModalProps) {
  const isEdit = Boolean(sale);
  const [phones, setPhones] = useState<Phone[]>([]);
  const [phonesLoading, setPhonesLoading] = useState(true);

  const {
    register,
    handleSubmit,
    reset,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<SaleFormValues>({
    resolver: zodResolver(saleSchema),
    defaultValues: valuesFor(sale),
  });

  useEffect(() => {
    reset(valuesFor(sale));
  }, [reset, sale]);

  useEffect(() => {
    const controller = new AbortController();

    async function loadPhones() {
      setPhonesLoading(true);
      try {
        const allPhones = await listPhones(undefined, controller.signal);
        if (controller.signal.aborted) return;

        const available = allPhones.filter((phone) => phone.stock_status !== "sold");
        const current = sale?.phone;
        setPhones(
          current && !available.some((phone) => phone.id === current.id)
            ? [current, ...available]
            : available,
        );
      } catch (error) {
        if (!controller.signal.aborted) {
          notify.error(getApiErrorMessage(error, "Could not load available phones."));
        }
      } finally {
        if (!controller.signal.aborted) setPhonesLoading(false);
      }
    }

    loadPhones();
    return () => controller.abort();
  }, [sale]);

  async function onSubmit(values: SaleFormValues) {
    const front = values.cnicFront?.item(0) ?? undefined;
    const back = values.cnicBack?.item(0) ?? undefined;

    if (!isEdit && !front) {
      setError("cnicFront", { message: "Choose the CNIC front image" });
    }
    if (!isEdit && !back) {
      setError("cnicBack", { message: "Choose the CNIC back image" });
    }
    if (!isEdit && (!front || !back)) return;

    if (isEdit && Boolean(front) !== Boolean(back)) {
      const message = "Choose both CNIC images to replace them";
      setError(front ? "cnicBack" : "cnicFront", { message });
      return;
    }

    const fields: SaleFields = {
      phone_id: Number(values.phoneId),
      customer_name: values.customerName,
      customer_contact: values.customerContact,
      customer_address: values.customerAddress,
      sale_price: values.salePrice,
      cnic_number: values.cnicNumber,
    };

    try {
      let saved: Sale;
      if (sale && front && back) {
        saved = await replaceSale(sale.id, {
          ...fields,
          cnic_front_pic: front,
          cnic_back_pic: back,
        });
      } else if (sale) {
        saved = await updateSale(sale.id, fields);
      } else {
        saved = await createSale({
          ...fields,
          cnic_front_pic: front!,
          cnic_back_pic: back!,
        });
      }

      notify.success(isEdit ? "Sale updated." : "Sale recorded.");
      onSaved(saved);
      onClose();
    } catch (error) {
      const fieldErrors = getApiFieldErrors(error, FIELD_MAP);
      for (const [field, message] of Object.entries(fieldErrors)) {
        setError(field as keyof SaleFormValues, { message });
      }
      notify.error(getApiErrorMessage(error, "Could not save the sale."));
    }
  }

  return (
    <Modal title={isEdit ? `Edit sale #${sale?.id}` : "Record sale"} onClose={onClose}>
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" noValidate>
        <div>
          <label className="mb-1.5 block text-sm font-medium text-mz-text" htmlFor="phoneId">
            Phone
          </label>
          <select
            id="phoneId"
            disabled={phonesLoading}
            className={`h-11 w-full rounded-mz-lg border bg-white px-3 text-sm text-mz-text mz-focus ${
              errors.phoneId ? "border-mz-danger" : "border-mz-border"
            }`}
            {...register("phoneId")}
          >
            <option value="">{phonesLoading ? "Loading phones…" : "Select a phone"}</option>
            {phones.map((phone) => (
              <option key={phone.id} value={phone.id}>
                {phoneLabel(phone)}
              </option>
            ))}
          </select>
          {errors.phoneId ? (
            <p className="mt-1.5 text-xs text-mz-danger">{errors.phoneId.message}</p>
          ) : null}
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <Input
            label="Customer name"
            placeholder="Ali Khan"
            error={errors.customerName?.message}
            {...register("customerName")}
          />
          <Input
            label="Customer contact"
            type="tel"
            placeholder="03001234567"
            error={errors.customerContact?.message}
            {...register("customerContact")}
          />
        </div>

        <Input
          label="Customer address"
          placeholder="Lahore"
          error={errors.customerAddress?.message}
          {...register("customerAddress")}
        />

        <div className="grid gap-4 sm:grid-cols-2">
          <Input
            label="Sale price"
            inputMode="decimal"
            placeholder="120000.00"
            error={errors.salePrice?.message}
            {...register("salePrice")}
          />
          <Input
            label="CNIC number"
            inputMode="numeric"
            placeholder="3520212345671"
            error={errors.cnicNumber?.message}
            {...register("cnicNumber")}
          />
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <FileField
            label={isEdit ? "New CNIC front (optional)" : "CNIC front"}
            error={errors.cnicFront?.message}
            registration={register("cnicFront")}
          />
          <FileField
            label={isEdit ? "New CNIC back (optional)" : "CNIC back"}
            error={errors.cnicBack?.message}
            registration={register("cnicBack")}
          />
        </div>
        {isEdit ? (
          <p className="text-xs text-mz-muted">
            Leave both images empty to keep the current CNIC files, or choose both to replace them.
          </p>
        ) : null}

        <div className="flex justify-end gap-2 pt-2">
          <Button type="button" variant="outline" onClick={onClose}>
            Cancel
          </Button>
          <Button type="submit" loading={isSubmitting} disabled={phonesLoading}>
            {isEdit ? "Save changes" : "Record sale"}
          </Button>
        </div>
      </form>
    </Modal>
  );
}

type FileFieldProps = {
  label: string;
  error?: string;
  registration: UseFormRegisterReturn;
};

function FileField({ label, error, registration }: FileFieldProps) {
  return (
    <div>
      <label className="mb-1.5 block text-sm font-medium text-mz-text" htmlFor={registration.name}>
        {label}
      </label>
      <input
        id={registration.name}
        type="file"
        accept="image/*"
        className={`block w-full rounded-mz-lg border bg-white p-2 text-xs text-mz-muted file:mr-2 file:rounded-mz file:border-0 file:bg-mz-bg file:px-2 file:py-1 file:text-xs file:font-medium file:text-mz-text ${
          error ? "border-mz-danger" : "border-mz-border"
        }`}
        {...registration}
      />
      {error ? <p className="mt-1.5 text-xs text-mz-danger">{error}</p> : null}
    </div>
  );
}
