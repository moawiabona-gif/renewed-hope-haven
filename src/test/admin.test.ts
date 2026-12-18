import { describe, expect, it } from "vitest";
import { mergeServicePrices, productFieldsSchema } from "@/features/admin/rules";

describe("Admin catalogue and service prices", () => {
  it("shows a saved numeric service price instead of the base price", () => {
    const [service] = mergeServicePrices(
      [{ id: "cons-normal", price: 30_000 }],
      [{ service_id: "cons-normal", price: "45000", starting_from: true }],
    );

    expect(service).toEqual({ id: "cons-normal", price: 45_000, startingFrom: true });
  });

  it("keeps the base service price when no admin price is saved", () => {
    const [service] = mergeServicePrices([{ id: "cons-normal", price: 30_000 }], []);

    expect(service).toEqual({ id: "cons-normal", price: 30_000 });
  });

  it("rejects a negative product price", () => {
    expect(productFieldsSchema.safeParse({
      nameAr: "منتج",
      nameEn: "Product",
      category: "accessories",
      price: -1,
    }).success).toBe(false);
  });
});
