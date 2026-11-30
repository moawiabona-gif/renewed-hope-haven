import { useState } from "react";
import { Button } from "@/components/ui/button";
import { isValidWhatsAppPhone, shopFullOrderMessage, shopName, shopPrice, type ShopProduct } from "@/data/shop";
import { useI18n } from "@/i18n";
import { CLINIC_WHATSAPP } from "@/utils/booking";
import { WhatsAppGlyph } from "@/components/peta/BookingWizard";
import { Sheet } from "@/components/peta/ui";

const fieldClass =
  "w-full rounded-xl bg-muted border border-border px-3.5 text-[14px] text-foreground placeholder:text-muted-foreground outline-none focus:border-primary/60 transition-colors ring-focus";

type Props = {
  product: ShopProduct | null;
  onClose: () => void;
};

export default function SupplyOrderSheet({ product, onClose }: Props) {
  const { pick, lang } = useI18n();
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [qty, setQty] = useState(1);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [error, setError] = useState("");

  if (!product) return null;

  const total = product.price * qty;
  const productLabel = shopName(product, lang);

  const continueToSummary = () => {
    if (!name.trim() || !phone.trim() || !address.trim()) {
      setError(pick({ en: "Please fill in all required fields.", ar: "يرجى تعبئة جميع الحقول المطلوبة." }));
      return;
    }
    if (!isValidWhatsAppPhone(phone)) {
      setError(pick({ en: "Please enter a valid WhatsApp phone number.", ar: "يرجى إدخال رقم واتساب صحيح." }));
      return;
    }
    setError("");
    setStep(3);
  };

  const whatsappHref = `https://wa.me/${CLINIC_WHATSAPP}?text=${encodeURIComponent(
    shopFullOrderMessage({ product, qty, name, phone, address }, lang),
  )}`;

  return (
    <Sheet open onClose={onClose} title={pick({ en: "Order Supply", ar: "طلب مستلزمات" })}>
      <div className="rounded-2xl bg-muted/60 border border-border p-3.5 mb-4">
        <p className="text-[14.5px] font-extrabold text-foreground" dir="rtl">
          {productLabel}
        </p>
        <p className="num mt-1 text-[13px] font-extrabold text-primary" dir="ltr">
          {shopPrice(product.price, lang)}
        </p>
      </div>

      {step === 1 && (
        <div className="space-y-4">
          <div className="flex items-center justify-between gap-3">
            <span className="text-[13px] font-bold text-foreground">
              {pick({ en: "Quantity", ar: "الكمية" })}
            </span>
            <div className="inline-flex items-center rounded-xl border border-border bg-muted overflow-hidden">
              <button
                type="button"
                aria-label={pick({ en: "Decrease quantity", ar: "تقليل الكمية" })}
                onClick={() => setQty((current) => Math.max(1, current - 1))}
                className="w-11 h-11 text-[18px] font-bold text-foreground hover:bg-accent/15 transition-colors"
              >
                -
              </button>
              <span className="num w-11 text-center text-[15px] font-extrabold text-foreground">{qty}</span>
              <button
                type="button"
                aria-label={pick({ en: "Increase quantity", ar: "زيادة الكمية" })}
                onClick={() => setQty((current) => Math.min(99, current + 1))}
                className="w-11 h-11 text-[18px] font-bold text-foreground hover:bg-accent/15 transition-colors"
              >
                +
              </button>
            </div>
          </div>

          <div className="flex items-center justify-between rounded-xl bg-muted/60 border border-border px-3.5 py-3">
            <span className="text-[13px] font-bold text-muted-foreground">
              {pick({ en: "Total Price", ar: "السعر الإجمالي" })}
            </span>
            <span className="num text-[16px] font-extrabold text-primary" dir="ltr">
              {shopPrice(total, lang)}
            </span>
          </div>

          <Button type="button" onClick={() => setStep(2)} className="w-full h-12 rounded-xl text-[14px] font-extrabold">
            {pick({ en: "Continue", ar: "متابعة" })}
          </Button>
        </div>
      )}

      {step === 2 && (
        <div className="space-y-3">
          <label className="block">
            <span className="block text-[12px] font-bold text-foreground mb-1.5">
              {pick({ en: "Full Name", ar: "الاسم الكامل" })}
            </span>
            <input
              required
              value={name}
              onChange={(e) => {
                setName(e.target.value);
                if (error) setError("");
              }}
              placeholder={pick({ en: "Enter your full name", ar: "اكتب اسمك الكامل" })}
              className={`${fieldClass} h-12`}
            />
          </label>

          <label className="block">
            <span className="block text-[12px] font-bold text-foreground mb-1.5">
              {pick({ en: "WhatsApp Phone Number", ar: "رقم الهاتف (واتساب)" })}
            </span>
            <input
              required
              value={phone}
              onChange={(e) => {
                setPhone(e.target.value);
                if (error) setError("");
              }}
              placeholder="+249 91 234 5678"
              inputMode="tel"
              dir="ltr"
              className={`${fieldClass} h-12`}
            />
          </label>

          <label className="block">
            <span className="block text-[12px] font-bold text-foreground mb-1.5">
              {pick({ en: "Detailed Address", ar: "العنوان بالتفصيل" })}
            </span>
            <textarea
              required
              rows={3}
              value={address}
              onChange={(e) => {
                setAddress(e.target.value);
                if (error) setError("");
              }}
              placeholder={pick({
                en: "Neighborhood, street, building, floor, and nearest landmark",
                ar: "الحي، الشارع، المبنى، الطابق، وأقرب معلم",
              })}
              className={`${fieldClass} py-3 resize-none`}
            />
          </label>

          {error && (
            <p role="alert" className="rounded-xl bg-destructive/15 text-destructive border border-destructive/30 text-[12px] font-semibold px-3 py-2">
              {error}
            </p>
          )}

          <div className="flex gap-2 pt-1">
            <Button type="button" variant="outline" onClick={() => setStep(1)} className="h-12 px-4 rounded-xl text-[13px] font-bold">
              {pick({ en: "Back", ar: "رجوع" })}
            </Button>
            <Button type="button" onClick={continueToSummary} className="flex-1 h-12 rounded-xl text-[14px] font-extrabold">
              {pick({ en: "Review Order", ar: "مراجعة الطلب" })}
            </Button>
          </div>
        </div>
      )}

      {step === 3 && (
        <div className="space-y-4">
          <dl className="rounded-2xl bg-muted/60 border border-border p-4 space-y-2.5 text-[13px]">
            <div className="flex items-start justify-between gap-3">
              <dt className="text-muted-foreground shrink-0">{pick({ en: "Product", ar: "المنتج" })}</dt>
              <dd className="font-bold text-foreground text-end" dir="rtl">{productLabel}</dd>
            </div>
            <div className="flex items-center justify-between gap-3">
              <dt className="text-muted-foreground">{pick({ en: "Quantity", ar: "الكمية" })}</dt>
              <dd className="num font-bold text-foreground">{qty}</dd>
            </div>
            <div className="flex items-center justify-between gap-3">
              <dt className="text-muted-foreground">{pick({ en: "Total Price", ar: "الإجمالي" })}</dt>
              <dd className="num font-extrabold text-primary" dir="ltr">{shopPrice(total, lang)}</dd>
            </div>
            <div className="flex items-start justify-between gap-3 pt-2 border-t border-border">
              <dt className="text-muted-foreground shrink-0">{pick({ en: "Full Name", ar: "الاسم" })}</dt>
              <dd className="font-bold text-foreground text-end">{name.trim()}</dd>
            </div>
            <div className="flex items-center justify-between gap-3">
              <dt className="text-muted-foreground shrink-0">{pick({ en: "WhatsApp", ar: "الواتساب" })}</dt>
              <dd className="num font-bold text-foreground" dir="ltr">{phone.trim()}</dd>
            </div>
            <div className="flex items-start justify-between gap-3">
              <dt className="text-muted-foreground shrink-0">{pick({ en: "Address", ar: "العنوان" })}</dt>
              <dd className="font-bold text-foreground text-end break-words">{address.trim()}</dd>
            </div>
          </dl>

          <div className="flex gap-2">
            <Button type="button" variant="outline" onClick={() => setStep(2)} className="h-12 px-4 rounded-xl text-[13px] font-bold">
              {pick({ en: "Edit", ar: "تعديل" })}
            </Button>
            <Button asChild className="flex-1 h-12 rounded-xl text-[14px] font-extrabold hover:bg-secondary active:scale-[0.98] transition-all">
              <a href={whatsappHref} target="_blank" rel="noopener noreferrer" onClick={onClose}>
                <WhatsAppGlyph className="w-4 h-4" />
                {pick({ en: "Confirm Order via WhatsApp", ar: "تأكيد الطلب عبر واتساب" })}
              </a>
            </Button>
          </div>
        </div>
      )}
    </Sheet>
  );
}