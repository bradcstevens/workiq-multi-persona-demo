export type Brand = "Columbia" | "Mountain Hardwear" | "SOREL" | "prAna";

export interface Product {
  id: string;
  sku: string;
  name: string;
  brand: Brand;
  category: string;
  variants: ProductVariant[];
}

export interface ProductVariant {
  variantId: string;
  size: string;
  color: string;
  colorCode: string;
  fit: "regular" | "tall" | "extended";
  price: number;
  inStock: boolean;
  inventoryCount: number;
}
