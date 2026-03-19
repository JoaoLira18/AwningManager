import { create } from "zustand";

type ToastType = "success" | "error" | "info" | "warning";

type ToastState = {
  type: ToastType;
  message: string | null;
  setToast: (type: ToastType, message: string) => void;
  clearToast: () => void;
};

export const useToast = create<ToastState>((set) => ({
  message: null,
  type: "success",
  setToast: (type, message) => set({ type, message }),
  clearToast: () => set({ message: null }),
}));
