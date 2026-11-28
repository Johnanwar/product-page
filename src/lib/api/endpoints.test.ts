import { apiEndpoints } from 'lib/api/endpoints';

describe('apiEndpoints', () => {
  it('builds product slug path', () => {
    expect(apiEndpoints.products.bySlug('store', 'shoes')).toBe(
      'products/slug/store/shoes'
    );
  });

  it('exposes products list path', () => {
    expect(apiEndpoints.products.list).toBe('external-apps/products');
  });
});
