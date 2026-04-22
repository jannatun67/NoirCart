export interface ProductImage {
  url: string;
  alt: string;
  width?: number;
  height?: number;
}

export interface Product {
  _id: string;
  name: string;
  slug: string;
  description: string;
  shortDescription: string;
  price: number;
  compareAtPrice?: number;       // original price before discount
  images: ProductImage[];
  category: ProductCategory;
  tags: string[];
  stock: number;
  featured: boolean;
  active: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export type ProductCategory =
  | "outerwear"
  | "tops"
  | "bottoms"
  | "footwear"
  | "accessories"
  | "essentials";

export const PRODUCT_CATEGORIES: { value: ProductCategory; label: string }[] = [
  { value: "outerwear", label: "Outerwear" },
  { value: "tops", label: "Tops" },
  { value: "bottoms", label: "Bottoms" },
  { value: "footwear", label: "Footwear" },
  { value: "accessories", label: "Accessories" },
  { value: "essentials", label: "Essentials" },
];

/* ── Payload for creating/updating a product ── */
export interface ProductInput {
  name: string;
  description: string;
  shortDescription: string;
  price: number;
  compareAtPrice?: number;
  images: ProductImage[];
  category: ProductCategory;
  tags: string[];
  stock: number;
  featured: boolean;
  active: boolean;
}