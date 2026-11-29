import { describe, expect, it } from "vitest";
import { SHOP_CATEGORIES, shopOrderMessage, shopPrice } from "@/data/shop";

const expectedPrices: [string, number][] = [
  ["Alpha 1kg Kitten", 65000],
  ["My Dear 1.5kg", 75000],
  ["Friskies 300g", 47000],
  ["Kiki Regular 800g", 65000],
  ["Vita Regular 800g", 65000],
  ["Catnip Herb Only", 50000],
  ["Kiki Cat Turkish 5L", 65000],
  ["Cats Club Turkish 5L", 65000],
  ["Cat Moon Turkish 5L", 65000],
  ["Fresh Turkish 5L", 65000],
  ["Zii Turkish 5L", 65000],
  ["Feline Turkish 5L", 65000],
  ["Lindo Cat Turkish 5L", 65000],
  ["K9 Chinese 5L", 65000],
  ["Large Cage", 80000],
  ["Large Transport Bag", 50000],
  ["Medium Transport Bag", 45000],
  ["Small Transport Bag", 40000],
  ["Cat and Dog Bed", 60000],
  ["Large Litter Box", 60000],
  ["Medium Litter Box", 50000],
  ["Small Litter Box", 40000],
  ["Scoop", 35000],
  ["Silicone Hair Remover", 35000],
  ["Paper Hair Remover", 33000],
  ["Wooden Magic Hair Remover", 35000],
  ["Automatic Feeder", 60000],
  ["Large Steel Bowl", 50000],
  ["Plastic Double Bowl", 45000],
  ["Neck Collar with Bell", 35000],
  ["Walking Collar", 45000],
  ["Double Sided Dog Comb", 35000],
  ["T Dog Comb", 35000],
  ["Double T Dog Comb", 35000],
  ["Deworming Pill Syringe", 35000],
  ["Surgical Neck Collar E-Collar", 40000],
  ["Imported Brush", 40000],
  ["Small Steel Teeth Brush", 35000],
  ["Dog Muzzle", 60000],
  ["Dog Chew Toy", 40000],
  ["Cat Chew Toy", 40000],
  ["Leash with Harness for Small Dogs", 60000],
];

describe("Shop catalogue pricing", () => {
  const products = SHOP_CATEGORIES.flatMap((category) => category.products);

  it.each(expectedPrices)("preserves the supplied SDG price for %s", (name, price) => {
    expect(products.find((product) => product.name === name)?.price).toBe(price);
  });

  it("keeps all 42 products in the three supplied categories", () => {
    expect(SHOP_CATEGORIES.map((category) => category.products.length)).toEqual([6, 8, 28]);
    expect(new Set(products.map((product) => product.name)).size).toBe(42);
  });

  it.each([
    { id: "dry-food", expected: expectedPrices.slice(0, 6) },
    { id: "cat-litter", expected: expectedPrices.slice(6, 14) },
    { id: "accessories", expected: expectedPrices.slice(14) },
  ])("keeps every supplied product in its correct $id category", ({ id, expected }) => {
    const category = SHOP_CATEGORIES.find((entry) => entry.id === id);
    expect(category?.products.map((product) => [product.name, product.price])).toEqual(expected);
  });

  it("uses comma-separated SDG amounts", () => {
    expect(shopPrice(65000)).toBe("65,000 SDG");
    expect(shopPrice(33000)).toBe("33,000 SDG");
  });

  it("includes the selected product and exact price in the WhatsApp order", () => {
    const product = { name: "Paper Hair Remover", price: 33000 };
    expect(shopOrderMessage(product, "en")).toContain("Paper Hair Remover");
    expect(shopOrderMessage(product, "en")).toContain("33,000 SDG");
    expect(shopOrderMessage(product, "ar")).toContain("33000 جنيه");
  });

  it("displays Arabic prices in Sudanese pounds exactly as supplied", () => {
    expect(shopPrice(65000, "ar")).toBe("65000 جنيه");
    expect(shopPrice(33000, "ar")).toBe("33000 جنيه");
    expect(shopPrice(80000, "ar")).toBe("80000 جنيه");
  });
});