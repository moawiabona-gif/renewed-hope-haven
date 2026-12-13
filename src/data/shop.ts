export type ShopProduct = { id?: string; name: string; nameAr?: string; price: number; consultationOnly?: boolean; photoUrl?: string | null; publishedAt?: string };
export const SHOP_CATEGORIES = [
  {
    "id": "dry-food",
    "title": {
      "en": "Dry Food",
      "ar": "دراي فود"
    },
    "products": [
      {
        "id": "dry-food-0",
        "name": "Alpha 1kg Kitten",
        "nameAr": "ألفا 1 كيلو كتين",
        "price": 80000
      },
      {
        "id": "dry-food-1",
        "name": "My Dear 1.5kg",
        "nameAr": "ماي دير 1.5 كيلو",
        "price": 90000
      },
      {
        "id": "dry-food-2",
        "name": "Friskies 300g",
        "nameAr": "فريسكيس 300 جرام",
        "price": 62000
      },
      {
        "id": "dry-food-3",
        "name": "Kiki Normal 800g",
        "nameAr": "كيكي عادي 800 جرام",
        "price": 80000
      },
      {
        "id": "dry-food-4",
        "name": "Vita Normal 800g",
        "nameAr": "فيتا عادي 800 جرام",
        "price": 80000
      },
      {
        "id": "dry-food-5",
        "name": "Cat Nip",
        "nameAr": "كات نيب حشيش فقط",
        "price": 65000
      }
    ]
  },
  {
    "id": "cat-litter",
    "title": {
      "en": "Cat Litter",
      "ar": "الرملة"
    },
    "products": [
      {
        "id": "cat-litter-0",
        "name": "Kiki Cat Turkish 5L",
        "nameAr": "كيكي كات تركي 5 لتر",
        "price": 80000
      },
      {
        "id": "cat-litter-1",
        "name": "Cats Club Turkish 5L",
        "nameAr": "كاتس كلوب تركي 5 لتر",
        "price": 80000
      },
      {
        "id": "cat-litter-2",
        "name": "Cat Moon Turkish 5L",
        "nameAr": "كات مون تركي 5 لتر",
        "price": 80000
      },
      {
        "id": "cat-litter-3",
        "name": "Fresh Turkish 5L",
        "nameAr": "فريش تركي 5 لتر",
        "price": 80000
      },
      {
        "id": "cat-litter-4",
        "name": "Zii Turkish 5L",
        "nameAr": "زيي تركي 5 لتر",
        "price": 80000
      },
      {
        "id": "cat-litter-5",
        "name": "Felin Turkish 5L",
        "nameAr": "فيلين تركي 5 لتر",
        "price": 80000
      },
      {
        "id": "cat-litter-6",
        "name": "Lindo Cat Turkish 5L",
        "nameAr": "ليندو كات تركي 5 لتر",
        "price": 80000
      },
      {
        "id": "cat-litter-7",
        "name": "K Nine Chinese 5L",
        "nameAr": "كي ناين صيني 5 لتر",
        "price": 80000
      }
    ]
  },
  {
    "id": "medicines",
    "title": {
      "en": "Medicines & Treatments",
      "ar": "أدوية وعلاجات"
    },
    "products": [
      {
        "id": "medicines-0",
        "name": "Ear Drops for Mites",
        "nameAr": "قطرة أذن للعث",
        "price": 0,
        "consultationOnly": true
      },
      {
        "id": "medicines-1",
        "name": "Omni Guard Therapeutic Shampoo 250ml",
        "nameAr": "شامبو أوميني قارد علاجي 250 ملي",
        "price": 0,
        "consultationOnly": true
      },
      {
        "id": "medicines-2",
        "name": "Anti-Fungal Shampoo",
        "nameAr": "شامبو لعلاج الفطريات",
        "price": 0,
        "consultationOnly": true
      },
      {
        "id": "medicines-3",
        "name": "Omni Guard Powder 150g for Insects",
        "nameAr": "بودرة أوميني قارد 150 جرام للحشرات",
        "price": 0,
        "consultationOnly": true
      },
      {
        "id": "medicines-4",
        "name": "Ampoule for Insects and Ticks",
        "nameAr": "أنبولة للحشرات والقراد",
        "price": 0,
        "consultationOnly": true
      }
    ]
  },
  {
    "id": "accessories",
    "title": {
      "en": "Accessories",
      "ar": "اكسسوارات"
    },
    "products": [
      {
        "id": "accessories-0",
        "name": "Large Cage",
        "nameAr": "قفص كبير",
        "price": 95000
      },
      {
        "id": "accessories-1",
        "name": "Transport Bag Large",
        "nameAr": "شنطة نقل حجم كبير",
        "price": 65000
      },
      {
        "id": "accessories-2",
        "name": "Transport Bag Medium",
        "nameAr": "شنطة نقل حجم وسط",
        "price": 60000
      },
      {
        "id": "accessories-3",
        "name": "Transport Bag Small",
        "nameAr": "شنطة نقل حجم صغير",
        "price": 55000
      },
      {
        "id": "accessories-4",
        "name": "Cat & Dog Bed",
        "nameAr": "سرير قطط وكلاب",
        "price": 75000
      },
      {
        "id": "accessories-5",
        "name": "Litter Box Large",
        "nameAr": "لتر بوكس حجم كبير",
        "price": 75000
      },
      {
        "id": "accessories-6",
        "name": "Litter Box Medium",
        "nameAr": "لتر بوكس حجم وسط",
        "price": 65000
      },
      {
        "id": "accessories-7",
        "name": "Litter Box Small",
        "nameAr": "لتر بوكس حجم صغير",
        "price": 55000
      },
      {
        "id": "accessories-8",
        "name": "Scoop",
        "nameAr": "جاروف",
        "price": 50000
      },
      {
        "id": "accessories-9",
        "name": "Silicone Hair Remover",
        "nameAr": "لمامة شعر سيليكون",
        "price": 50000
      },
      {
        "id": "accessories-10",
        "name": "Paper Hair Remover",
        "nameAr": "لمامة شعر ورق",
        "price": 48000
      },
      {
        "id": "accessories-11",
        "name": "Magic Wood Hair Remover",
        "nameAr": "لمامة شعر سحرية خشب",
        "price": 50000
      },
      {
        "id": "accessories-12",
        "name": "Automatic Feeder",
        "nameAr": "أكالة أوتوماتيك",
        "price": 75000
      },
      {
        "id": "accessories-13",
        "name": "Large Steel Bowl",
        "nameAr": "طبق استيل كبير",
        "price": 65000
      },
      {
        "id": "accessories-14",
        "name": "Plastic Bowl 2 Eyes",
        "nameAr": "طبق بلاستيك 2 عين",
        "price": 60000
      },
      {
        "id": "accessories-15",
        "name": "Neck Collar with Bell",
        "nameAr": "طوق رقبة بجرس",
        "price": 50000
      },
      {
        "id": "accessories-16",
        "name": "Walking Collar",
        "nameAr": "طوق تمشية",
        "price": 60000
      },
      {
        "id": "accessories-17",
        "name": "Comb 2 Sides for Dogs",
        "nameAr": "مشط 2 جمبه كلاب",
        "price": 50000
      },
      {
        "id": "accessories-18",
        "name": "Comb T for Dogs",
        "nameAr": "مشط T كلاب",
        "price": 50000
      },
      {
        "id": "accessories-19",
        "name": "Comb T Double for Dogs",
        "nameAr": "مشط T مجوز كلاب",
        "price": 50000
      },
      {
        "id": "accessories-20",
        "name": "Deworming Pill Syringe",
        "nameAr": "محقن حبوب ديدان",
        "price": 50000
      },
      {
        "id": "accessories-21",
        "name": "Surgery Neck Collar",
        "nameAr": "طوق رقبة عمليات كولا",
        "price": 55000
      },
      {
        "id": "accessories-22",
        "name": "Imported Brush",
        "nameAr": "فرشة مستوردة",
        "price": 55000
      },
      {
        "id": "accessories-23",
        "name": "Small Iron Teeth Brush",
        "nameAr": "فرشة صغيرة أسنان حديد",
        "price": 50000
      },
      {
        "id": "accessories-24",
        "name": "Dog Muzzle",
        "nameAr": "كمامة كلاب",
        "price": 75000
      },
      {
        "id": "accessories-25",
        "name": "Dog Chew Toy",
        "nameAr": "عضاضة كلاب",
        "price": 55000
      },
      {
        "id": "accessories-26",
        "name": "Cat Chew Toy",
        "nameAr": "عضاضة قطط",
        "price": 55000
      },
      {
        "id": "accessories-27",
        "name": "Leash with Harness for Small Dogs",
        "nameAr": "ليش بصديرية للكلاب الصغيرة",
        "price": 75000
      }
    ]
  }
] as const;
export const SUPPLY_SUBCATEGORY_IDS = ["dry-food", "cat-litter", "medicines", "accessories"];
export function supplySubcategories() { return [...SHOP_CATEGORIES]; }
export function shopCategoryById(id: string | undefined) { return SHOP_CATEGORIES.find(c => c.id === id); }
export function shopName(product: ShopProduct, lang: string) { return lang === "en" ? product.name : product.nameAr ?? product.name; }
export function shopPrice(price: number, lang = "en") { return `${price.toLocaleString("en-US")} ${lang === "ar" ? "جنيه" : "SDG"}`; }
export function shopOrderMessage(product: ShopProduct, lang: string) { return lang === "ar" ? `مرحباً بيتا بيتس، أود طلب ${shopName(product, lang)}\nالسعر: ${shopPrice(product.price, lang)}` : `Hello Peta Pets, I would like to order ${shopName(product, lang)}\nPrice: ${shopPrice(product.price)}`; }
export const DELIVERY_FEES = { pickup: 0, bahri: 20000, omdurman: 40000, khartoum: 40000 } as const;
export type DeliveryRegion = keyof typeof DELIVERY_FEES;
export function isNewItem(published: string, now = Date.now()) { const age = now - Date.parse(published); return age >= 0 && age < 86400000; }
export function isOfferActive(expiry: string, now = Date.now()) { return Date.parse(expiry) > now; }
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
