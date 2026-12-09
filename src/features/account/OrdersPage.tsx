import { useQuery } from '@tanstack/react-query';
import { Package } from 'lucide-react';
import { EmptyState } from '@/components/peta/ui';
import type { Json } from '@/integrations/supabase/types';
import { storePrice, type StoreOrderLine } from '@/features/store/order';
import { accountQuery } from './account.functions';
import { AccountPage, useCopy } from './ui';

function linesFromJson(value: Json): StoreOrderLine[] {
  if (!Array.isArray(value)) return [];
  return value.flatMap((line) => {
    if (!line || typeof line !== 'object' || Array.isArray(line)) return [];
    const row = line as Record<string, Json>;
    return [{
      id: String(row['id'] ?? ''),
      name_ar: String(row['name_ar'] ?? ''),
      name_en: String(row['name_en'] ?? ''),
      price: Number(row['price'] ?? 0),
      qty: Number(row['qty'] ?? 0),
    }];
  });
}

export default function OrdersPage() {
  const c = useCopy();
  const account = useQuery(accountQuery());
  const orders = account.data?.orders ?? [];

  return (
    <AccountPage title={c.orders}>
      {account.isLoading ? <p className="text-muted-foreground">{c.loading}</p> : orders.length === 0 ? (
        <EmptyState icon={<Package />} title={c.noOrders} />
      ) : (
        <div className="space-y-4">
          {orders.map((order) => (
            <article key={order.id} className="card-soft p-4 md:p-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <p className="text-xs text-muted-foreground">{c.selectedProduct}</p>
                  <p className="num mt-1 text-xs text-muted-foreground" dir="ltr">{order.id}</p>
                </div>
                <span className="rounded-full bg-secondary/10 px-3 py-1 text-xs font-bold text-secondary">{c.pending}</span>
              </div>
              <div className="my-4 space-y-2">
                {linesFromJson(order.items).map((line) => (
                  <div key={line.id} className="flex justify-between gap-3 text-sm">
                    <span>{line.name_ar} × {line.qty}</span>
                    <span className="num shrink-0" dir="ltr">{storePrice(line.price * line.qty)}</span>
                  </div>
                ))}
              </div>
              <div className="flex items-center justify-between border-t pt-3 font-extrabold">
                <span>{c.total}</span>
                <span className="num text-primary" dir="ltr">{storePrice(order.total)}</span>
              </div>
            </article>
          ))}
        </div>
      )}
    </AccountPage>
  );
}
