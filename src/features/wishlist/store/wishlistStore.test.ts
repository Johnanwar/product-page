import { useWishlistStore } from 'features/wishlist/store/wishlistStore';

describe('wishlistStore', () => {
  beforeEach(() => {
    localStorage.clear();
    useWishlistStore.setState({ items: [] });
  });

  it('toggles wishlist items', () => {
    const item = {
      productId: 'p1',
      slug: 'p1',
      name: 'Product',
      image: '/a.jpg',
      unitPrice: 10,
    };

    useWishlistStore.getState().toggleItem(item);
    expect(useWishlistStore.getState().items).toHaveLength(1);
    expect(useWishlistStore.getState().hasItem('p1')).toBe(true);

    useWishlistStore.getState().toggleItem(item);
    expect(useWishlistStore.getState().items).toHaveLength(0);
  });

  it('removes and clears items', () => {
    useWishlistStore.getState().toggleItem({
      productId: 'p1',
      slug: 'p1',
      name: 'Product',
      image: '/a.jpg',
      unitPrice: 10,
    });
    useWishlistStore.getState().toggleItem({
      productId: 'p2',
      slug: 'p2',
      name: 'Product 2',
      image: '/b.jpg',
      unitPrice: 12,
    });

    useWishlistStore.getState().removeItem('p1');
    expect(useWishlistStore.getState().items).toHaveLength(1);

    useWishlistStore.getState().clear();
    expect(useWishlistStore.getState().items).toHaveLength(0);
  });
});
