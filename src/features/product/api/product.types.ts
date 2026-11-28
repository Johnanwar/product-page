/** Raw EasyOrders product payload (subset we use). */
export interface EasyOrdersVariationProp {
  id: string;
  name: string;
  variation_id: string;
  value?: string;
}

export interface EasyOrdersVariation {
  id: string;
  name: string;
  product_id: string;
  type: string;
  props: EasyOrdersVariationProp[];
}

export interface EasyOrdersVariantProp {
  id: string;
  variation: string;
  variation_prop: string;
  product_variant_id: string;
}

export interface EasyOrdersVariant {
  id: string;
  product_id: string;
  price: number;
  sale_price: number;
  quantity: number;
  taager_code?: string;
  variation_props: EasyOrdersVariantProp[];
}

export interface EasyOrdersCategory {
  id: string;
  name: string;
  slug: string;
  thumb?: string;
  show_in_header?: boolean;
}

export interface EasyOrdersReview {
  id?: string;
  rating: number;
  user_name?: string;
  comment?: string;
  image?: string;
  created_at?: string;
}

export interface EasyOrdersProductResponse {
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
  variations: EasyOrdersVariation[];
  variants: EasyOrdersVariant[];
  categories: EasyOrdersCategory[];
  reviews?: EasyOrdersReview[] | null;
}
