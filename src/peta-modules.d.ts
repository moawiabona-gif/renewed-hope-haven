declare module "@/i18n" {
  import type { ReactNode } from "react";
  export function LanguageProvider(props: { children: ReactNode }): ReactNode;
  export function useI18n(): any;
}
declare module "@/components/peta/Navigation" {
  export function Sidebar(): any;
  export function BottomBar(): any;
  export function LangToggle(props?: { className?: string }): any;
}
declare module "@/components/peta/Logo" {
  export default function Logo(props?: { size?: number; showText?: boolean; className?: string }): any;
  export function LogoMark(props?: { size?: number }): any;
}
declare module "@/components/peta/BookingWizard" {
  export default function BookingWizard(props?: any): any;
  export function WhatsAppGlyph(props?: { className?: string }): any;
}
declare module "@/components/peta/ui" {
  import type { ReactNode } from "react";
  export function Sheet(props: { open: boolean; onClose: () => void; title?: string; children?: ReactNode; size?: "md" | "lg" }): ReactNode;
  export function Icon(props: { name: string; className?: string }): ReactNode;
  export function EmptyState(props: { icon?: ReactNode; title: string; text?: string; action?: ReactNode }): ReactNode;
  export function StatusPill(props: { status: string; label: string; className?: string }): ReactNode;
  export function accentOf(accent?: string): any;
}
declare module "@/data/clinic" {
  export type ClinicService = {
    id: string;
    name: { ar: string; en: string };
    price: number | null;
    negotiable?: boolean;
  };
  export const SERVICES: ClinicService[];
}
declare module "@/utils/booking" {
  export const CLINIC_PHONE: string;
  export const CLINIC_WHATSAPP: string;
  export const SLOTS: string[];
  export function to12h(hhmm: string, lang?: string): string;
  export function isoDate(d: Date): string;
  export function nextDays(count?: number): any[];
  export function addDays(iso: string, days: number): string;
  export function daysUntil(iso: string): number | null;
  export function bookingRef(id: string): string;
  export function buildBookingMessage(b: any, t: any, pick: any): string;
  export function buildOrderMessage(o: any, t: any): string;
}
declare module "@/pages/Home" {
  export default function Home(): any;
}
declare module "@/pages/Services" {
  export default function Services(): any;
}
declare module "@/pages/Doctors" {
  export default function Doctors(): any;
}
declare module "@/pages/Book" {
  export default function Book(): any;
}
declare module "@/pages/MyBookings" {
  export default function MyBookings(): any;
}
declare module "@/pages/Profile" {
  export default function Profile(): any;
}
declare module "@/pages/Faq" {
  export default function Faq(): any;
}