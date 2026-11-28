import {
  getDefaultSelection,
  getProductBrand,
  getProductRating,
  mapEasyOrdersProduct,
  mapProductGallery,
  mapToRelatedProductItem,
  normalizeProductList,
} from 'features/product/api/product.mapper';
import { makeApiProduct, makeProduct } from 'test-utils/fixtures';

describe('product.mapper', () => {
  it('maps easy orders payload with defaults', () => {
    const product = mapEasyOrdersProduct(
      makeApiProduct({
        description: undefined,
        images: undefined,
        variations: undefined,
        variants: undefined,
        categories: undefined,
        reviews: undefined,
        custom_currency: '',
      } as never)
    );

    expect(product.description).toBe('');
    expect(product.images).toEqual([]);
    expect(product.variations).toEqual([]);
    expect(product.variants).toEqual([]);
    expect(product.categories).toEqual([]);
    expect(product.reviews).toBeNull();
    expect(product.custom_currency).toBeUndefined();
  });

  it('maps nested variations and variants', () => {
    const product = mapEasyOrdersProduct(
      makeApiProduct({
        custom_currency: 'USD',
        variations: [
          {
            id: 'v1',
            name: 'size',
            product_id: 'api-1',
            type: 'button',
            props: [
              {
                id: 'p1',
                name: '40',
                variation_id: 'v1',
                value: undefined,
              },
            ],
          },
        ],
        variants: [
          {
            id: 'vr1',
            product_id: 'api-1',
            price: 10,
            sale_price: 0,
            quantity: 1,
            variation_props: [
              {
                id: 'vp1',
                variation: 'size',
                variation_prop: '40',
                product_variant_id: 'vr1',
              },
            ],
          },
        ],
        categories: [
          {
            id: 'c1',
            name: 'Shoes',
            slug: 'shoes',
            thumb: 't.jpg',
            show_in_header: true,
          },
        ],
        reviews: [{ rating: 4 }],
      })
    );

    expect(product.custom_currency).toBe('USD');
    expect(product.variations[0].props[0].name).toBe('40');
    expect(product.variants[0].id).toBe('vr1');
    expect(product.categories[0].name).toBe('Shoes');
  });

  it('builds gallery and default selection', () => {
    const product = makeProduct();
    const gallery = mapProductGallery(product, 'https://example.com/brown.jpg');
    expect(gallery[0].src).toBe('https://example.com/brown.jpg');

    expect(getDefaultSelection(product)).toEqual({
      color: 'brown',
      size: '40',
    });
  });

  it('resolves brand and rating', () => {
    const product = makeProduct();
    expect(getProductBrand(product, 'Fallback')).toBe('Women');
    expect(getProductBrand(makeProduct({ categories: [] }), 'Fallback')).toBe(
      'Fallback'
    );
    expect(getProductRating(product)).toBe(4);
    expect(getProductRating(makeProduct({ reviews: null }))).toBeNull();
    expect(getProductRating(makeProduct({ reviews: [] }))).toBeNull();
  });

  it('maps related product cards and list payloads', () => {
    const related = mapToRelatedProductItem(makeProduct({ sale_price: 80 }));
    expect(related.price).toBe(80);
    expect(related.brand).toBe('Women');
    expect(related.rating).toBe(4);

    expect(normalizeProductList([makeApiProduct()])).toHaveLength(1);
    expect(
      normalizeProductList({ data: [makeApiProduct()] })
    ).toHaveLength(1);
    expect(
      normalizeProductList({ products: [makeApiProduct()] })
    ).toHaveLength(1);
    expect(normalizeProductList({ message: 'success' })).toEqual([]);
  });
});
