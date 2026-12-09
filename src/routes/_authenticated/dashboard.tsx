import { createFileRoute } from '@tanstack/react-router';
import DashboardPage from '@/features/account/DashboardPage';

export const Route = createFileRoute('/_authenticated/dashboard')({
  head: () => ({ meta: [
    { title: 'Dashboard — Peta Pets' },
    { name: 'description', content: 'Manage your Peta Pets profile, pets, reminders, store orders, and account language.' },
    { property: 'og:title', content: 'Dashboard — Peta Pets' },
    { property: 'og:description', content: 'Your private Peta Pets pet-care dashboard.' },
    { property: 'og:type', content: 'website' },
    { name: 'twitter:card', content: 'summary_large_image' },
  ] }),
  component: DashboardPage,
});
