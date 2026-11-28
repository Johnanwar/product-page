import { Product, ProductVariant } from 'features/product/types';
import { EasyOrdersProductResponse } from 'features/product/api/product.types';
import { CartItem } from 'features/cart/types';

export function makeProduct(overrides: Partial<Product> = {}): Product {
  return {
    id: 'p1',
    name: 'Test Product',
    slug: 'test-product',
    price: 100,
    sale_price: 80,
    description: '<p>Hello <strong>world</strong></p>',
    thumb: 'https://example.com/thumb.jpg',
    images: ['https://example.com/a.jpg', 'https://example.com/b.jpg'],
    quantity: 10,
    track_stock: true,
    disable_orders_for_no_stock: true,
    is_quantity_hidden: false,
    variations: [
      {
        id: 'v-color',
        name: 'color',
        product_id: 'p1',
        type: 'image',
        props: [
          {
            id: 'c-brown',
            name: 'brown',
            variation_id: 'v-color',
            value: 'https://example.com/brown.jpg',
          },
          {
            id: 'c-black',
            name: 'black',
            variation_id: 'v-color',
            value: 'https://example.com/black.jpg',
          },
        ],
      },
      {
        id: 'v-size',
        name: 'size',
        product_id: 'p1',
        type: 'button',
        props: [
          { id: 's-40', name: '40', variation_id: 'v-size' },
          { id: 's-42', name: '42', variation_id: 'v-size' },
        ],
      },
    ],
    variants: [
      makeVariant({
        id: 'var-brown-40',
        variation_props: [
          {
            id: 'vp1',
            variation: 'color',
            variation_prop: 'brown',
            product_variant_id: 'var-brown-40',
          },
          {
            id: 'vp2',
            variation: 'size',
            variation_prop: '40',
            product_variant_id: 'var-brown-40',
          },
        ],
      }),
      makeVariant({
        id: 'var-brown-42',
        quantity: 0,
        variation_props: [
          {
            id: 'vp3',
            variation: 'color',
            variation_prop: 'brown',
            product_variant_id: 'var-brown-42',
          },
          {
            id: 'vp4',
            variation: 'size',
            variation_prop: '42',
            product_variant_id: 'var-brown-42',
          },
        ],
      }),
      makeVariant({
        id: 'var-black-40',
        variation_props: [
          {
            id: 'vp5',
            variation: 'color',
            variation_prop: 'black',
            product_variant_id: 'var-black-40',
          },
          {
            id: 'vp6',
            variation: 'size',
            variation_prop: '40',
            product_variant_id: 'var-black-40',
          },
        ],
      }),
    ],
    categories: [
      {
        id: 'cat-1',
        name: 'Women',
        slug: 'women',
        show_in_header: true,
      },
    ],
    reviews: [
      { id: 'r1', rating: 5, user_name: 'A' },
      { id: 'r2', rating: 3, user_name: 'B' },
    ],
    ...overrides,
  };
}

export function makeVariant(
  overrides: Partial<ProductVariant> = {}
): ProductVariant {
  return {
    id: 'var-1',
    product_id: 'p1',
    price: 100,
    sale_price: 80,
    quantity: 5,
    variation_props: [],
    ...overrides,
  };
}

export function makeCartItem(overrides: Partial<CartItem> = {}): CartItem {
  return {
    lineId: 'p1::var-1',
    productId: 'p1',
    variantId: 'var-1',
    slug: 'test-product',
    name: 'Test Product',
    image: 'https://example.com/thumb.jpg',
    unitPrice: 80,
    quantity: 1,
    maxQuantity: 5,
    selectedVariations: { color: 'brown', size: '40' },
    ...overrides,
  };
}

export function makeApiProduct(
  overrides: Partial<EasyOrdersProductResponse> = {}
): EasyOrdersProductResponse {
  return {
    id: 'api-1',
    name: 'API Product',
    slug: 'api-product',
    price: 50,
    sale_price: 0,
    description: 'desc',
    thumb: 'https://example.com/t.jpg',
    images: [],
    quantity: 3,
    track_stock: false,
    disable_orders_for_no_stock: false,
    is_quantity_hidden: false,
    variations: [],
    variants: [],
    categories: [],
    reviews: null,
    ...overrides,
  };
}
