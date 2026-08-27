import type { ReactNode } from "react";
import { CloseIcon } from "@/components/icons/nav";

type ModalProps = {
  title: string;
  children: ReactNode;
  onClose: () => void;
};

/** Shared centered dialog for create, edit, and detail flows. */
export default function Modal({ title, children, onClose }: ModalProps) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-mz-bg-dark/40 p-4">
      <div className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-mz-xl border border-mz-border bg-white p-6 shadow-[0_10px_40px_-12px_rgb(15_23_42_/_0.2)]">
        <div className="mb-5 flex items-start justify-between">
          <h2 className="text-lg font-semibold text-mz-text">{title}</h2>
          <button
            type="button"
            onClick={onClose}
            className="rounded-mz p-1 text-mz-muted hover:bg-mz-bg"
            aria-label="Close"
          >
            <CloseIcon />
          </button>
        </div>
        {children}
      </div>
    </div>
  );
}
