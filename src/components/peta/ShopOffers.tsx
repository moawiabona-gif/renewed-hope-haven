import { useState } from "react";
import { Button } from "@/components/ui/button";
import { shopName, shopPrice, type ShopProduct } from "@/data/shop";
import { useI18n } from "@/i18n";
import SupplyOrderSheet from "./SupplyOrderSheet";

export default function ShopOffers({ products }: { products: readonly ShopProduct[] }) {
  const { pick, lang } = useI18n();
  const [selectedProduct, setSelectedProduct] = useState<ShopProduct | null>(null);

  return (
    <>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
        {products.map((product) => (
          <article key={product.name} className="card-soft p-4 flex min-w-0 flex-col gap-3 hover:border-primary/25 transition-colors">
            <h2 className="min-h-10 text-[15px] font-extrabold leading-snug text-start break-words" dir="rtl">
              {shopName(product, lang)}
            </h2>
            <p className="num text-[15px] font-extrabold text-primary text-start" dir="ltr">
              {shopPrice(product.price, lang)}
            </p>
            <Button
              type="button"
              onClick={() => setSelectedProduct(product)}
              aria-label={`${pick({ en: "Order", ar: "طلب" })} ${shopName(product, lang)}`}
              className="mt-auto h-10 w-full rounded-xl px-4 text-[12.5px] font-extrabold hover:bg-secondary active:scale-[0.98] transition-all"
            >
              {pick({ en: "Order", ar: "طلب المنتج" })}
            </Button>
          </article>
        ))}
      </div>

      <SupplyOrderSheet
        key={selectedProduct?.name ?? "closed"}
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
      />
    </>
  );
}
