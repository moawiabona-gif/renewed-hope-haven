import { useQuery, useQueryClient } from '@tanstack/react-query';
import { Link, useNavigate } from '@tanstack/react-router';
import { Bell, LogOut, Package, PawPrint, ShoppingBag, Syringe } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { supabase } from '@/integrations/supabase/client';
import { accountQuery } from './account.functions';
import { useAccountAuth } from './AuthProvider';
import PetManager from './PetManager';
import { AccountPage, useCopy } from './ui';

export default function DashboardPage() {
  const c = useCopy();
  const { user } = useAccountAuth();
  const account = useQuery(accountQuery());
  const queryClient = useQueryClient();
  const navigate = useNavigate();

  async function signOut() {
    await queryClient.cancelQueries();
    queryClient.clear();
    await supabase.auth.signOut();
    await navigate({ to: '/auth', replace: true });
  }

  if (account.isLoading) return <AccountPage title={c.dashboard}><p className="text-muted-foreground">{c.loading}</p></AccountPage>;
  if (account.error || !account.data) return <AccountPage title={c.dashboard}><div className="card-soft p-5"><p>{c.error}</p><Button className="mt-4" onClick={() => void account.refetch()}>{c.back}</Button></div></AccountPage>;

  const data = account.data;
  const unread = data.notifications.filter((item) => !item.is_read).length;
  const links = [
    { to: '/vaccinations' as const, label: c.vaccinations, value: data.vaccinations.length, icon: Syringe },
    { to: '/notifications' as const, label: c.notifications, value: unread, icon: Bell },
    { to: '/store' as const, label: c.store, value: null, icon: ShoppingBag },
    { to: '/orders' as const, label: c.orders, value: data.orders.length, icon: Package },
  ];

  return (
    <AccountPage title={c.dashboard}>
      <div className="mb-6 card-gold flex flex-wrap items-center justify-between gap-4 p-5">
        <div>
          <p className="text-sm text-muted-foreground">{c.welcome}</p>
          <h2 className="mt-1 text-xl font-extrabold text-foreground">{data.profile?.display_name || user?.email}</h2>
          {data.isVet && <p className="mt-1 text-sm font-semibold text-primary">{c.vet}</p>}
        </div>
        <Button variant="outline" onClick={() => void signOut()}><LogOut />{c.logout}</Button>
      </div>
      <div className="mb-7 grid grid-cols-2 gap-3 lg:grid-cols-4">
        {links.map(({ to, label, value, icon: Icon }) => (
          <Link key={to} to={to} className="card-soft block p-4 transition-colors hover:border-primary/40">
            <Icon className="mb-3 size-6 text-primary" />
            <p className="font-bold text-foreground">{label}</p>
            {value !== null && <p className="num mt-1 text-2xl font-extrabold text-primary">{value}</p>}
          </Link>
        ))}
      </div>
      <PetManager pets={data.pets} />
      <div className="mt-6 card-soft flex items-center gap-3 p-4 text-sm text-muted-foreground">
        <PawPrint className="size-5 text-primary" />
        <span>{c.pets}: {data.pets.length}</span>
      </div>
    </AccountPage>
  );
}
