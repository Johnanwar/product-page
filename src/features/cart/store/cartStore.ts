import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { immer } from 'zustand/middleware/immer';
import { CartItem } from 'features/cart/types';

interface CartState {
  items: CartItem[];
  addItem: (item: Omit<CartItem, 'lineId'> & { lineId?: string }) => void;
  removeItem: (lineId: string) => void;
  updateQuantity: (lineId: string, quantity: number) => void;
  clearCart: () => void;
}

const buildLineId = (productId: string, variantId: string | null) =>
  `${productId}::${variantId ?? 'base'}`;

export const useCartStore = create<CartState>()(
  persist(
    immer((set) => ({
      items: [],
      addItem: (payload) =>
        set((state) => {
          const lineId =
            payload.lineId ?? buildLineId(payload.productId, payload.variantId);
          const existing = state.items.find((item) => item.lineId === lineId);
          if (existing) {
            const nextQty = existing.quantity + payload.quantity;
            const max = existing.maxQuantity ?? payload.maxQuantity;
            existing.quantity = max ? Math.min(nextQty, max) : nextQty;
            return;
          }
          state.items.push({ ...payload, lineId });
        }),
      removeItem: (lineId) =>
        set((state) => {
          state.items = state.items.filter((item) => item.lineId !== lineId);
        }),
      updateQuantity: (lineId, quantity) =>
        set((state) => {
          const item = state.items.find((entry) => entry.lineId === lineId);
          if (!item) return;
          if (quantity <= 0) {
            state.items = state.items.filter((entry) => entry.lineId !== lineId);
            return;
          }
          const max = item.maxQuantity;
          item.quantity = max ? Math.min(quantity, max) : quantity;
        }),
      clearCart: () =>
        set((state) => {
          state.items = [];
        }),
    })),
    {
      name: 'pdp-cart-v1',
      partialize: (state) => ({ items: state.items }),
    }
  )
);

export const selectCartItemCount = (state: CartState) =>
  state.items.reduce((sum, item) => sum + item.quantity, 0);

export const selectCartSubtotal = (state: CartState) =>
  state.items.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0);

export const selectCartIsEmpty = (state: CartState) => state.items.length === 0;
