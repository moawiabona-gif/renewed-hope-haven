import { createFileRoute } from '@tanstack/react-router';
import VaccinationsPage from '@/features/account/VaccinationsPage';

export const Route = createFileRoute('/_authenticated/vaccinations')({
  head: () => ({ meta: [
    { title: 'My Vaccinations — Peta Pets' },
    { name: 'description', content: 'Review deworming and triple-vaccine schedules for your pets at Peta Pets.' },
    { property: 'og:title', content: 'My Vaccinations — Peta Pets' },
    { property: 'og:description', content: 'Private vaccination dates and upcoming pet-care schedules.' },
    { property: 'og:type', content: 'website' },
    { name: 'twitter:card', content: 'summary_large_image' },
  ] }),
  component: VaccinationsPage,
});
