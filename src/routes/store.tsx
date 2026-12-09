import { createFileRoute } from '@tanstack/react-router';
import StorePage from '@/features/store/StorePage';

export const Route = createFileRoute('/store')({
  head: () => ({ meta: [
    { title: 'Pet Store — Peta Pets' },
    { name: 'description', content: 'Shop cat food, vitamins, treatments, and accessories from Peta Pets with WhatsApp ordering.' },
    { property: 'og:title', content: 'Pet Store — Peta Pets' },
    { property: 'og:description', content: 'Browse pet essentials, build a cart, and send your saved order to Peta Pets on WhatsApp.' },
    { property: 'og:type', content: 'website' },
    { name: 'twitter:card', content: 'summary_large_image' },
  ] }),
  component: StorePage,
});
