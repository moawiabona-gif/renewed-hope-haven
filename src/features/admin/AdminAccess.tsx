import { createContext, useContext, useRef, useState, type ReactNode } from "react";
import { useNavigate } from "@tanstack/react-router";
import { Sheet } from "@/components/peta/ui";
import { useI18n } from "@/i18n";
import AdminPinForm from "./AdminPinForm";

const AdminAccessContext = createContext<() => void>(() => undefined);

export function AdminAccessProvider({ children }: { children: ReactNode }) {
  const navigate = useNavigate();
  const { pick } = useI18n();
  const clicks = useRef({ count: 0, last: 0 });
  const [open, setOpen] = useState(false);

  const registerLogoClick = () => {
    const now = Date.now();
    const count = now - clicks.current.last <= 1800 ? clicks.current.count + 1 : 1;
    clicks.current = { count, last: now };
    if (count >= 5) {
      clicks.current = { count: 0, last: 0 };
      setOpen(true);
    }
  };

  return (
    <AdminAccessContext.Provider value={registerLogoClick}>
      {children}
      {open && (
        <Sheet
          open
          onClose={() => setOpen(false)}
          title={pick({ en: "Admin access", ar: "دخول المشرف" })}
        >
          <AdminPinForm
            onUnlocked={() => {
              setOpen(false);
              void navigate({ to: "/admin" });
            }}
          />
        </Sheet>
      )}
    </AdminAccessContext.Provider>
  );
}

export function useAdminLogoClick() {
  return useContext(AdminAccessContext);
}
