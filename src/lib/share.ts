import { db } from "./db";

function digitsOnly(phone: string | number | undefined) {
  return String(phone || "").replace(/[^\d]/g, "");
}

function isInAppBrowser() {
  const s = (typeof navigator !== "undefined" && navigator.userAgent) || "";
  return /Instagram|FBAN|FBAV|FB_IAB|FBIOS|Messenger|MicroMessenger|TikTok|musical_ly|Bytedance|\bLine\//i.test(s);
}

function openUrl(url: string) {
  if (typeof window === "undefined") return;
  if (isInAppBrowser()) {
    window.location.href = url;
    return;
  }
  const w = window.open(url, "_blank", "noopener");
  if (!w) window.location.href = url;
}

function waSafeText(text: string) {
  return String(text)
    .replace(/[\u{10000}-\u{10FFFF}\u200D\uFE0F]/gu, "")
    .replace(/[ \t]{2,}/g, " ")
    .replace(/^[ \t]+|[ \t]+$/gm, "");
}

export const share = {
  whatsapp(phone: string, text = "") {
    const num = digitsOnly(phone);
    const clean = waSafeText(text);
    const q = clean ? `?text=${encodeURIComponent(clean)}` : "";
    openUrl(`https://wa.me/${num}${q}`);
  },

  whatsappOrder({
    phone,
    text = "",
    record,
    collection = "medOrders",
  }: {
    phone: string;
    text?: string;
    record?: Record<string, any>;
    collection?: "bookings" | "medOrders";
  }) {
    let saved = Promise.resolve({ saved: false });
    if (record && typeof record === "object") {
      saved = db
        .insertShared(collection, record)
        .then(() => ({ saved: true }))
        .catch(() => ({ saved: false }));
    }
    this.whatsapp(phone, text);
    return saved;
  },

  async copy(text: string) {
    try {
      await navigator.clipboard.writeText(String(text ?? ""));
      return true;
    } catch {
      return false;
    }
  },
};