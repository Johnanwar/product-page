import { create } from 'zustand';
import { immer } from 'zustand/middleware/immer';

export interface ToastPayload {
  id: string;
  message: string;
  actionLabel?: string;
  actionTo?: string;
}

interface UiState {
  isMobileMenuOpen: boolean;
  toast: ToastPayload | null;
  openMobileMenu: () => void;
  closeMobileMenu: () => void;
  toggleMobileMenu: () => void;
  showToast: (toast: Omit<ToastPayload, 'id'> & { id?: string }) => void;
  hideToast: () => void;
}

export const useUiStore = create<UiState>()(
  immer((set) => ({
    isMobileMenuOpen: false,
    toast: null,
    openMobileMenu: () =>
      set((state) => {
        state.isMobileMenuOpen = true;
      }),
    closeMobileMenu: () =>
      set((state) => {
        state.isMobileMenuOpen = false;
      }),
    toggleMobileMenu: () =>
      set((state) => {
        state.isMobileMenuOpen = !state.isMobileMenuOpen;
      }),
    showToast: (toast) =>
      set((state) => {
        state.toast = {
          id: toast.id ?? `${Date.now()}`,
          message: toast.message,
          actionLabel: toast.actionLabel,
          actionTo: toast.actionTo,
        };
      }),
    hideToast: () =>
      set((state) => {
        state.toast = null;
      }),
  }))
);
