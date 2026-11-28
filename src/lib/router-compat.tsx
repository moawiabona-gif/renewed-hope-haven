import {
  Link as TanStackLink,
  useLocation as useTanStackLocation,
  useNavigate as useTanStackNavigate,
} from "@tanstack/react-router";
import type { ReactNode } from "react";

export function useLocation() {
  const loc = useTanStackLocation();
  return { pathname: loc.pathname, search: loc.searchStr };
}

export function useNavigate() {
  const nav = useTanStackNavigate();
  return (to: string | number) => {
    if (typeof to === "number") {
      if (typeof window !== "undefined") window.history.go(to);
      return;
    }
    const [path, query] = to.split("?");
    const searchObj: Record<string, string> = {};
    if (query) {
      new URLSearchParams(query).forEach((v, k) => {
        searchObj[k] = v;
      });
    }
    nav({ to: path as any, search: searchObj as any });
  };
}

export function useSearchParams(): [URLSearchParams, (next: Record<string, string> | URLSearchParams) => void] {
  const loc = useTanStackLocation();
  const nav = useTanStackNavigate();
  const params = new URLSearchParams(loc.searchStr || "");

  const setParams = (next: Record<string, string> | URLSearchParams) => {
    const searchObj: Record<string, string> = {};
    if (next instanceof URLSearchParams) {
      next.forEach((v, k) => {
        if (v) searchObj[k] = v;
      });
    } else {
      for (const [k, v] of Object.entries(next)) {
        if (v) searchObj[k] = v;
      }
    }
    nav({ to: loc.pathname as any, search: searchObj as any, replace: true });
  };

  return [params, setParams];
}

export function Link({ to, className, children }: { to: string; className?: string; children: ReactNode }) {
  return (
    <TanStackLink to={to as any} className={className}>
      {children}
    </TanStackLink>
  );
}

export function NavLink({
  to,
  end,
  className,
  children,
}: {
  to: string;
  end?: boolean;
  className?: string | ((args: { isActive: boolean }) => string);
  children: ReactNode | ((args: { isActive: boolean }) => ReactNode);
}) {
  const { pathname } = useTanStackLocation();
  const isActive = end ? pathname === to : pathname === to || pathname.startsWith(`${to}/`);
  const resolvedClass = typeof className === "function" ? className({ isActive }) : className;
  const resolvedChildren = typeof children === "function" ? children({ isActive }) : children;
  return (
    <TanStackLink to={to as any} className={resolvedClass}>
      {resolvedChildren}
    </TanStackLink>
  );
}