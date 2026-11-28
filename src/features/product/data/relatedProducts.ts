const asset = (fileName: string) =>
  `${process.env.PUBLIC_URL}/images/products/related-products/${encodeURIComponent(fileName)}`;

export interface RelatedProductItem {
  id: string;
  brand: string;
  name: string;
  price: number;
  rating: number;
  soldCount: number;
  image: string;
  href: string;
}

export const RELATED_PRODUCTS: RelatedProductItem[] = [
  {
    id: 'related-1',
    brand: 'Whistle',
    name: 'Wide Leg Cropped Jeans, Denim',
    price: 26,
    rating: 4.8,
    soldCount: 1238,
    image: asset('image 28.png'),
    href: '/products/wide-leg-cropped-jeans',
  },
  {
    id: 'related-2',
    brand: 'John Lewis ANYDAY',
    name: 'Long Sleeve Utility Shirt, Navy, 6',
    price: 26,
    rating: 4.8,
    soldCount: 1238,
    image: asset('image 28 2.png'),
    href: '/products/long-sleeve-utility-shirt',
  },
  {
    id: 'related-3',
    brand: 'John Lewis ANYDAY',
    name: 'Stripe Curved Hem Shirt, Blue',
    price: 32,
    rating: 4.5,
    soldCount: 620,
    image: asset('image 28 3.png'),
    href: '/products/stripe-curved-hem-shirt',
  },
  {
    id: 'related-4',
    brand: 'John Lewis ANYDAY',
    name: 'Denim Overshirt, Mid Wash',
    price: 40,
    rating: 4.6,
    soldCount: 238,
    image: asset('image 28 4.png'),
    href: '/products/denim-overshirt',
  },
  {
    id: 'related-5',
    brand: 'John Lewis',
    name: 'Linen Blazer, Navy',
    price: 79,
    rating: 4.8,
    soldCount: 1238,
    image: asset('image 28 5.png'),
    href: '/products/linen-blazer',
  },
];
