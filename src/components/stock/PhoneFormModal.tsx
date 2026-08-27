"use client";

import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";
import Modal from "@/components/ui/Modal";
import { getApiErrorMessage, getApiFieldErrors } from "@/lib/apiError";
import { notify } from "@/lib/notify";
import { phoneSchema, type PhoneFormValues } from "@/lib/validations/phone";
import { createPhone, updatePhone } from "@/service/phonesService";
import type { Phone } from "@/types/phone";

const FIELD_MAP = {
  brand: "brand",
  model_name: "modelName",
  condition: "condition",
  imei_number1: "imei1",
  imei_number2: "imei2",
  color: "color",
  ram: "ram",
  storage: "storage",
} as const;

const empty: PhoneFormValues = {
  brand: "",
  modelName: "",
  condition: "new",
  imei1: "",
  imei2: "",
  color: "",
  ram: "",
  storage: "",
};

function toPayload(values: PhoneFormValues) {
  return {
    brand: values.brand,
    model_name: values.modelName,
    condition: values.condition,
    imei_number1: values.imei1 || "",
    imei_number2: values.imei2 || "",
    color: values.color || "",
    ram: values.ram || "",
    storage: values.storage || "",
  };
}

type PhoneFormModalProps = {
  phone?: Phone | null;
  onClose: () => void;
  onSaved: (phone: Phone) => void;
};

export default function PhoneFormModal({ phone, onClose, onSaved }: PhoneFormModalProps) {
  const isEdit = Boolean(phone);

  const {
    register,
    handleSubmit,
    reset,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<PhoneFormValues>({
    resolver: zodResolver(phoneSchema),
    defaultValues: empty,
  });

  useEffect(() => {
    if (!phone) {
      reset(empty);
      return;
    }
    reset({
      brand: phone.brand,
      modelName: phone.model_name,
      condition: phone.condition,
      imei1: phone.imei_number1 ?? "",
      imei2: phone.imei_number2 ?? "",
      color: phone.color ?? "",
      ram: phone.ram ?? "",
      storage: phone.storage ?? "",
    });
  }, [phone, reset]);

  async function onSubmit(values: PhoneFormValues) {
    try {
      const saved = isEdit && phone
        ? await updatePhone(phone.id, toPayload(values))
        : await createPhone(toPayload(values));
      notify.success(isEdit ? "Phone updated." : "Phone added to stock.");
      onSaved(saved);
      onClose();
    } catch (error) {
      const fieldErrors = getApiFieldErrors(error, FIELD_MAP);
      for (const [field, message] of Object.entries(fieldErrors)) {
        setError(field as keyof PhoneFormValues, { message });
      }
      notify.error(getApiErrorMessage(error, "Could not save phone."));
    }
  }

  return (
    <Modal title={isEdit ? "Edit phone" : "Add phone"} onClose={onClose}>
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" noValidate>
        <div className="grid gap-4 sm:grid-cols-2">
          <Input
            label="Brand"
            placeholder="Samsung"
            error={errors.brand?.message}
            {...register("brand")}
          />
          <Input
            label="Model"
            placeholder="S24"
            error={errors.modelName?.message}
            {...register("modelName")}
          />
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div className="w-full">
            <label className="mb-1.5 block text-sm font-medium text-mz-text" htmlFor="condition">
              Condition
            </label>
            <select
              id="condition"
              className="h-11 w-full rounded-mz-lg border border-mz-border bg-white px-3 text-sm text-mz-text mz-focus"
              {...register("condition")}
            >
              <option value="new">New</option>
              <option value="used">Used</option>
            </select>
            {errors.condition && (
              <p className="mt-1.5 text-xs text-mz-danger">{errors.condition.message}</p>
            )}
          </div>
          <Input
            label="Color"
            placeholder="black"
            error={errors.color?.message}
            {...register("color")}
          />
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <Input
            label="RAM"
            placeholder="8GB"
            error={errors.ram?.message}
            {...register("ram")}
          />
          <Input
            label="Storage"
            placeholder="256GB"
            error={errors.storage?.message}
            {...register("storage")}
          />
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <Input
            label="IMEI 1"
            placeholder="111222333444555"
            error={errors.imei1?.message}
            {...register("imei1")}
          />
          <Input
            label="IMEI 2"
            placeholder="555444333222111"
            error={errors.imei2?.message}
            {...register("imei2")}
          />
        </div>

        <div className="flex justify-end gap-2 pt-2">
          <Button type="button" variant="outline" onClick={onClose}>
            Cancel
          </Button>
          <Button type="submit" loading={isSubmitting}>
            {isEdit ? "Save changes" : "Add phone"}
          </Button>
        </div>
      </form>
    </Modal>
  );
}
