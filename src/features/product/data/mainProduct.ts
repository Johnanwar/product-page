import { Product } from 'features/product/types';

const asset = (fileName: string) =>
  `${process.env.PUBLIC_URL}/images/products/main-product/${encodeURIComponent(fileName)}`;

const hq = (fileName: string) =>
  `${process.env.PUBLIC_URL}/images/products/main-product/${encodeURIComponent(fileName)}`;

export interface GalleryImage {
  id: string;
  thumb: string;
  src: string;
}

/** Thumbs stay small exports; main viewer uses larger matched sources. */
export const MAIN_PRODUCT_GALLERY: GalleryImage[] = [
  {
    id: 'front',
    thumb: asset('image 19.png'),
    src: asset('image 19.png'),
  },
  {
    id: 'angle-1',
    thumb: asset('Frame 139.png'),
    src: hq('Frame 139.png'),
  },
  {
    id: 'angle-2',
    thumb: asset('image 20.png'),
    src: hq('image 20.png'),
  },
  {
    id: 'angle-3',
    thumb: asset('image 21.png'),
    src: hq('image 21.png'),
  },
  {
    id: 'angle-4',
    thumb: asset('image 23.png'),
    src: hq('image 23.png'),
  },
];

export const MAIN_PRODUCT_IMAGES = MAIN_PRODUCT_GALLERY.map((item) => item.src);

export const MAIN_PRODUCT_COLORS = [
  { id: 'color-royal-brown', name: 'Royal Brown', value: '#4B3621' },
  { id: 'color-off-white', name: 'Off White', value: '#EAEAEA' },
  { id: 'color-steel-blue', name: 'Steel Blue', value: '#467297' },
  { id: 'color-charcoal', name: 'Charcoal', value: '#1A1C20' },
] as const;

export const MAIN_PRODUCT_SIZES = ['6', '8', '10', '14', '18', '20'] as const;

const PRODUCT_ID = 'main-product-overshirt';
const COLOR_VAR_ID = 'var-color';
const SIZE_VAR_ID = 'var-size';

const variants = MAIN_PRODUCT_COLORS.flatMap((color) =>
  MAIN_PRODUCT_SIZES.map((size) => ({
    id: `variant-${color.id}-${size}`,
    product_id: PRODUCT_ID,
    price: 40,
    sale_price: 28,
    quantity: 10,
    variation_props: [
      {
        id: `vp-${color.id}-${size}-color`,
        variation: 'color',
        variation_prop: color.name,
        product_variant_id: `variant-${color.id}-${size}`,
      },
      {
        id: `vp-${color.id}-${size}-size`,
        variation: 'size',
        variation_prop: size,
        product_variant_id: `variant-${color.id}-${size}`,
      },
    ],
  }))
);

export const MAIN_PRODUCT_DESCRIPTION = `
<p>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit.</p>
`;

export const mainProduct: Product = {
  id: PRODUCT_ID,
  name: 'Long Sleeve Overshirt, Khaki, 6',
  slug: 'long-sleeve-overshirt-khaki',
  price: 40,
  sale_price: 28,
  description: MAIN_PRODUCT_DESCRIPTION,
  thumb: MAIN_PRODUCT_GALLERY[0].src,
  images: MAIN_PRODUCT_GALLERY.slice(1).map((item) => item.src),
  quantity: 100,
  track_stock: false,
  disable_orders_for_no_stock: false,
  is_quantity_hidden: true,
  custom_currency: 'GBP',
  variations: [
    {
      id: COLOR_VAR_ID,
      name: 'color',
      product_id: PRODUCT_ID,
      type: 'color',
      props: MAIN_PRODUCT_COLORS.map((color) => ({
        id: color.id,
        name: color.name,
        variation_id: COLOR_VAR_ID,
        value: color.value,
      })),
    },
    {
      id: SIZE_VAR_ID,
      name: 'size',
      product_id: PRODUCT_ID,
      type: 'button',
      props: MAIN_PRODUCT_SIZES.map((size) => ({
        id: `size-${size}`,
        name: size,
        variation_id: SIZE_VAR_ID,
      })),
    },
  ],
  variants,
  categories: [
    { id: 'cat-women', name: 'Women', slug: 'women' },
    {
      id: 'cat-shirts',
      name: "Women's Shirts & Tops",
      slug: 'womens-shirts-tops',
    },
  ],
  reviews: [
    {
      id: 'r1',
      rating: 4.5,
      user_name: 'Design',
      comment: 'Design rating',
    },
  ],
};

export const MAIN_PRODUCT_META = {
  brand: 'John Lewis ANYDAY',
  soldCount: 1238,
  rating: 4.5,
};
