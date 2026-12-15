import { useState } from "react";
import { Loader2, Save } from "lucide-react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { Button } from "@/components/ui/button";
import { Sheet } from "@/components/peta/ui";
import { useI18n } from "@/i18n";
import type { Product } from "@/features/store/catalog.functions";
import { createProduct, updateProduct } from "./admin.functions";
import type { ProductFields } from "./rules";

const fieldClass =
  "h-11 w-full rounded-xl border border-border bg-muted px-3 text-[13px] text-foreground outline-none ring-focus placeholder:text-muted-foreground";

export default function ProductForm({ product, onClose }: { product?: Product; onClose: () => void }) {
  const { pick } = useI18n();
  const queryClient = useQueryClient();
  const create = useServerFn(createProduct);
  const update = useServerFn(updateProduct);
  const [nameAr, setNameAr] = useState(product?.name_ar ?? "");
  const [nameEn, setNameEn] = useState(product?.name_en ?? "");
  const [category, setCategory] = useState(product?.category ?? "accessories");
  const [price, setPrice] = useState(product ? String(Number(product.price)) : "");
  const [formError, setFormError] = useState("");

  const mutation = useMutation({
    mutationFn: (fields: ProductFields) =>
      product ? update({ data: { ...fields, id: product.id } }) : create({ data: fields }),
    onSuccess: async () => {
      await Promise.all([
        queryClient.invalidateQueries({ queryKey: ["admin-dashboard"] }),
        queryClient.invalidateQueries({ queryKey: ["store-products"] }),
        queryClient.invalidateQueries({ queryKey: ["clinic-public"] }),
      ]);
      onClose();
    },
    onError: () => setFormError(pick({ en: "The change was not saved. Please try again.", ar: "لم يتم حفظ التغيير. حاول مرة أخرى." })),
  });

  const submit = (event: React.FormEvent) => {
    event.preventDefault();
    const numericPrice = Number(price);
    if (!nameAr.trim() || !nameEn.trim() || !Number.isFinite(numericPrice) || numericPrice < 0) {
      setFormError(pick({ en: "Enter both names and a valid price.", ar: "أدخل الاسمين وسعراً صحيحاً." }));
      return;
    }
    setFormError("");
    mutation.mutate({ nameAr, nameEn, category: category as ProductFields["category"], price: numericPrice });
  };

  const categories = [
    ["dry-food", "دراي فود", "Dry Food"],
    ["cat-litter", "الرملة", "Cat Litter"],
    ["medicines", "أدوية وعلاجات", "Medicines & Treatments"],
    ["accessories", "اكسسوارات", "Accessories"],
  ] as const;
  if (product && !categories.some(([id]) => id === product.category)) {
    // Legacy categories remain editable without becoming new public supply tabs.
  }

  return (
    <Sheet open onClose={onClose} title={pick(product ? { en: "Edit product", ar: "تعديل المنتج" } : { en: "Add product", ar: "إضافة منتج" })}>
      <form onSubmit={submit} className="space-y-3">
        <label className="block">
          <span className="mb-1.5 block text-[12px] font-bold">{pick({ en: "Arabic name", ar: "الاسم بالعربية" })}</span>
          <input required value={nameAr} onChange={(event) => setNameAr(event.target.value)} className={fieldClass} dir="rtl" />
        </label>
        <label className="block">
          <span className="mb-1.5 block text-[12px] font-bold">{pick({ en: "English name", ar: "الاسم بالإنجليزية" })}</span>
          <input required value={nameEn} onChange={(event) => setNameEn(event.target.value)} className={fieldClass} dir="ltr" />
        </label>
        <label className="block">
          <span className="mb-1.5 block text-[12px] font-bold">{pick({ en: "Category", ar: "القسم" })}</span>
          <select value={category} onChange={(event) => setCategory(event.target.value)} className={fieldClass}>
            {product && !categories.some(([id]) => id === product.category) && (
              <option value={product.category}>{product.category}</option>
            )}
            {categories.map(([id, ar, en]) => (
              <option key={id} value={id}>{pick({ ar, en })}</option>
            ))}
          </select>
        </label>
        <label className="block">
          <span className="mb-1.5 block text-[12px] font-bold">{pick({ en: "Price (SDG)", ar: "السعر (جنيه)" })}</span>
          <input required type="number" min="0" max="100000000" step="1" inputMode="numeric" value={price} onChange={(event) => setPrice(event.target.value)} className={`${fieldClass} num`} dir="ltr" />
        </label>
        {formError && <p role="alert" className="rounded-xl border border-destructive/30 bg-destructive/15 px-3 py-2 text-[12px] font-semibold text-destructive">{formError}</p>}
        <Button type="submit" disabled={mutation.isPending} className="h-12 w-full rounded-xl text-[14px] font-extrabold">
          {mutation.isPending ? <Loader2 className="animate-spin" /> : <Save />}
          {pick({ en: "Save product", ar: "حفظ المنتج" })}
        </Button>
      </form>
    </Sheet>
  );
}
