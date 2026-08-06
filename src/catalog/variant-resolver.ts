import type { Product, ProductVariant } from "./types";

interface VariantQuery {
  productId: string;
  size?: string;
  color?: string;
  fit?: "regular" | "tall" | "extended";
}

interface ProductCatalog {
  findById(id: string): Promise<Product | null>;
}

export class VariantResolver {
  constructor(private readonly catalog: ProductCatalog) {}

  async resolve(query: VariantQuery): Promise<ProductVariant | null> {
    const product = await this.catalog.findById(query.productId);
    if (!product) return null;

    return (
      product.variants.find(
        (v) =>
          (!query.size || v.size === query.size) &&
          (!query.color || v.color === query.color) &&
          (!query.fit || v.fit === query.fit),
      ) ?? null
    );
  }

  async listAvailableSizes(productId: string, color?: string): Promise<string[]> {
    const product = await this.catalog.findById(productId);
    if (!product) return [];

    return [
      ...new Set(
        product.variants
          .filter((v) => !color || v.color === color)
          .filter((v) => v.inStock)
          .map((v) => v.size),
      ),
    ];
  }
}
