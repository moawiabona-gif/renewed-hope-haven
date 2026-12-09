import { createFileRoute } from '@tanstack/react-router';
import OrdersPage from '@/features/account/OrdersPage';

export const Route = createFileRoute('/_authenticated/orders')({
  head: () => ({ meta: [
    { title: 'My Orders — Peta Pets' },
    { name: 'description', content: 'Review your saved Peta Pets store orders, products, quantities, and totals.' },
    { property: 'og:title', content: 'My Orders — Peta Pets' },
    { property: 'og:description', content: 'Your private Peta Pets store order history.' },
    { property: 'og:type', content: 'website' },
    { name: 'twitter:card', content: 'summary_large_image' },
  ] }),
  component: OrdersPage,
});
