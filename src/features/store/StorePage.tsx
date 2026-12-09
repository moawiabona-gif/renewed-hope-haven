import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { useNavigate } from '@tanstack/react-router';
import { Minus, Package, Plus, ShoppingBag, ShoppingCart } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { EmptyState, Sheet } from '@/components/peta/ui';
import { AccountPage, useCopy } from '@/features/account/ui';
import { useAccountAuth } from '@/features/account/AuthProvider';
import { catalogQuery, type Product } from './catalog.functions';
import { useCart, type CartItem } from './CartProvider';
import OrderSheet from './OrderSheet';
import { storePrice } from './order';

export default function StorePage() {
  const c = useCopy();
  const { user } = useAccountAuth();
  const navigate = useNavigate();
  const catalog = useQuery(catalogQuery());
  const cart = useCart();
  const [category, setCategory] = useState('all');
  const [cartOpen, setCartOpen] = useState(false);
  const [order, setOrder] = useState<{ items: CartItem[]; fromCart: boolean } | null>(null);
  const categories = [
    { id: 'all', label: c.all },
    { id: 'cat-food', label: c.catFood },
    { id: 'vitamins', label: c.vitamins },
    { id: 'treatments', label: c.treatments },
    { id: 'accessories', label: c.accessories },
  ];
  const products = (catalog.data ?? []).filter((product) => category === 'all' || product.category === category);
  const count = cart.items.reduce((sum, item) => sum + item.qty, 0);

  function beginOrder(items: CartItem[], fromCart: boolean) {
    if (!user) {
      void navigate({ to: '/auth' });
      return;
    }
    setCartOpen(false);
    setOrder({ items, fromCart });
  }

  function productOrder(product: Product) {
    beginOrder([{ product, qty: 1 }], false);
  }

  return (
    <AccountPage title={c.store}>
      <div className="mb-5 flex items-center justify-between gap-3">
        <div className="flex max-w-full gap-2 overflow-x-auto pb-1">
          {categories.map((item) => <Button key={item.id} size="sm" variant={category === item.id ? 'default' : 'outline'} onClick={() => setCategory(item.id)}>{item.label}</Button>)}
        </div>
        <Button variant="outline" className="relative shrink-0" onClick={() => setCartOpen(true)} aria-label={c.cart}><ShoppingCart />{count > 0 && <span className="num absolute -end-2 -top-2 grid size-5 place-items-center rounded-full bg-destructive text-xs text-destructive-foreground">{count}</span>}</Button>
      </div>
      {catalog.isLoading ? <p className="text-muted-foreground">{c.loading}</p> : catalog.error ? <p role="alert" className="text-destructive">{c.error}</p> : products.length === 0 ? (
        <EmptyState icon={<Package />} title={c.emptyCart} />
      ) : (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((product) => (
            <article key={product.id} className="card-soft overflow-hidden">
              {product.photo_url ? <img src={product.photo_url} alt={product.name_ar} className="h-48 w-full object-cover" loading="lazy" /> : <div className="grid h-40 place-items-center bg-muted text-primary"><Package className="size-12" /><span className="sr-only">{c.photoMissing}</span></div>}
              <div className="p-4">
                <p className="text-xs font-semibold text-muted-foreground">{categories.find((item) => item.id === product.category)?.label}</p>
                <h2 className="mt-1 min-h-12 text-lg font-extrabold text-foreground">{product.name_ar}</h2>
                <p className="num mt-2 font-extrabold text-primary" dir="ltr">{storePrice(product.price)}</p>
                <div className="mt-4 grid grid-cols-2 gap-2">
                  <Button variant="outline" onClick={() => cart.add(product)}><Plus />{c.addCart}</Button>
                  <Button onClick={() => productOrder(product)}><ShoppingBag />{c.orderNow}</Button>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
      <Sheet open={cartOpen} onClose={() => setCartOpen(false)} title={c.cart}>
        {cart.items.length === 0 ? <p className="py-8 text-center text-muted-foreground">{c.emptyCart}</p> : <div className="space-y-4">
          {cart.items.map((item) => <div key={item.product.id} className="rounded-xl bg-muted p-3">
            <div className="flex items-start justify-between gap-3"><div><p className="font-bold">{item.product.name_ar}</p><p className="num mt-1 text-sm text-primary" dir="ltr">{storePrice(item.product.price)}</p></div><Button size="icon" variant="ghost" onClick={() => cart.quantity(item.product.id, 0)} aria-label={c.remove}><Minus /></Button></div>
            <label className="mt-3 flex items-center gap-3 text-sm"><span>{c.quantity}</span><Input type="number" min={1} max={99} className="w-20 bg-background" value={item.qty} onChange={(event) => cart.quantity(item.product.id, Math.max(1, Number(event.target.value) || 1))} /></label>
          </div>)}
          <div className="flex justify-between border-t pt-4 text-lg font-extrabold"><span>{c.total}</span><span className="num text-primary" dir="ltr">{storePrice(cart.items.reduce((sum, item) => sum + Number(item.product.price) * item.qty, 0))}</span></div>
          <Button className="h-11 w-full" onClick={() => beginOrder(cart.items, true)}><ShoppingBag />{c.checkout}</Button>
        </div>}
      </Sheet>
      <OrderSheet items={order?.items ?? null} onClose={() => setOrder(null)} onOrdered={() => { if (order?.fromCart) cart.clear(); }} />
    </AccountPage>
  );
}
