import { describe, expect, it } from "vitest";
import {
  SHOP_CATEGORIES,
  isValidWhatsAppPhone,
  shopFullOrderMessage,
  shopName,
  shopOrderMessage,
  shopCategoryById,
  shopPrice,
  supplySubcategories,
  type ShopProduct,
} from "@/data/shop";

const expectedPrices: [string, number][] = [
  ["Alpha 1kg Kitten", 80000],
  ["My Dear 1.5kg", 90000],
  ["Friskies 300g", 62000],
  ["Kiki Normal 800g", 80000],
  ["Vita Normal 800g", 80000],
  ["Cat Nip", 65000],
  ["Kiki Cat Turkish 5L", 80000],
  ["Cats Club Turkish 5L", 80000],
  ["Cat Moon Turkish 5L", 80000],
  ["Fresh Turkish 5L", 80000],
  ["Zii Turkish 5L", 80000],
  ["Felin Turkish 5L", 80000],
  ["Lindo Cat Turkish 5L", 80000],
  ["K Nine Chinese 5L", 80000],
  ["Large Cage", 95000],
  ["Transport Bag Large", 65000],
  ["Transport Bag Medium", 60000],
  ["Transport Bag Small", 55000],
  ["Cat & Dog Bed", 75000],
  ["Litter Box Large", 75000],
  ["Litter Box Medium", 65000],
  ["Litter Box Small", 55000],
  ["Scoop", 50000],
  ["Silicone Hair Remover", 50000],
  ["Paper Hair Remover", 48000],
  ["Magic Wood Hair Remover", 50000],
  ["Automatic Feeder", 75000],
  ["Large Steel Bowl", 65000],
  ["Plastic Bowl 2 Eyes", 60000],
  ["Neck Collar with Bell", 50000],
  ["Walking Collar", 60000],
  ["Comb 2 Sides for Dogs", 50000],
  ["Comb T for Dogs", 50000],
  ["Comb T Double for Dogs", 50000],
  ["Deworming Pill Syringe", 50000],
  ["Surgery Neck Collar", 55000],
  ["Imported Brush", 55000],
  ["Small Iron Teeth Brush", 50000],
  ["Dog Muzzle", 75000],
  ["Dog Chew Toy", 55000],
  ["Cat Chew Toy", 55000],
  ["Leash with Harness for Small Dogs", 75000],
];

describe("Shop catalogue pricing", () => {
  const products = SHOP_CATEGORIES.flatMap<ShopProduct>((category) => category.products);

  it.each(expectedPrices)("preserves the supplied SDG price for %s", (name, price) => {
    expect(products.find((product) => product.name === name)?.price).toBe(price);
  });

  it("keeps all 47 products in the four supplied categories", () => {
    expect(SHOP_CATEGORIES.map((category) => category.products.length)).toEqual([6, 8, 5, 28]);
    expect(new Set(products.map((product) => product.name)).size).toBe(47);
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
    expect(shopOrderMessage(product, "ar")).toContain("33,000 جنيه");
  });

  it("displays comma-separated prices with the Arabic currency label", () => {
    expect(shopPrice(65000, "ar")).toBe("65,000 جنيه");
    expect(shopPrice(33000, "ar")).toBe("33,000 جنيه");
    expect(shopPrice(80000, "ar")).toBe("80,000 جنيه");
  });

  it.each([
    { lang: "ar", name: "ألفا 1 كيلو كتين", price: "80,000 جنيه" },
    { lang: "en", name: "Alpha 1kg Kitten", price: "80,000 SDG" },
  ])("uses only the selected $lang product name and currency in order messages", ({ lang, name, price }) => {
    const product = { name: "Alpha 1kg Kitten", nameAr: "ألفا 1 كيلو كتين", price: 80000 };
    expect(shopName(product, lang)).toBe(name);
    expect(shopOrderMessage(product, lang)).toContain(name);
    expect(shopOrderMessage(product, lang)).toContain(price);
  });

  it("validates WhatsApp phone numbers", () => {
    expect(isValidWhatsAppPhone("+249991518076")).toBe(true);
    expect(isValidWhatsAppPhone("0912345678")).toBe(true);
    expect(isValidWhatsAppPhone("12345")).toBe(false);
    expect(isValidWhatsAppPhone("abc123456789")).toBe(false);
    expect(isValidWhatsAppPhone("")).toBe(false);
  });

  it("builds the full WhatsApp order message with quantity, total, and customer details", () => {
    const product = { name: "Large Cage", nameAr: "قفص كبير", price: 80000 };
    const msg = shopFullOrderMessage(
      { product, qty: 2, name: "Mona Ali", phone: "+249912345678", address: "Riyadh, St 15, Bldg 4, Floor 2" },
      "ar",
    );
    expect(msg).toContain("قفص كبير");
    expect(msg).toContain("2");
    expect(msg).toContain("160,000 جنيه");
    expect(msg).toContain("Mona Ali");
    expect(msg).toContain("+249912345678");
    expect(msg).toContain("Riyadh, St 15, Bldg 4, Floor 2");
  });
});
describe("Supplies subcategories", () => {
  it("lists the four current supplies subcategories", () => {
    expect(supplySubcategories().map((category) => category.title.ar)).toEqual([
      "دراي فود",
      "الرملة",
      "أدوية وعلاجات",
      "اكسسوارات",
    ]);
  });

  it("shows only the chosen subcategory's products", () => {
    expect(shopCategoryById("accessories")?.products).toHaveLength(28);
    expect(shopCategoryById("dry-food")?.products).toHaveLength(6);
    expect(shopCategoryById("cat-litter")?.products).toHaveLength(8);
    expect(shopCategoryById("medicines")?.products).toHaveLength(5);
    expect(shopCategoryById("unknown")).toBeUndefined();
  });
});
