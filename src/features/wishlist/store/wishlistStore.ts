import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { immer } from 'zustand/middleware/immer';
import { WishlistItem } from 'features/wishlist/types';

interface WishlistState {
  items: WishlistItem[];
  toggleItem: (item: WishlistItem) => void;
  removeItem: (productId: string) => void;
  clear: () => void;
  hasItem: (productId: string) => boolean;
}

export const useWishlistStore = create<WishlistState>()(
  persist(
    immer((set, get) => ({
      items: [],
      toggleItem: (item) =>
        set((state) => {
          const exists = state.items.some(
            (entry) => entry.productId === item.productId
          );
          if (exists) {
            state.items = state.items.filter(
              (entry) => entry.productId !== item.productId
            );
            return;
          }
          state.items.push(item);
        }),
      removeItem: (productId) =>
        set((state) => {
          state.items = state.items.filter(
            (entry) => entry.productId !== productId
          );
        }),
      clear: () =>
        set((state) => {
          state.items = [];
        }),
      hasItem: (productId) =>
        get().items.some((entry) => entry.productId === productId),
    })),
    {
      name: 'pdp-wishlist-v1',
      partialize: (state) => ({ items: state.items }),
    }
  )
);

export const selectWishlistCount = (state: WishlistState) => state.items.length;
