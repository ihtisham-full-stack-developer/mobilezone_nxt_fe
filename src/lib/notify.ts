import { toast } from "sonner";

/** App-wide toast helpers — success / error use Graphite Emerald colors. */
export const notify = {
  success(message: string) {
    toast.success(message, {
      style: {
        background: "#ECFDF5",
        border: "1px solid #A7F3D0",
        color: "#065F46",
      },
    });
  },
  error(message: string) {
    toast.error(message, {
      style: {
        background: "#FEF2F2",
        border: "1px solid #FECACA",
        color: "#991B1B",
      },
    });
  },
  info(message: string) {
    toast(message, {
      style: {
        background: "#F8FAFC",
        border: "1px solid #E2E8F0",
        color: "#0F172A",
      },
    });
  },
};
