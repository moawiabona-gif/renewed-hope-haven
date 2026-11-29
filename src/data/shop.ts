export type ShopProduct = {
  name: string;
  price: number;
};

export const SHOP_CATEGORIES = [
  {
    id: "dry-food",
    title: { en: "Dry Food", ar: "الطعام الجاف" },
    products: [
      { name: "Alpha 1kg Kitten", price: 65000 },
      { name: "My Dear 1.5kg", price: 75000 },
      { name: "Friskies 300g", price: 47000 },
      { name: "Kiki Regular 800g", price: 65000 },
      { name: "Vita Regular 800g", price: 65000 },
      { name: "Catnip Herb Only", price: 50000 },
    ],
  },
  {
    id: "cat-litter",
    title: { en: "Cat Litter Sand", ar: "رمل القطط" },
    products: [
      { name: "Kiki Cat Turkish 5L", price: 65000 },
      { name: "Cats Club Turkish 5L", price: 65000 },
      { name: "Cat Moon Turkish 5L", price: 65000 },
      { name: "Fresh Turkish 5L", price: 65000 },
      { name: "Zii Turkish 5L", price: 65000 },
      { name: "Feline Turkish 5L", price: 65000 },
      { name: "Lindo Cat Turkish 5L", price: 65000 },
      { name: "K9 Chinese 5L", price: 65000 },
    ],
  },
  {
    id: "accessories",
    title: { en: "Accessories", ar: "المستلزمات" },
    products: [
      { name: "Large Cage", price: 80000 },
      { name: "Large Transport Bag", price: 50000 },
      { name: "Medium Transport Bag", price: 45000 },
      { name: "Small Transport Bag", price: 40000 },
      { name: "Cat and Dog Bed", price: 60000 },
      { name: "Large Litter Box", price: 60000 },
      { name: "Medium Litter Box", price: 50000 },
      { name: "Small Litter Box", price: 40000 },
      { name: "Scoop", price: 35000 },
      { name: "Silicone Hair Remover", price: 35000 },
      { name: "Paper Hair Remover", price: 33000 },
      { name: "Wooden Magic Hair Remover", price: 35000 },
      { name: "Automatic Feeder", price: 60000 },
      { name: "Large Steel Bowl", price: 50000 },
      { name: "Plastic Double Bowl", price: 45000 },
      { name: "Neck Collar with Bell", price: 35000 },
      { name: "Walking Collar", price: 45000 },
      { name: "Double Sided Dog Comb", price: 35000 },
      { name: "T Dog Comb", price: 35000 },
      { name: "Double T Dog Comb", price: 35000 },
      { name: "Deworming Pill Syringe", price: 35000 },
      { name: "Surgical Neck Collar E-Collar", price: 40000 },
      { name: "Imported Brush", price: 40000 },
      { name: "Small Steel Teeth Brush", price: 35000 },
      { name: "Dog Muzzle", price: 60000 },
      { name: "Dog Chew Toy", price: 40000 },
      { name: "Cat Chew Toy", price: 40000 },
      { name: "Leash with Harness for Small Dogs", price: 60000 },
    ],
  },
];

export function shopPrice(price: number) {
  return `${price.toLocaleString("en-US")} SDG`;
}

export function shopOrderMessage(product: ShopProduct, lang: string) {
  return lang === "ar"
    ? `مرحباً بيتا بيتس، أود طلب ${product.name}\nالسعر: ${shopPrice(product.price)}`
    : `Hello Peta Pets, I would like to order ${product.name}\nPrice: ${shopPrice(product.price)}`;
}