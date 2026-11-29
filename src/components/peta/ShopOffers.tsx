import { Button } from "@/components/ui/button";
import { SHOP_CATEGORIES, shopName, shopOrderMessage, shopPrice } from "@/data/shop";
import { useI18n } from "@/i18n";
import { CLINIC_WHATSAPP } from "@/utils/booking";

export default function ShopOffers() {
  const { pick, lang } = useI18n();

  return (
    <section
      aria-labelledby="shop-offers-title"
      className="mt-7 text-foreground tracking-normal"
    >
      <header className="mb-3">
        <h2 id="shop-offers-title" className="text-[17px] md:text-xl font-extrabold leading-tight">
          {pick({ en: "Supplies", ar: "المستلزمات" })}
        </h2>
      </header>

      <div className="space-y-7">
        {SHOP_CATEGORIES.map((category) => (
          <section key={category.id} aria-labelledby={`shop-${category.id}`}>
            <h3 id={`shop-${category.id}`} className="mb-3 text-[17px] md:text-xl font-extrabold">
              {pick(category.title)}
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {category.products.map((product) => (
                <article key={product.name} className="card-soft p-4 flex min-w-0 flex-col gap-3 hover:border-primary/25 transition-colors">
                  <h4 className="min-h-10 text-[15px] font-extrabold leading-snug text-start break-words" dir="rtl">
                    {shopName(product, lang)}
                  </h4>
                  <p className="num text-[15px] font-extrabold text-primary text-start" dir="ltr">
                    {shopPrice(product.price, lang)}
                  </p>
                  <Button asChild className="mt-auto h-10 w-full rounded-xl px-4 text-[12.5px] font-extrabold hover:bg-secondary active:scale-[0.98] transition-all">
                    <a
                      href={`https://wa.me/${CLINIC_WHATSAPP}?text=${encodeURIComponent(shopOrderMessage(product, lang))}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${pick({ en: "Order on WhatsApp", ar: "طلب عبر واتساب" })} ${shopName(product, lang)}`}
                    >
                      {pick({ en: "Order on WhatsApp", ar: "طلب عبر واتساب" })}
                    </a>
                  </Button>
                </article>
              ))}
            </div>
          </section>
        ))}
      </div>
    </section>
  );
}