import { Button } from "@/components/ui/button";
import { SHOP_CATEGORIES, shopName, shopOrderMessage, shopPrice } from "@/data/shop";
import { useI18n } from "@/i18n";
import { CLINIC_WHATSAPP } from "@/utils/booking";

export default function ShopOffers() {
  const { pick, lang } = useI18n();

  return (
    <section
      aria-labelledby="shop-offers-title"
      className="mt-8 -mx-4 md:-mx-8 bg-shop-background px-4 py-8 md:px-8 md:py-12 text-shop-foreground tracking-normal"
    >
      <header className="mb-8 md:mb-10">
        <p className="mb-2 text-xs font-semibold text-shop-muted" dir="ltr">Peta Pets Clinic</p>
        <h2 id="shop-offers-title" className="text-3xl md:text-4xl font-semibold leading-tight">
          {pick({ en: "Supplies", ar: "المستلزمات" })}
        </h2>
      </header>

      <div className="space-y-10 md:space-y-12">
        {SHOP_CATEGORIES.map((category) => (
          <section key={category.id} aria-labelledby={`shop-${category.id}`}>
            <h3 id={`shop-${category.id}`} className="mb-5 border-b border-shop-border pb-4 text-xl md:text-2xl font-semibold">
              {pick(category.title)}
            </h3>
            <div className="grid grid-cols-1 min-[380px]:grid-cols-2 lg:grid-cols-3 gap-3 md:gap-4">
              {category.products.map((product) => (
                <article key={product.name} className="flex min-w-0 flex-col rounded-md border border-shop-border bg-shop-card p-4 md:p-5">
                  <h4 className="min-h-12 text-base font-semibold leading-6 text-start break-words" dir={lang === "ar" ? "rtl" : "ltr"}>
                    {shopName(product, lang)}
                  </h4>
                  <p className="mt-4 mb-5 text-xl font-semibold tabular-nums text-start" dir={lang === "ar" ? "rtl" : "ltr"}>
                    {shopPrice(product.price, lang)}
                  </p>
                  <Button asChild variant="shop" className="mt-auto h-auto min-h-11 w-full whitespace-normal px-2 py-2 text-xs md:text-sm leading-5">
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