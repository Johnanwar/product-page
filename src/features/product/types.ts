export interface GalleryImage {
  id: string;
  thumb: string;
  src: string;
}

export interface VariationProp {
  id: string;
  name: string;
  variation_id: string;
  value?: string;
}

export interface ProductVariation {
  id: string;
  name: string;
  product_id: string;
  type: 'image' | 'button' | 'color' | string;
  props: VariationProp[];
}

export interface VariantPropLink {
  id: string;
  variation: string;
  variation_prop: string;
  product_variant_id: string;
}

export interface ProductVariant {
  id: string;
  product_id: string;
  price: number;
  sale_price: number;
  quantity: number;
  taager_code?: string;
  variation_props: VariantPropLink[];
}

export interface ProductCategory {
  id: string;
  name: string;
  slug: string;
  thumb?: string;
  show_in_header?: boolean;
}

export interface ProductReview {
  id?: string;
  rating: number;
  user_name?: string;
  comment?: string;
  image?: string;
  created_at?: string;
}

export interface Product {
  id: string;
  name: string;
  slug: string;
  price: number;
  sale_price: number;
  description: string;
  thumb: string;
  images: string[];
  quantity: number;
  track_stock: boolean;
  disable_orders_for_no_stock: boolean;
  is_quantity_hidden: boolean;
  custom_currency?: string;
  variations: ProductVariation[];
  variants: ProductVariant[];
  categories: ProductCategory[];
  reviews?: ProductReview[] | null;
}
