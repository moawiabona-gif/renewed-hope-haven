import { useMemo } from "react";
import { Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { SHOP_CATEGORIES } from "@/data/shop";
import { useI18n } from "@/i18n";
import { catalogQuery } from "@/features/store/catalog.functions";
import { activeShopProducts } from "@/features/store/catalog";
import ShopOffers from "./ShopOffers";

const SUPPLIES_TITLE = "المستلزمات";

export default function SuppliesPage({ categoryId }: { categoryId?: string }) {
  const { pick } = useI18n();
  const { data: catalog = [] } = useQuery(catalogQuery());
  const products = useMemo(() => activeShopProducts(catalog), [catalog]);
  const categories = useMemo(
    () => SHOP_CATEGORIES.map((category) => ({
      id: category.id,
      title: category.title,
      products: products.filter((product) => {
        const source = catalog.find((row) => row.id === product.id);
        return source?.category === category.id;
      }),
    })),
    [catalog, products],
  );
  const category = categories.find((entry) => entry.id === categoryId);

  return (
    <div className="px-4 md:px-8 pt-4 md:pt-7 pb-8 text-foreground">
      <div className="max-w-6xl mx-auto">
        {category ? (
          <>
            <header className="mb-5">
              <Link
                to="/supplies"
                className="inline-flex h-9 items-center rounded-lg bg-primary/10 px-3 text-[11.5px] font-extrabold text-primary hover:bg-primary/15 transition-colors"
              >
                {pick({ en: "Back to", ar: "رجوع إلى" })} {SUPPLIES_TITLE}
              </Link>
              <h1 className="mt-3 text-[22px] md:text-[28px] font-extrabold tracking-tight" dir="rtl">
                {category.title.ar}
              </h1>
            </header>
            <ShopOffers products={category.products} />
          </>
        ) : (
          <>
            <header className="mb-5">
              <h1 className="text-[22px] md:text-[28px] font-extrabold tracking-tight" dir="rtl">
                {SUPPLIES_TITLE}
              </h1>
            </header>
            <nav aria-label={SUPPLIES_TITLE} className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {categories.map((sub, i) => (
                <Link
                  key={sub.id}
                  to="/supplies"
                  search={{ cat: sub.id }}
                  dir="rtl"
                  className="rise card-soft rounded-[1.25rem] border-primary/25 p-5 flex min-w-0 flex-col gap-1.5 text-start hover:border-primary/50 hover:-translate-y-0.5 hover:shadow-category-hover transition-all"
                  style={{ animationDelay: `${80 + i * 40}ms` }}
                >
                  <span className="text-[17px] md:text-xl font-extrabold leading-tight">{sub.title.ar}</span>
                  <span className="num text-[12px] font-bold text-primary">{sub.products.length} منتج</span>
                </Link>
              ))}
            </nav>
          </>
        )}
      </div>
    </div>
  );
}
