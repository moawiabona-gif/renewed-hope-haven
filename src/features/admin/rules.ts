import { z } from "zod";

export const PRODUCT_CATEGORIES = [
  "dry-food",
  "cat-litter",
  "medicines",
  "accessories",
  "cat-food",
  "vitamins",
  "treatments",
] as const;

export const productFieldsSchema = z.object({
  nameAr: z.string().trim().min(1).max(160),
  nameEn: z.string().trim().min(1).max(160),
  category: z.enum(PRODUCT_CATEGORIES),
  price: z.number().finite().min(0).max(100_000_000),
});

export const productUpdateSchema = productFieldsSchema.extend({
  id: z.string().trim().min(1).max(120),
});

export const servicePriceSchema = z.object({
  serviceId: z.string().trim().min(1).max(120),
  price: z.number().finite().min(0).max(100_000_000),
  startingFrom: z.boolean(),
});

export type ProductFields = z.infer<typeof productFieldsSchema>;
export type ProductUpdate = z.infer<typeof productUpdateSchema>;
export type ServicePriceInput = z.infer<typeof servicePriceSchema>;

export type ServicePriceRow = {
  service_id: string;
  price: number | string;
  starting_from: boolean;
};

/** Apply saved prices without changing the clinic's service names or content. */
export function mergeServicePrices<T extends { id: string; price: number | null }>(
  services: readonly T[],
  rows: readonly ServicePriceRow[],
): T[] {
  const prices = new Map(rows.map((row) => [row.service_id, row]));
  return services.map((service) => {
    const saved = prices.get(service.id);
    if (!saved) return { ...service };
    return {
      ...service,
      price: Number(saved.price),
      startingFrom: saved.starting_from,
    };
  });
}
