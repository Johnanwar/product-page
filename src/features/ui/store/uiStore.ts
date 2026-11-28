import { create } from 'zustand';
import { immer } from 'zustand/middleware/immer';

interface UiState {
  isMobileMenuOpen: boolean;
  openMobileMenu: () => void;
  closeMobileMenu: () => void;
  toggleMobileMenu: () => void;
}

export const useUiStore = create<UiState>()(
  immer((set) => ({
    isMobileMenuOpen: false,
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
  }))
);
