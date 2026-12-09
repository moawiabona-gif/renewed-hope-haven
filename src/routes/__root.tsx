import { QueryClient, QueryClientProvider, useQuery } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
  type ErrorComponentProps,
} from "@tanstack/react-router";
import { useEffect, useRef, type ReactNode } from "react";
import { Bell, LogIn, Phone, ShoppingBag, UserRound } from "lucide-react";
import { AuthProvider, useAccountAuth } from "@/features/account/AuthProvider";
import { CartProvider } from "@/features/store/CartProvider";
import { accountQuery } from "@/features/account/account.functions";
import { accountCopy } from "@/features/account/copy";

import appCss from "../styles.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";
import { LanguageProvider, useI18n } from "@/i18n";
import { Sidebar, BottomBar, LangToggle } from "@/components/peta/Navigation";
import Logo from "@/components/peta/Logo";
import { WhatsAppGlyph } from "@/components/peta/BookingWizard";
import { share } from "@/lib/share";
import { CLINIC_PHONE, CLINIC_WHATSAPP } from "@/utils/booking";
import { useLocation, useNavigate } from "@/lib/router-compat";

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-7xl font-bold text-foreground">404</h1>
        <h2 className="mt-4 text-xl font-semibold text-foreground">Page not found</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <div className="mt-6">
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Go home
          </Link>
        </div>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: ErrorComponentProps) {
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-xl font-semibold tracking-tight text-foreground">
          This page didn't load
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Something went wrong on our end. You can try refreshing or head back home.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Try again
          </button>
          <a
            href="/"
            className="inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent"
          >
            Go home
          </a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    // Replace these placeholders with the app's name and description when first building the app.
    // Each content route, / included, must still set its own head(). Never add og:image or
    // twitter:image here: every page without its own would inherit the root's preview image.
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { name: "theme-color", content: "#2F855A" },
      { name: "apple-mobile-web-app-title", content: "Peta Pets" },
      { name: "apple-mobile-web-app-capable", content: "yes" },
      { title: "Peta Pets — بيتا بيتس | Veterinary Clinic" },
      { name: "description", content: "Peta Pets Veterinary Clinic — book consultations, vaccinations, surgeries, grooming, and order medicines." },
      { name: "author", content: "Peta Pets" },
      { property: "og:title", content: "Peta Pets — بيتا بيتس" },
      { property: "og:description", content: "Peta Pets Veterinary Clinic — book consultations, vaccinations, surgeries, grooming, and order medicines." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [
      {
        rel: "stylesheet",
        href: appCss,
      },
      { rel: "manifest", href: "/manifest.json" },
      { rel: "apple-touch-icon", href: "/icons/apple-touch-icon.png", sizes: "180x180" },
      { rel: "icon", href: "/icons/favicon-32.png", sizes: "32x32", type: "image/png" },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="ar" dir="rtl">
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function AccountControls() {
  const { user } = useAccountAuth();
  const { lang } = useI18n();
  const c = accountCopy(lang);
  const account = useQuery({ ...accountQuery(), enabled: !!user });
  const unread = account.data?.notifications.filter((item) => !item.is_read).length ?? 0;
  return (
    <div className="flex items-center gap-1.5">
      <Link to="/store" className="grid size-9 place-items-center rounded-full border border-input bg-muted text-foreground" aria-label={c.store}><ShoppingBag className="size-4" /></Link>
      {user ? <>
        <Link to="/notifications" className="relative grid size-9 place-items-center rounded-full border border-input bg-muted text-foreground" aria-label={c.notifications}>
          <Bell className="size-4" />
          {unread > 0 && <span className="num absolute -end-1 -top-1 grid min-w-5 place-items-center rounded-full bg-destructive px-1 text-[10px] font-bold text-destructive-foreground">{unread}</span>}
        </Link>
        <Link to="/dashboard" className="grid size-9 place-items-center rounded-full border border-input bg-muted text-foreground" aria-label={c.dashboard}><UserRound className="size-4" /></Link>
      </> : <Link to="/auth" className="grid size-9 place-items-center rounded-full border border-input bg-muted text-foreground" aria-label={c.login}><LogIn className="size-4" /></Link>}
    </div>
  );
}

function MobileHeader() {
  const { t } = useI18n();
  const navigate = useNavigate();
  return (
    <header className="md:hidden shrink-0 pt-[calc(0.5rem+env(safe-area-inset-top,0px))] pb-2 px-4 bg-[rgb(var(--color-bg))]/92 backdrop-blur border-b border-white/8">
      <div className="flex items-center justify-between gap-2">
        <button type="button" onClick={() => navigate("/")} className="ring-focus rounded-xl">
          <Logo size={34} />
        </button>
        <div className="flex items-center gap-1.5">
          <AccountControls />
          <LangToggle />
          <a
            href={`tel:${CLINIC_PHONE}`}
            className="w-9 h-9 grid place-items-center rounded-full border border-white/12 bg-white/5 text-white"
            aria-label={t("common.callNow")}
          >
            <Phone className="w-4 h-4" strokeWidth={2.2} />
          </a>
        </div>
      </div>
    </header>
  );
}

function WhatsAppFab() {
  const { t } = useI18n();
  return (
    <button
      type="button"
      onClick={() => share.whatsapp(CLINIC_WHATSAPP, `${t("brand.name")} - ${t("common.whatsapp")}`)}
      className="fixed z-40 end-4 bottom-[calc(72px+env(safe-area-inset-bottom,0px))] md:bottom-6 md:end-6 w-14 h-14 rounded-full bg-[#25D366] text-white grid place-items-center shadow-[0_14px_30px_-10px_rgba(37,211,102,0.8)] hover:brightness-105 active:scale-95 transition-all"
      aria-label={t("common.whatsapp")}
    >
      <WhatsAppGlyph className="w-7 h-7" />
    </button>
  );
}

function AppShell() {
  const scrollRef = useRef<HTMLElement | null>(null);
  const { pathname } = useLocation();

  useEffect(() => {
    if (scrollRef.current) scrollRef.current.scrollTop = 0;
  }, [pathname]);

  return (
    <div className="h-dvh flex bg-[rgb(var(--color-bg))] text-white overflow-hidden">
      <Sidebar />
      <div className="flex-1 min-w-0 flex flex-col overflow-hidden">
        <MobileHeader />
        <main ref={scrollRef} className="flex-1 min-h-0 overflow-y-auto">
          <div className="pb-[calc(76px+env(safe-area-inset-bottom,0px))] md:pb-4">
            <Outlet />
          </div>
        </main>
        <BottomBar />
      </div>
      <WhatsAppFab />
    </div>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();

  return (
    <QueryClientProvider client={queryClient}>
      <LanguageProvider>
        <AuthProvider>
          <CartProvider>
            <AppShell />
          </CartProvider>
        </AuthProvider>
      </LanguageProvider>
    </QueryClientProvider>
  );
}
