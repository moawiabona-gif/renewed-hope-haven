import { createFileRoute } from '@tanstack/react-router';
import NotificationsPage from '@/features/account/NotificationsPage';

export const Route = createFileRoute('/_authenticated/notifications')({
  head: () => ({ meta: [
    { title: 'My Notifications — Peta Pets' },
    { name: 'description', content: 'Read your private seven-day deworming and triple-vaccine reminders in your preferred language.' },
    { property: 'og:title', content: 'My Notifications — Peta Pets' },
    { property: 'og:description', content: 'Your private Peta Pets notification inbox.' },
    { property: 'og:type', content: 'website' },
    { name: 'twitter:card', content: 'summary_large_image' },
  ] }),
  component: NotificationsPage,
});
