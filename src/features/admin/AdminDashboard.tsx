import { useState } from "react";
import {
  CalendarCheck,
  ClipboardList,
  Loader2,
  LogOut,
  Package,
  Pencil,
  Plus,
  ShoppingBag,
  Stethoscope,
  Trash2,
} from "lucide-react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useNavigate } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { Button } from "@/components/ui/button";
import { EmptyState, StatusPill } from "@/components/peta/ui";
import { useI18n } from "@/i18n";
import { SERVICES } from "@/data/clinic";
import { shopPrice } from "@/data/shop";
import { logoutAdmin, readAdminDashboard, deleteProduct } from "./admin.functions";
import { setAdminSession } from "./session";
import type { Product } from "@/features/store/catalog.functions";
import ProductForm from "./ProductForm";
import ServicePriceRow from "./ServicePriceRow";

type Tab = "products" | "prices" | "bookings" | "orders" | "medicineOrders";

const categoryLabels: Record<string, { ar: string; en: string }> = {
  "dry-food": { ar: "دراي فود", en: "Dry Food" },
  "cat-litter": { ar: "الرملة", en: "Cat Litter" },
  medicines: { ar: "أدوية وعلاجات", en: "Medicines & Treatments" },
  accessories: { ar: "اكسسوارات", en: "Accessories" },
};

function localized(value: unknown, lang: string) {
  if (typeof value === "string") return value;
  if (value && typeof value === "object") {
    const record = value as Record<string, unknown>;
    const selected = record[lang] ?? record["ar"] ?? record["en"];
    return typeof selected === "string" ? selected : "";
  }
  return "";
}

export default function AdminDashboard() {
  const { pick, lang, fmtDate, t } = useI18n();
  const queryClient = useQueryClient();
  const navigate = useNavigate();
  const logout = useServerFn(logoutAdmin);
  const remove = useServerFn(deleteProduct);
  const [tab, setTab] = useState<Tab>("products");
  const [formProduct, setFormProduct] = useState<Product | null | undefined>(undefined);

  const dashboard = useQuery({
    queryKey: ["admin-dashboard"],
    queryFn: () => readAdminDashboard(),
    staleTime: 0,
  });

  const deleteMutation = useMutation({
    mutationFn: (id: string) => remove({ data: { id } }),
    onSuccess: async () => {
      await Promise.all([
        queryClient.invalidateQueries({ queryKey: ["admin-dashboard"] }),
        queryClient.invalidateQueries({ queryKey: ["store-products"] }),
        queryClient.invalidateQueries({ queryKey: ["clinic-public"] }),
      ]);
    },
  });

  const signOut = async () => {
    await logout();
    setAdminSession(undefined);
    queryClient.removeQueries({ queryKey: ["admin-dashboard"] });
    queryClient.setQueryData(["admin-session"], { unlocked: false });
    await navigate({ to: "/" });
  };

  if (dashboard.isPending) {
    return <div className="grid min-h-[50vh] place-items-center text-primary"><Loader2 className="h-8 w-8 animate-spin" /></div>;
  }
  if (dashboard.error || !dashboard.data) {
    return (
      <EmptyState
        title={pick({ en: "Dashboard could not load", ar: "تعذر تحميل لوحة التحكم" })}
        text={pick({ en: "Your admin session may have expired. Open it again from the logo.", ar: "ربما انتهت جلسة المشرف. افتحها مرة أخرى من الشعار." })}
      />
    );
  }

  const data = dashboard.data;
  const tabs: { id: Tab; label: string; icon: typeof Package; count?: number }[] = [
    { id: "products", label: pick({ en: "Products", ar: "المنتجات" }), icon: Package, count: data.products.length },
    { id: "prices", label: pick({ en: "Service prices", ar: "أسعار الخدمات" }), icon: Stethoscope },
    { id: "bookings", label: pick({ en: "Bookings", ar: "الحجوزات" }), icon: CalendarCheck, count: data.bookings.length },
    { id: "orders", label: pick({ en: "Store orders", ar: "طلبات المتجر" }), icon: ShoppingBag, count: data.orders.length },
    { id: "medicineOrders", label: pick({ en: "Medicine orders", ar: "طلبات الأدوية" }), icon: ClipboardList, count: data.medicineOrders.length },
  ];

  return (
    <div className="mx-auto max-w-6xl px-4 pb-10 pt-5 md:px-8 md:pt-7">
      <header className="mb-5 flex items-start justify-between gap-3">
        <div>
          <p className="text-[10.5px] font-extrabold uppercase tracking-[0.18em] text-primary">Peta Pets</p>
          <h1 className="mt-1 text-[24px] font-extrabold tracking-tight text-foreground md:text-[30px]">
            {pick({ en: "Admin Dashboard", ar: "لوحة تحكم المشرف" })}
          </h1>
          <p className="mt-1 text-[12.5px] text-muted-foreground">
            {pick({ en: "Changes save directly to the live clinic catalogue.", ar: "تُحفظ التغييرات مباشرة في كتالوج العيادة الظاهر للعملاء." })}
          </p>
        </div>
        <Button type="button" variant="outline" onClick={() => void signOut()} className="h-10 shrink-0 rounded-xl px-3 text-[12px] font-bold">
          <LogOut />
          <span className="hidden sm:inline">{pick({ en: "Lock", ar: "قفل" })}</span>
        </Button>
      </header>

      <div className="mb-5 flex gap-2 overflow-x-auto pb-2">
        {tabs.map(({ id, label, icon: IconComponent, count }) => (
          <button
            key={id}
            type="button"
            onClick={() => setTab(id)}
            className={`flex h-10 shrink-0 items-center gap-2 rounded-xl border px-3.5 text-[12px] font-extrabold transition-colors ${tab === id ? "border-primary bg-primary text-primary-foreground" : "border-border bg-card text-muted-foreground hover:border-primary/40 hover:text-foreground"}`}
          >
            <IconComponent className="h-4 w-4" />
            {label}
            {count !== undefined && <span className="num rounded-full bg-background/20 px-1.5 py-0.5 text-[10px]">{count}</span>}
          </button>
        ))}
      </div>

      {tab === "products" && (
        <section>
          <div className="mb-3 flex items-center justify-between gap-3">
            <h2 className="text-[16px] font-extrabold">{pick({ en: "Store catalogue", ar: "كتالوج المتجر" })}</h2>
            <Button type="button" onClick={() => setFormProduct(null)} className="h-10 rounded-xl text-[12px] font-extrabold">
              <Plus /> {pick({ en: "Add product", ar: "إضافة منتج" })}
            </Button>
          </div>
          <div className="space-y-2.5">
            {data.products.map((product) => (
              <article key={product.id} className="card-soft flex flex-col gap-3 p-4 sm:flex-row sm:items-center">
                <div className="min-w-0 flex-1">
                  <h3 className="break-words text-[14px] font-extrabold text-foreground">{lang === "ar" ? product.name_ar : product.name_en}</h3>
                  <p className="mt-1 text-[11.5px] text-muted-foreground">{pick(categoryLabels[product.category] ?? { ar: product.category, en: product.category })}</p>
                </div>
                <p className="num shrink-0 text-[14px] font-extrabold text-primary" dir="ltr">{shopPrice(Number(product.price), lang)}</p>
                <div className="flex gap-2">
                  <Button type="button" variant="outline" onClick={() => setFormProduct(product)} className="h-9 rounded-xl px-3 text-[11.5px] font-bold">
                    <Pencil /> {pick({ en: "Edit", ar: "تعديل" })}
                  </Button>
                  <Button
                    type="button"
                    variant="outline"
                    disabled={deleteMutation.isPending}
                    onClick={() => {
                      if (window.confirm(pick({ en: `Delete ${product.name_en}?`, ar: `حذف ${product.name_ar}؟` }))) deleteMutation.mutate(product.id);
                    }}
                    className="h-9 rounded-xl px-3 text-[11.5px] font-bold text-destructive"
                  >
                    <Trash2 /> {pick({ en: "Delete", ar: "حذف" })}
                  </Button>
                </div>
              </article>
            ))}
          </div>
        </section>
      )}

      {tab === "prices" && (
        <section className="space-y-2.5">
          <h2 className="mb-3 text-[16px] font-extrabold">{pick({ en: "Edit service prices", ar: "تعديل أسعار الخدمات" })}</h2>
          {SERVICES.map((service) => {
            const saved = data.servicePrices.find((row) => row.service_id === service.id);
            return (
              <ServicePriceRow
                key={`${service.id}-${saved?.price ?? "base"}`}
                service={service}
                {...(saved ? { saved } : {})}
              />
            );
          })}
        </section>
      )}

      {tab === "bookings" && (
        <section className="space-y-2.5">
          {data.bookings.length === 0 && <EmptyState title={t("admin.empty")} />}
          {data.bookings.map((booking) => (
            <article key={booking.id} className="card-soft p-4">
              <div className="flex flex-wrap items-start justify-between gap-2">
                <div>
                  <h3 className="text-[14px] font-extrabold">{localized(booking.service_name, lang)}</h3>
                  <p className="num mt-1 text-[11px] font-bold text-primary" dir="ltr">{booking.ref}</p>
                </div>
                <StatusPill status={booking.status} label={t(`status.${booking.status}`)} />
              </div>
              <dl className="mt-3 grid gap-2 text-[12px] sm:grid-cols-2">
                <div><dt className="text-muted-foreground">{t("admin.customer")}</dt><dd className="mt-0.5 font-bold">{booking.customer_name} · <span className="num" dir="ltr">{booking.phone}</span></dd></div>
                <div><dt className="text-muted-foreground">{t("admin.pet")}</dt><dd className="mt-0.5 font-bold">{booking.pet_name} · {booking.pet_type}</dd></div>
                <div><dt className="text-muted-foreground">{t("admin.when")}</dt><dd className="mt-0.5 font-bold">{fmtDate(booking.date)} · {booking.time}</dd></div>
                <div><dt className="text-muted-foreground">{t("common.doctor")}</dt><dd className="mt-0.5 font-bold">{localized(booking.doctor_name, lang)}</dd></div>
              </dl>
            </article>
          ))}
        </section>
      )}

      {tab === "orders" && (
        <section className="space-y-2.5">
          {data.orders.length === 0 && <EmptyState title={pick({ en: "No store orders yet.", ar: "لا توجد طلبات متجر بعد." })} />}
          {data.orders.map((order) => (
            <article key={order.id} className="card-soft p-4">
              <div className="flex flex-wrap items-start justify-between gap-2">
                <div><h3 className="text-[14px] font-extrabold">{order.full_name}</h3><a href={`tel:${order.whatsapp_number}`} className="num mt-1 block text-[12px] font-bold text-primary" dir="ltr">{order.whatsapp_number}</a></div>
                <StatusPill status={order.status} label={t(`status.${order.status}`)} />
              </div>
              <div className="mt-3 flex flex-wrap justify-between gap-2 text-[12px]"><span className="text-muted-foreground">{fmtDate(order.created_at)}</span><strong className="num text-primary" dir="ltr">{shopPrice(Number(order.total), lang)}</strong></div>
              <p className="mt-2 text-[12px] leading-relaxed text-muted-foreground">{order.address}</p>
              <pre className="mt-2 max-h-28 overflow-auto whitespace-pre-wrap break-words rounded-xl bg-muted/60 p-3 font-sans text-[11px] text-muted-foreground">{JSON.stringify(order.items, null, 2)}</pre>
            </article>
          ))}
        </section>
      )}

      {tab === "medicineOrders" && (
        <section className="space-y-2.5">
          {data.medicineOrders.length === 0 && <EmptyState title={t("admin.ordersEmpty")} />}
          {data.medicineOrders.map((order) => (
            <article key={order.id} className="card-soft flex flex-col gap-3 p-4 sm:flex-row sm:items-center">
              <div className="min-w-0 flex-1"><h3 className="text-[14px] font-extrabold">{localized(order.medicine_name, lang)}</h3><p className="mt-1 text-[12px] text-muted-foreground">{order.customer_name} · <span className="num" dir="ltr">{order.phone}</span></p></div>
              <div className="text-[12px] font-bold"><span>{t("common.quantity")}: <span className="num">{order.qty}</span></span><p className="mt-1 text-muted-foreground">{fmtDate(order.created_at)}</p></div>
            </article>
          ))}
        </section>
      )}

      {formProduct !== undefined && <ProductForm {...(formProduct ? { product: formProduct } : {})} onClose={() => setFormProduct(undefined)} />}
    </div>
  );
}
