import { useEffect, useState, type FormEvent } from 'react';
import { useI18n } from '@/i18n';
import { MessageCircle, PackageCheck } from 'lucide-react';
import { supabase } from '@/integrations/supabase/client';
import { Button } from '@/components/ui/button';
import { Sheet } from '@/components/peta/ui';
import { share } from '@/lib/share';
import { CLINIC_WHATSAPP } from '@/utils/booking';
import { orderSchema } from '@/features/account/rules';
import { useAccountAuth } from '@/features/account/AuthProvider';
import { Field, useCopy } from '@/features/account/ui';
import type { CartItem } from './CartProvider';
import { storeOrderMessage, storePrice } from './order';

const emptyForm = { full_name: '', whatsapp_number: '', address: '', email: '', facebook_profile: '' };

export default function OrderSheet({ items, onClose, onOrdered }: { items: CartItem[] | null; onClose: () => void; onOrdered: () => void }) {
  const c = useCopy();
  const { user } = useAccountAuth();
  const { lang } = useI18n();
  const [form, setForm] = useState(emptyForm);
  const [busy, setBusy] = useState(false);
  const [feedback, setFeedback] = useState('');
  const [whatsAppMessage, setWhatsAppMessage] = useState('');

  useEffect(() => {
    if (!items) return;
    setForm({ ...emptyForm, full_name: user?.user_metadata?.['display_name'] || '', email: user?.email || '' });
    setFeedback('');
    setWhatsAppMessage('');
  }, [items, user]);

  if (!items) return null;
  const total = items.reduce((sum, item) => sum + Number(item.product.price) * item.qty, 0);

  async function submit(event: FormEvent) {
    event.preventDefault();
    if (whatsAppMessage) {
      share.whatsapp(CLINIC_WHATSAPP, whatsAppMessage);
      return;
    }
    const parsed = orderSchema.safeParse(form);
    if (!parsed.success || !items || !user) {
      setFeedback(c.invalid);
      return;
    }
    setBusy(true);
    setFeedback('');
    const orderItems = items.map((item) => ({ id: item.product.id, qty: item.qty }));
    const { data: orderId, error } = await supabase.rpc('place_store_order', {
      _name: parsed.data.full_name,
      _phone: parsed.data.whatsapp_number,
      _address: parsed.data.address,
      _email: parsed.data.email,
      _facebook: parsed.data.facebook_profile,
      _items: orderItems,
      _language: lang,
    });
    if (error || !orderId) {
      setFeedback(c.error);
      setBusy(false);
      return;
    }
    const lines = items.map((item) => ({
      id: item.product.id,
      name_ar: item.product.name_ar,
      name_en: item.product.name_en,
      price: Number(item.product.price),
      qty: item.qty,
    }));
    const message = storeOrderMessage({
      orderId,
      lines,
      total,
      fullName: parsed.data.full_name,
      phone: parsed.data.whatsapp_number,
      address: parsed.data.address,
      email: parsed.data.email,
      facebook: parsed.data.facebook_profile,
      language: lang,
    });
    setWhatsAppMessage(message);
    onOrdered();
    setFeedback(c.orderSaved);
    setBusy(false);
    share.whatsapp(CLINIC_WHATSAPP, message);
  }

  return (
    <Sheet open onClose={onClose} title={c.checkout} size="lg">
      <div className="mb-5 rounded-xl bg-muted p-4">
        <p className="mb-2 text-sm font-bold text-muted-foreground">{c.selectedProduct}</p>
        {items.map((item) => <div key={item.product.id} className="flex justify-between gap-3 py-1 text-sm"><span>{item.product.name_ar} × {item.qty}</span><span className="num" dir="ltr">{storePrice(Number(item.product.price) * item.qty)}</span></div>)}
        <div className="mt-3 flex justify-between border-t pt-3 font-extrabold"><span>{c.total}</span><span className="num text-primary" dir="ltr">{storePrice(total)}</span></div>
      </div>
      <form onSubmit={submit} className="space-y-4">
        <Field label={c.name} required autoComplete="name" value={form.full_name} onChange={(event) => setForm({ ...form, full_name: event.target.value })} />
        <Field label={c.whatsapp} required type="tel" dir="ltr" autoComplete="tel" placeholder="+249…" value={form.whatsapp_number} onChange={(event) => setForm({ ...form, whatsapp_number: event.target.value })} />
        <Field label={c.address} required autoComplete="street-address" value={form.address} onChange={(event) => setForm({ ...form, address: event.target.value })} />
        <Field label={c.email} required type="email" dir="ltr" autoComplete="email" value={form.email} onChange={(event) => setForm({ ...form, email: event.target.value })} />
        <Field label={c.facebook} required type="url" dir="ltr" placeholder="https://facebook.com/…" value={form.facebook_profile} onChange={(event) => setForm({ ...form, facebook_profile: event.target.value })} />
        {feedback && <p role="status" className="text-sm text-primary">{feedback}</p>}
        <Button type="submit" className="h-11 w-full" disabled={busy}>{feedback === c.orderSaved ? <PackageCheck /> : <MessageCircle />}{busy ? c.loading : feedback === c.orderSaved ? c.openWhatsApp : c.submitOrder}</Button>
      </form>
    </Sheet>
  );
}
