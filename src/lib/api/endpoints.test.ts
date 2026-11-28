import { apiEndpoints } from 'lib/api/endpoints';

describe('apiEndpoints', () => {
  it('builds product slug path', () => {
    expect(apiEndpoints.products.bySlug('store', 'shoes')).toBe(
      'products/slug/store/shoes'
    );
  });
});
