import { useEffect, useRef, useState } from "react";
import { Loader2, LockKeyhole } from "lucide-react";
import { useServerFn } from "@tanstack/react-start";
import { useQueryClient } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { useI18n } from "@/i18n";
import { loginAdmin, readAdminSession } from "./admin.functions";
import { setAdminSession } from "./session";

export default function AdminPinForm({ onUnlocked }: { onUnlocked: () => void }) {
  const { pick } = useI18n();
  const login = useServerFn(loginAdmin);
  const readSession = useServerFn(readAdminSession);
  const queryClient = useQueryClient();
  const inputRef = useRef<HTMLInputElement>(null);
  const [pin, setPin] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  const submit = async (event: React.FormEvent) => {
    event.preventDefault();
    if (!/^\d{4}$/.test(pin)) {
      setError(pick({ en: "Enter the 4-digit PIN.", ar: "أدخل رمز PIN المكوّن من 4 أرقام." }));
      return;
    }
    setBusy(true);
    setError("");
    try {
      const result = await login({ data: { pin } });
      if (!result.ok) {
        setPin("");
        setError(
          result.reason === "blocked"
            ? pick({ en: "Too many attempts. Try again in 15 minutes.", ar: "محاولات كثيرة. حاول مرة أخرى بعد 15 دقيقة." })
            : result.reason === "unavailable"
              ? pick({ en: "Admin sign-in is temporarily unavailable.", ar: "تسجيل دخول المشرف غير متاح مؤقتاً." })
              : pick({ en: "Incorrect PIN. The dashboard remains locked.", ar: "رمز PIN غير صحيح. لوحة التحكم ما زالت مقفلة." }),
        );
        inputRef.current?.focus();
        return;
      }
      setAdminSession(result.token);
      const verified = await readSession();
      if (!verified.unlocked) {
        setAdminSession(undefined);
        throw new Error("Admin session could not be verified");
      }
      queryClient.setQueryData(["admin-session"], verified);
      await queryClient.invalidateQueries({ queryKey: ["admin-dashboard"] });
      onUnlocked();
    } catch {
      setError(pick({ en: "Could not verify the PIN. Please try again.", ar: "تعذر التحقق من الرمز. حاول مرة أخرى." }));
    } finally {
      setBusy(false);
    }
  };

  return (
    <form onSubmit={submit} className="space-y-4">
      <div className="mx-auto grid h-12 w-12 place-items-center rounded-2xl border border-primary/25 bg-primary/10 text-primary">
        <LockKeyhole className="h-5 w-5" />
      </div>
      <p className="text-center text-[12.5px] leading-relaxed text-muted-foreground">
        {pick({ en: "Enter the clinic PIN to open the admin dashboard.", ar: "أدخل رمز العيادة لفتح لوحة تحكم المشرف." })}
      </p>
      <label className="block">
        <span className="sr-only">PIN</span>
        <input
          ref={inputRef}
          type="password"
          inputMode="numeric"
          autoComplete="off"
          maxLength={4}
          value={pin}
          onChange={(event) => {
            setPin(event.target.value.replace(/\D/g, "").slice(0, 4));
            setError("");
          }}
          placeholder="••••"
          aria-label="PIN"
          aria-invalid={Boolean(error)}
          className="num h-14 w-full rounded-xl border border-border bg-muted text-center text-2xl font-extrabold tracking-[0.5em] text-foreground outline-none ring-focus placeholder:tracking-[0.35em]"
          dir="ltr"
        />
      </label>
      {error && (
        <p role="alert" className="rounded-xl border border-destructive/30 bg-destructive/15 px-3 py-2 text-center text-[12px] font-semibold text-destructive">
          {error}
        </p>
      )}
      <Button type="submit" disabled={busy} className="h-12 w-full rounded-xl text-[14px] font-extrabold">
        {busy && <Loader2 className="animate-spin" />}
        {pick({ en: "Unlock dashboard", ar: "فتح لوحة التحكم" })}
      </Button>
    </form>
  );
}
