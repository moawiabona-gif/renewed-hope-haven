import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { attachAdminSession } from "./session.middleware";
import {
  closeAdminSession,
  hasAdminSession,
  requireAdmin,
  unlockAdmin,
} from "./admin.server";
import {
  productFieldsSchema,
  productUpdateSchema,
  servicePriceSchema,
} from "./rules";

export const readAdminSession = createServerFn({ method: "GET" }).middleware([attachAdminSession]).handler(async () => ({
  unlocked: await hasAdminSession(),
}));

export const loginAdmin = createServerFn({ method: "POST" })
  .middleware([attachAdminSession])
  .inputValidator((input) => z.object({ pin: z.string().regex(/^\d{4}$/) }).parse(input))
  .handler(async ({ data }) => unlockAdmin(data.pin));

export const logoutAdmin = createServerFn({ method: "POST" }).middleware([attachAdminSession]).handler(async () => {
  await closeAdminSession();
  return { ok: true };
});

async function readEveryRow<T>(
  readPage: (from: number, to: number) => PromiseLike<{ data: T[] | null; error: { message: string } | null }>,
) {
  const rows: T[] = [];
  const pageSize = 500;
  for (let from = 0; ; from += pageSize) {
    const result = await readPage(from, from + pageSize - 1);
    if (result.error) throw new Error(result.error.message);
    const page = result.data ?? [];
    rows.push(...page);
    if (page.length < pageSize) return rows;
  }
}

export const readAdminDashboard = createServerFn({ method: "GET" }).middleware([attachAdminSession]).handler(async () => {
  const supabase = await requireAdmin();
  const [products, servicePrices, bookings, orders, medicineOrders] = await Promise.all([
    readEveryRow((from, to) => supabase.from("products").select("*").order("category").order("id").range(from, to)),
    readEveryRow((from, to) => supabase.from("service_prices").select("*").order("service_id").range(from, to)),
    readEveryRow((from, to) => supabase.from("bookings").select("*").order("created_at", { ascending: false }).order("id").range(from, to)),
    readEveryRow((from, to) => supabase.from("orders").select("*").order("created_at", { ascending: false }).order("id").range(from, to)),
    readEveryRow((from, to) => supabase.from("med_orders").select("*").order("created_at", { ascending: false }).order("id").range(from, to)),
  ]);
  return { products, servicePrices, bookings, orders, medicineOrders };
});

export const createProduct = createServerFn({ method: "POST" })
  .middleware([attachAdminSession])
  .inputValidator((input) => productFieldsSchema.parse(input))
  .handler(async ({ data }) => {
    const supabase = await requireAdmin();
    const { error } = await supabase.from("products").insert({
      id: crypto.randomUUID(),
      name_ar: data.nameAr,
      name_en: data.nameEn,
      category: data.category,
      price: data.price,
      consultation_only: data.category === "medicines" || data.category === "treatments",
      is_active: true,
      published_at: new Date().toISOString(),
    });
    if (error) throw error;
    return { ok: true };
  });

export const updateProduct = createServerFn({ method: "POST" })
  .middleware([attachAdminSession])
  .inputValidator((input) => productUpdateSchema.parse(input))
  .handler(async ({ data }) => {
    const supabase = await requireAdmin();
    const { error } = await supabase
      .from("products")
      .update({
        name_ar: data.nameAr,
        name_en: data.nameEn,
        category: data.category,
        price: data.price,
        consultation_only: data.category === "medicines" || data.category === "treatments",
      })
      .eq("id", data.id);
    if (error) throw error;
    return { ok: true };
  });

export const deleteProduct = createServerFn({ method: "POST" })
  .middleware([attachAdminSession])
  .inputValidator((input) => z.object({ id: z.string().min(1).max(120) }).parse(input))
  .handler(async ({ data }) => {
    const supabase = await requireAdmin();
    const { error } = await supabase.from("products").delete().eq("id", data.id);
    if (error) throw error;
    return { ok: true };
  });

export const saveServicePrice = createServerFn({ method: "POST" })
  .middleware([attachAdminSession])
  .inputValidator((input) => servicePriceSchema.parse(input))
  .handler(async ({ data }) => {
    const supabase = await requireAdmin();
    const { error } = await supabase.from("service_prices").upsert(
      {
        service_id: data.serviceId,
        price: data.price,
        starting_from: data.startingFrom,
      },
      { onConflict: "service_id" },
    );
    if (error) throw error;
    return { ok: true };
  });
