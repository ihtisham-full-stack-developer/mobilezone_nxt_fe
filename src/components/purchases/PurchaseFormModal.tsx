"use client";

import { useEffect, useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm, type UseFormRegisterReturn } from "react-hook-form";
import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";
import Modal from "@/components/ui/Modal";
import { getApiErrorMessage, getApiFieldErrors } from "@/lib/apiError";
import { notify } from "@/lib/notify";
import {
  purchaseSchema,
  type PurchaseFormValues,
} from "@/lib/validations/purchase";
import { listPhones } from "@/service/phonesService";
import {
  createPurchase,
  replacePurchase,
  updatePurchase,
} from "@/service/purchasesService";
import type { Phone } from "@/types/phone";
import type { Purchase, PurchaseFields } from "@/types/purchase";

const FIELD_MAP = {
  phone: "phoneId",
  phone_id: "phoneId",
  supplier_name: "supplierName",
  supplier_contact: "supplierContact",
  supplier_address: "supplierAddress",
  purchase_price: "purchasePrice",
  cnic_number: "cnicNumber",
  cnic_front_pic: "cnicFront",
  cnic_back_pic: "cnicBack",
} as const;

const empty: PurchaseFormValues = {
  phoneId: "",
  supplierName: "",
  supplierContact: "",
  supplierAddress: "",
  purchasePrice: "",
  cnicNumber: "",
  cnicFront: undefined,
  cnicBack: undefined,
};

function valuesFor(purchase?: Purchase | null): PurchaseFormValues {
  if (!purchase) return empty;
  return {
    phoneId: String(purchase.phone.id),
    supplierName: purchase.supplier_name,
    supplierContact: purchase.supplier_contact,
    supplierAddress: purchase.supplier_address,
    purchasePrice: purchase.purchase_price,
    cnicNumber: purchase.cnic_number,
    cnicFront: undefined,
    cnicBack: undefined,
  };
}

function phoneLabel(phone: Phone) {
  const label = [phone.brand, phone.model_name, phone.storage].filter(Boolean).join(" ");
  return phone.imei_number1 ? `${label} · ${phone.imei_number1}` : label;
}

type PurchaseFormModalProps = {
  purchase?: Purchase | null;
  onClose: () => void;
  onSaved: (purchase: Purchase) => void;
};

export default function PurchaseFormModal({
  purchase,
  onClose,
  onSaved,
}: PurchaseFormModalProps) {
  const isEdit = Boolean(purchase);
  const [phones, setPhones] = useState<Phone[]>([]);
  const [phonesLoading, setPhonesLoading] = useState(true);

  const {
    register,
    handleSubmit,
    reset,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<PurchaseFormValues>({
    resolver: zodResolver(purchaseSchema),
    defaultValues: valuesFor(purchase),
  });

  useEffect(() => {
    reset(valuesFor(purchase));
  }, [purchase, reset]);

  useEffect(() => {
    const controller = new AbortController();

    async function loadPhones() {
      setPhonesLoading(true);
      try {
        const result = await listPhones(undefined, controller.signal);
        if (!controller.signal.aborted) setPhones(result);
      } catch (error) {
        if (!controller.signal.aborted) {
          notify.error(getApiErrorMessage(error, "Could not load phones."));
        }
      } finally {
        if (!controller.signal.aborted) setPhonesLoading(false);
      }
    }

    loadPhones();
    return () => controller.abort();
  }, []);

  async function onSubmit(values: PurchaseFormValues) {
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
      setError(front ? "cnicBack" : "cnicFront", {
        message: "Choose both CNIC images to replace them",
      });
      return;
    }

    const fields: PurchaseFields = {
      phone_id: Number(values.phoneId),
      supplier_name: values.supplierName,
      supplier_contact: values.supplierContact,
      supplier_address: values.supplierAddress,
      purchase_price: values.purchasePrice,
      cnic_number: values.cnicNumber,
    };

    try {
      let saved: Purchase;
      if (purchase && front && back) {
        saved = await replacePurchase(purchase.id, {
          ...fields,
          cnic_front_pic: front,
          cnic_back_pic: back,
        });
      } else if (purchase) {
        saved = await updatePurchase(purchase.id, fields);
      } else {
        saved = await createPurchase({
          ...fields,
          cnic_front_pic: front!,
          cnic_back_pic: back!,
        });
      }

      notify.success(isEdit ? "Purchase updated." : "Purchase added.");
      onSaved(saved);
      onClose();
    } catch (error) {
      const fieldErrors = getApiFieldErrors(error, FIELD_MAP);
      for (const [field, message] of Object.entries(fieldErrors)) {
        setError(field as keyof PurchaseFormValues, { message });
      }
      notify.error(getApiErrorMessage(error, "Could not save the purchase."));
    }
  }

  return (
    <Modal
      title={isEdit ? `Edit purchase #${purchase?.id}` : "Add purchase"}
      onClose={onClose}
    >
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
            label="Supplier name"
            placeholder="Usman Mobiles"
            error={errors.supplierName?.message}
            {...register("supplierName")}
          />
          <Input
            label="Supplier contact"
            type="tel"
            placeholder="03001234567"
            error={errors.supplierContact?.message}
            {...register("supplierContact")}
          />
        </div>

        <Input
          label="Supplier address"
          placeholder="Hall Road, Lahore"
          error={errors.supplierAddress?.message}
          {...register("supplierAddress")}
        />

        <div className="grid gap-4 sm:grid-cols-2">
          <Input
            label="Purchase price"
            inputMode="decimal"
            placeholder="90000.00"
            error={errors.purchasePrice?.message}
            {...register("purchasePrice")}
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
            {isEdit ? "Save changes" : "Add purchase"}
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

