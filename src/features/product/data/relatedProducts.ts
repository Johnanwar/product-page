const asset = (fileName: string) =>
  `${process.env.PUBLIC_URL}/images/products/related-products/${encodeURIComponent(fileName)}`;

export interface RelatedProductItem {
  id: string;
  slug: string;
  brand: string;
  name: string;
  price: number;
  rating: number;
  soldCount: number;
  image: string;
}

export const RELATED_PRODUCTS: RelatedProductItem[] = [
  {
    id: 'related-1',
    slug: 'wide-leg-cropped-jeans',
    brand: 'Whistle',
    name: 'Wide Leg Cropped Jeans, Denim',
    price: 26,
    rating: 4.8,
    soldCount: 1238,
    image: asset('image 28.png'),
  },
  {
    id: 'related-2',
    slug: 'long-sleeve-utility-shirt',
    brand: 'John Lewis ANYDAY',
    name: 'Long Sleeve Utility Shirt, Navy, 6',
    price: 26,
    rating: 4.8,
    soldCount: 1238,
    image: asset('image 28 2.png'),
  },
  {
    id: 'related-3',
    slug: 'stripe-curved-hem-shirt',
    brand: 'John Lewis ANYDAY',
    name: 'Stripe Curved Hem Shirt, Blue',
    price: 32,
    rating: 4.5,
    soldCount: 620,
    image: asset('image 28 3.png'),
  },
  {
    id: 'related-4',
    slug: 'denim-overshirt',
    brand: 'John Lewis ANYDAY',
    name: 'Denim Overshirt, Mid Wash',
    price: 40,
    rating: 4.6,
    soldCount: 238,
    image: asset('image 28 4.png'),
  },
  {
    id: 'related-5',
    slug: 'linen-blazer',
    brand: 'John Lewis',
    name: 'Linen Blazer, Navy',
    price: 79,
    rating: 4.8,
    soldCount: 1238,
    image: asset('image 28 5.png'),
  },
];
