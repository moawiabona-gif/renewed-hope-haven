export type ShopProduct = {
  name: string;
  price: number;
  nameAr?: string;
};

export const SHOP_CATEGORIES = [
  {
    id: "dry-food",
    title: { en: "Dry Food", ar: "الدراي فود" },
    products: [
      { name: "Alpha 1kg Kitten", nameAr: "ألفا 1 كيلو كيتن", price: 65000 },
      { name: "My Dear 1.5kg", nameAr: "ماي دير 1.5 كيلو", price: 75000 },
      { name: "Friskies 300g", nameAr: "فريسكيس 300 جرام", price: 47000 },
      { name: "Kiki Regular 800g", nameAr: "كيكي عادي 800 جرام", price: 65000 },
      { name: "Vita Regular 800g", nameAr: "فيتا عادي 800 جرام", price: 65000 },
      { name: "Catnip Herb Only", nameAr: "كات نيب حشيش فقط", price: 50000 },
    ],
  },
  {
    id: "cat-litter",
    title: { en: "Cat Litter Sand", ar: "الرملة" },
    products: [
      { name: "Kiki Cat Turkish 5L", nameAr: "كيكي كات تركي 5 لتر", price: 65000 },
      { name: "Cats Club Turkish 5L", nameAr: "كاتس كلوب تركي 5 لتر", price: 65000 },
      { name: "Cat Moon Turkish 5L", nameAr: "كات مون تركي 5 لتر", price: 65000 },
      { name: "Fresh Turkish 5L", nameAr: "فريش تركي 5 لتر", price: 65000 },
      { name: "Zii Turkish 5L", nameAr: "زيي تركي 5 لتر", price: 65000 },
      { name: "Feline Turkish 5L", nameAr: "فيلين تركي 5 لتر", price: 65000 },
      { name: "Lindo Cat Turkish 5L", nameAr: "ليندو كات تركي 5 لتر", price: 65000 },
      { name: "K9 Chinese 5L", nameAr: "كي ناين صيني 5 لتر", price: 65000 },
    ],
  },
  {
    id: "accessories",
    title: { en: "Accessories", ar: "الاكسسوارات" },
    products: [
      { name: "Large Cage", nameAr: "قفص كبير", price: 80000 },
      { name: "Large Transport Bag", nameAr: "شنطة نقل حجم كبير", price: 50000 },
      { name: "Medium Transport Bag", nameAr: "شنطة نقل حجم وسط", price: 45000 },
      { name: "Small Transport Bag", nameAr: "شنطة نقل حجم صغير", price: 40000 },
      { name: "Cat and Dog Bed", nameAr: "سرير قطط وكلاب", price: 60000 },
      { name: "Large Litter Box", nameAr: "لتر بوكس حجم كبير", price: 60000 },
      { name: "Medium Litter Box", nameAr: "لتر بوكس حجم وسط", price: 50000 },
      { name: "Small Litter Box", nameAr: "لتر بوكس حجم صغير", price: 40000 },
      { name: "Scoop", nameAr: "جاروف", price: 35000 },
      { name: "Silicone Hair Remover", nameAr: "لمامة شعر سيليكون", price: 35000 },
      { name: "Paper Hair Remover", nameAr: "لمامة شعر ورق", price: 33000 },
      { name: "Wooden Magic Hair Remover", nameAr: "لمامة شعر سحرية خشب", price: 35000 },
      { name: "Automatic Feeder", nameAr: "أكالة أوتوماتيك", price: 60000 },
      { name: "Large Steel Bowl", nameAr: "طبق استيل كبير", price: 50000 },
      { name: "Plastic Double Bowl", nameAr: "طبق بلاستيك 2 عين", price: 45000 },
      { name: "Neck Collar with Bell", nameAr: "طوق رقبة بجرس", price: 35000 },
      { name: "Walking Collar", nameAr: "طوق تمشية", price: 45000 },
      { name: "Double Sided Dog Comb", nameAr: "مشط 2 جمبه كلاب", price: 35000 },
      { name: "T Dog Comb", nameAr: "مشط T كلاب", price: 35000 },
      { name: "Double T Dog Comb", nameAr: "مشط T مجوز كلاب", price: 35000 },
      { name: "Deworming Pill Syringe", nameAr: "محقن حبوب ديدان", price: 35000 },
      { name: "Surgical Neck Collar E-Collar", nameAr: "طوق رقبة عمليات كولا", price: 40000 },
      { name: "Imported Brush", nameAr: "فرشة مستوردة", price: 40000 },
      { name: "Small Steel Teeth Brush", nameAr: "فرشة صغيرة أسنان حديد", price: 35000 },
      { name: "Dog Muzzle", nameAr: "كمامة كلاب", price: 60000 },
      { name: "Dog Chew Toy", nameAr: "عضاضة كلاب", price: 40000 },
      { name: "Cat Chew Toy", nameAr: "عضاضة قطط", price: 40000 },
      { name: "Leash with Harness for Small Dogs", nameAr: "ليش بصديرية للكلاب الصغيرة", price: 60000 },
    ],
  },
];

// Order in which the Supplies page lists its subcategory boxes.
export const SUPPLY_SUBCATEGORY_IDS = ["accessories", "dry-food", "cat-litter"];

export function supplySubcategories() {
  return SUPPLY_SUBCATEGORY_IDS.flatMap((id) => SHOP_CATEGORIES.filter((category) => category.id === id));
}

export function shopCategoryById(id: string | undefined) {
  return SHOP_CATEGORIES.find((category) => category.id === id);
}

export function shopName(product: ShopProduct, _lang: string) {
  return product.nameAr ?? product.name;
}

export function shopPrice(price: number, _lang = "en") {
  return `${price.toLocaleString("en-US")} SDG`;
}

export function shopOrderMessage(product: ShopProduct, lang: string) {
  return lang === "ar"
    ? `مرحباً بيتا بيتس، أود طلب ${shopName(product, lang)}\nالسعر: ${shopPrice(product.price, lang)}`
    : `Hello Peta Pets, I would like to order ${shopName(product, lang)}\nPrice: ${shopPrice(product.price)}`;
}

export function isValidWhatsAppPhone(phone: string) {
  const trimmed = phone.trim();
  if (!trimmed || /[^\d+\s()-]/.test(trimmed)) return false;
  const digits = trimmed.replace(/\D/g, "");
  return digits.length >= 9 && digits.length <= 15;
}

export type SupplyOrderDetails = {
  product: ShopProduct;
  qty: number;
  name: string;
  phone: string;
  address: string;
};

export function shopFullOrderMessage({ product, qty, name, phone, address }: SupplyOrderDetails, lang: string) {
  const itemName = shopName(product, lang);
  const total = shopPrice(product.price * qty, lang);
  return lang === "ar"
    ? [
        "مرحباً بيتا بيتس، أود تأكيد طلب مستلزمات:",
        `المنتج: ${itemName}`,
        `الكمية: ${qty}`,
        `الإجمالي: ${total}`,
        `الاسم: ${name.trim()}`,
        `رقم الواتساب: ${phone.trim()}`,
        `العنوان: ${address.trim()}`,
      ].join("\n")
    : [
        "Hello Peta Pets, I would like to confirm a supplies order:",
        `Product: ${itemName}`,
        `Quantity: ${qty}`,
        `Total: ${total}`,
        `Full Name: ${name.trim()}`,
        `WhatsApp Number: ${phone.trim()}`,
        `Detailed Address: ${address.trim()}`,
      ].join("\n");
}
