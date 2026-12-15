import type { ShopProduct } from "@/data/shop";
import type { Product } from "./catalog.functions";

export function productToShopProduct(product: Product): ShopProduct {
  return {
    id: product.id,
    name: product.name_en,
    nameAr: product.name_ar,
    price: Number(product.price),
    consultationOnly: product.consultation_only,
    photoUrl: product.photo_url,
    publishedAt: product.published_at,
  };
}

export function activeShopProducts(products: readonly Product[]): ShopProduct[] {
  return products.filter((product) => product.is_active).map(productToShopProduct);
}
