import { create } from "zustand";

type ModalState = {
  isVisible: boolean;
  content: React.ReactNode | null;
  showModal: (content: React.ReactNode) => void;
  hideModal: () => void;
};

export const useModal = create<ModalState>((set) => ({
  isVisible: false,
  content: null,
  showModal: (content) => set({ isVisible: true, content }),
  hideModal: () => set({ isVisible: false, content: null }),
}));
