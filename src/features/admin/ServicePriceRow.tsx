import { useState } from "react";
import { Loader2, Save } from "lucide-react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { Button } from "@/components/ui/button";
import { useI18n } from "@/i18n";
import { saveServicePrice } from "./admin.functions";
import type { ServicePriceRow as ServicePriceRecord } from "./rules";

type ClinicService = {
  id: string;
  name: { ar: string; en: string };
  price: number | null;
  negotiable?: boolean;
};

export default function ServicePriceRow({
  service,
  saved,
}: {
  service: ClinicService;
  saved?: ServicePriceRecord;
}) {
  const { pick, lang } = useI18n();
  const queryClient = useQueryClient();
  const save = useServerFn(saveServicePrice);
  const [price, setPrice] = useState(saved ? String(Number(saved.price)) : service.price == null ? "" : String(service.price));
  const [startingFrom, setStartingFrom] = useState(saved?.starting_from ?? false);
  const [savedNotice, setSavedNotice] = useState(false);
  const [error, setError] = useState(false);

  const mutation = useMutation({
    mutationFn: (value: number) => save({ data: { serviceId: service.id, price: value, startingFrom } }),
    onSuccess: async () => {
      setError(false);
      setSavedNotice(true);
      await Promise.all([
        queryClient.invalidateQueries({ queryKey: ["admin-dashboard"] }),
        queryClient.invalidateQueries({ queryKey: ["service-prices"] }),
        queryClient.invalidateQueries({ queryKey: ["clinic-public"] }),
      ]);
    },
    onError: () => setError(true),
  });

  return (
    <div className="card-soft grid gap-3 p-4 lg:grid-cols-[minmax(0,1fr)_150px_auto_auto] lg:items-center">
      <div className="min-w-0">
        <p className="text-[13.5px] font-extrabold text-foreground">{pick(service.name)}</p>
        <p className="mt-0.5 text-[11px] text-muted-foreground" dir="ltr">{service.id}</p>
      </div>
      <label>
        <span className="sr-only">{pick({ en: "Price", ar: "السعر" })}</span>
        <input
          aria-label={`${pick({ en: "Price for", ar: "سعر" })} ${pick(service.name)}`}
          type="number"
          min="0"
          max="100000000"
          step="1"
          required
          value={price}
          onChange={(event) => {
            setPrice(event.target.value);
            setSavedNotice(false);
          }}
          placeholder={pick({ en: "SDG", ar: "جنيه" })}
          className="num h-10 w-full rounded-xl border border-border bg-muted px-3 text-[13px] font-bold text-foreground outline-none ring-focus"
          dir="ltr"
        />
      </label>
      <label className="flex h-10 items-center gap-2 text-[11.5px] font-semibold text-muted-foreground">
        <input type="checkbox" checked={startingFrom} onChange={(event) => { setStartingFrom(event.target.checked); setSavedNotice(false); }} className="h-4 w-4 accent-[#d4af37]" />
        {pick({ en: "Starting from", ar: "يبدأ من" })}
      </label>
      <Button
        type="button"
        disabled={mutation.isPending || price === "" || Number(price) < 0}
        onClick={() => mutation.mutate(Number(price))}
        className="h-10 rounded-xl px-4 text-[12px] font-extrabold"
      >
        {mutation.isPending ? <Loader2 className="animate-spin" /> : <Save />}
        {pick({ en: "Save", ar: "حفظ" })}
      </Button>
      {(savedNotice || error) && (
        <p role={error ? "alert" : "status"} className={`text-[11.5px] font-semibold lg:col-span-4 ${error ? "text-destructive" : "text-primary"}`}>
          {error
            ? pick({ en: "Not saved. Try again.", ar: "لم يتم الحفظ. حاول مرة أخرى." })
            : lang === "ar" ? "تم حفظ السعر وظهر مباشرة في الخدمات." : "Price saved and now visible in Services."}
        </p>
      )}
    </div>
  );
}
