import {
  selectCartIsEmpty,
  selectCartItemCount,
  selectCartSubtotal,
  useCartStore,
} from 'features/cart/store/cartStore';
import { makeCartItem } from 'test-utils/fixtures';

describe('cartStore', () => {
  beforeEach(() => {
    localStorage.clear();
    useCartStore.setState({ items: [], isOpen: false });
  });

  it('adds a new item', () => {
    const { lineId: _lineId, ...payload } = makeCartItem({ quantity: 2 });
    useCartStore.getState().addItem(payload);
    const { items } = useCartStore.getState();
    expect(items).toHaveLength(1);
    expect(items[0].lineId).toBe('p1::var-1');
    expect(items[0].quantity).toBe(2);
    expect(selectCartItemCount(useCartStore.getState())).toBe(2);
    expect(selectCartIsEmpty(useCartStore.getState())).toBe(false);
  });

  it('merges quantity for the same variant', () => {
    const payload = makeCartItem({ quantity: 2, maxQuantity: 5 });
    useCartStore.getState().addItem(payload);
    useCartStore.getState().addItem({ ...payload, quantity: 2 });
    expect(useCartStore.getState().items[0].quantity).toBe(4);
  });

  it('caps quantity at maxQuantity when merging', () => {
    const payload = makeCartItem({ quantity: 3, maxQuantity: 5 });
    useCartStore.getState().addItem(payload);
    useCartStore.getState().addItem({ ...payload, quantity: 4 });
    expect(useCartStore.getState().items[0].quantity).toBe(5);
  });

  it('removes an item', () => {
    useCartStore.getState().addItem(makeCartItem());
    useCartStore.getState().removeItem('p1::var-1');
    expect(useCartStore.getState().items).toHaveLength(0);
    expect(selectCartIsEmpty(useCartStore.getState())).toBe(true);
  });

  it('updates quantity and removes when quantity <= 0', () => {
    useCartStore.getState().addItem(makeCartItem({ quantity: 2, maxQuantity: 4 }));
    useCartStore.getState().updateQuantity('p1::var-1', 3);
    expect(useCartStore.getState().items[0].quantity).toBe(3);

    useCartStore.getState().updateQuantity('p1::var-1', 10);
    expect(useCartStore.getState().items[0].quantity).toBe(4);

    useCartStore.getState().updateQuantity('p1::var-1', 0);
    expect(useCartStore.getState().items).toHaveLength(0);
  });

  it('ignores updateQuantity for missing line', () => {
    useCartStore.getState().updateQuantity('missing', 2);
    expect(useCartStore.getState().items).toHaveLength(0);
  });

  it('clears cart and toggles drawer', () => {
    useCartStore.getState().addItem(makeCartItem());
    useCartStore.getState().openCart();
    expect(useCartStore.getState().isOpen).toBe(true);

    useCartStore.getState().closeCart();
    expect(useCartStore.getState().isOpen).toBe(false);

    useCartStore.getState().toggleCart();
    expect(useCartStore.getState().isOpen).toBe(true);

    useCartStore.getState().clearCart();
    expect(useCartStore.getState().items).toHaveLength(0);
  });

  it('computes subtotal', () => {
    const { lineId: _a, ...first } = makeCartItem({
      quantity: 2,
      unitPrice: 10,
    });
    const { lineId: _b, ...second } = makeCartItem({
      productId: 'p2',
      variantId: 'v2',
      quantity: 1,
      unitPrice: 5,
    });
    useCartStore.getState().addItem(first);
    useCartStore.getState().addItem(second);
    expect(selectCartSubtotal(useCartStore.getState())).toBe(25);
  });

  it('persists items to localStorage', () => {
    useCartStore.getState().addItem(makeCartItem({ quantity: 1 }));
    const raw = localStorage.getItem('pdp-cart-v1');
    expect(raw).toBeTruthy();
    expect(raw).toContain('Test Product');
  });

  it('merges without maxQuantity cap', () => {
    const { lineId: _id, maxQuantity: _max, ...payload } = makeCartItem({
      quantity: 2,
    });
    useCartStore.getState().addItem(payload);
    useCartStore.getState().addItem({ ...payload, quantity: 3 });
    expect(useCartStore.getState().items[0].quantity).toBe(5);
  });

  it('builds base line id when variant is null', () => {
    const { lineId: _id, ...payload } = makeCartItem({
      variantId: null,
      quantity: 1,
    });
    useCartStore.getState().addItem(payload);
    expect(useCartStore.getState().items[0].lineId).toBe('p1::base');
  });
});
