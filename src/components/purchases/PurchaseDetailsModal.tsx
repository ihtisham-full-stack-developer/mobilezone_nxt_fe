import Button from "@/components/ui/Button";
import Modal from "@/components/ui/Modal";
import {
  formatPurchaseDate,
  formatPurchasePrice,
  purchaseMediaUrl,
  purchasePhoneLabel,
} from "@/lib/purchase";
import type { Purchase } from "@/types/purchase";

type PurchaseDetailsModalProps = {
  purchase: Purchase;
  deleting: boolean;
  onClose: () => void;
  onEdit: () => void;
  onDelete: () => void;
};

export default function PurchaseDetailsModal({
  purchase,
  deleting,
  onClose,
  onEdit,
  onDelete,
}: PurchaseDetailsModalProps) {
  return (
    <Modal title={`Purchase #${purchase.id}`} onClose={onClose}>
      <p className="-mt-3 mb-5 text-sm text-mz-muted">{formatPurchaseDate(purchase)}</p>

      <dl className="grid grid-cols-1 gap-4 text-sm sm:grid-cols-2">
        <Detail label="Supplier" value={purchase.supplier_name} />
        <Detail label="Contact" value={purchase.supplier_contact} />
        <Detail label="CNIC" value={purchase.cnic_number} />
        <Detail label="Purchase price" value={formatPurchasePrice(purchase.purchase_price)} />
        <Detail label="Phone" value={purchasePhoneLabel(purchase)} wide />
        <Detail label="Address" value={purchase.supplier_address} wide />
      </dl>

      <p className="mb-2 mt-5 text-sm font-medium">CNIC images</p>
      <div className="grid grid-cols-2 gap-3">
        <CnicImage label="Front" src={purchaseMediaUrl(purchase.cnic_front_pic)} />
        <CnicImage label="Back" src={purchaseMediaUrl(purchase.cnic_back_pic)} />
      </div>

      <div className="mt-6 flex justify-between gap-2">
        <Button
          type="button"
          variant="outline"
          loading={deleting}
          onClick={onDelete}
          className="border-red-200 text-mz-danger hover:bg-red-50"
        >
          Delete purchase
        </Button>
        <Button type="button" onClick={onEdit} disabled={deleting}>
          Edit purchase
        </Button>
      </div>
    </Modal>
  );
}

function Detail({ label, value, wide = false }: { label: string; value: string; wide?: boolean }) {
  return (
    <div className={wide ? "sm:col-span-2" : undefined}>
      <dt className="text-mz-muted">{label}</dt>
      <dd className="mt-0.5 font-medium text-mz-text">{value || "—"}</dd>
    </div>
  );
}

function CnicImage({ label, src }: { label: string; src: string | null }) {
  if (!src) {
    return (
      <div className="flex h-32 items-center justify-center rounded-mz-lg border border-dashed border-mz-border bg-mz-bg text-sm text-mz-muted">
        No {label.toLowerCase()} image
      </div>
    );
  }

  return (
    <a
      href={src}
      target="_blank"
      rel="noreferrer"
      aria-label={`Open CNIC ${label.toLowerCase()} image`}
      className="relative block h-32 rounded-mz-lg border border-mz-border bg-cover bg-center"
      style={{ backgroundImage: `url(${JSON.stringify(src)})` }}
    >
      <span className="absolute bottom-2 left-2 rounded bg-mz-bg-dark/75 px-2 py-1 text-xs font-medium text-white">
        {label} · Open
      </span>
    </a>
  );
}

