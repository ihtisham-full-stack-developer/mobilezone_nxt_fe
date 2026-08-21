import axios from "axios";

type FieldErrors = Record<string, string>;

function firstMessage(value: unknown): string | undefined {
  if (typeof value === "string" && value.trim()) return value;
  if (Array.isArray(value) && value.length > 0) return firstMessage(value[0]);
  return undefined;
}

/** Pull a single human-readable message from a Django / DRF error body. */
export function getApiErrorMessage(error: unknown, fallback = "Something went wrong. Please try again.") {
  if (!axios.isAxiosError(error)) return fallback;

  const data = error.response?.data;
  if (!data) return error.message || fallback;
  if (typeof data === "string") return data;

  const detail = firstMessage(data.detail) ?? firstMessage(data.non_field_errors);
  if (detail) return detail;

  if (typeof data === "object") {
    for (const value of Object.values(data as Record<string, unknown>)) {
      const message = firstMessage(value);
      if (message) return message;
    }
  }

  return fallback;
}

/** Map DRF field errors onto react-hook-form field names. */
export function getApiFieldErrors(
  error: unknown,
  fieldMap: Record<string, string>
): FieldErrors {
  if (!axios.isAxiosError(error)) return {};
  const data = error.response?.data;
  if (!data || typeof data !== "object") return {};

  const next: FieldErrors = {};
  for (const [apiField, formField] of Object.entries(fieldMap)) {
    const message = firstMessage((data as Record<string, unknown>)[apiField]);
    if (message) next[formField] = message;
  }
  return next;
}
