import { useQuery, useQueryClient } from "@tanstack/react-query";
import { Loader2 } from "lucide-react";
import { EmptyState } from "@/components/peta/ui";
import { useI18n } from "@/i18n";
import { readAdminSession } from "./admin.functions";
import AdminDashboard from "./AdminDashboard";
import AdminPinForm from "./AdminPinForm";

export default function AdminPage() {
  const { pick } = useI18n();
  const queryClient = useQueryClient();
  const session = useQuery({
    queryKey: ["admin-session"],
    queryFn: () => readAdminSession(),
    staleTime: 0,
  });

  if (session.isPending) {
    return <div className="grid min-h-[55vh] place-items-center text-primary"><Loader2 className="h-8 w-8 animate-spin" /></div>;
  }

  if (!session.data?.unlocked) {
    return (
      <div className="mx-auto flex min-h-[65vh] max-w-md items-center px-4 py-8">
        <div className="card-soft w-full p-5 md:p-6">
          <h1 className="mb-4 text-center text-[20px] font-extrabold text-foreground">
            {pick({ en: "Admin Dashboard", ar: "لوحة تحكم المشرف" })}
          </h1>
          <AdminPinForm onUnlocked={() => void queryClient.invalidateQueries({ queryKey: ["admin-session"] })} />
        </div>
      </div>
    );
  }

  return <AdminDashboard />;
}
