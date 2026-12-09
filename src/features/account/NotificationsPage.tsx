import { useState } from 'react';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { Bell, Check, CheckCheck } from 'lucide-react';
import { supabase } from '@/integrations/supabase/client';
import { Button } from '@/components/ui/button';
import { EmptyState } from '@/components/peta/ui';
import { accountQuery } from './account.functions';
import { useAccountAuth } from './AuthProvider';
import { AccountPage, useCopy } from './ui';

export default function NotificationsPage() {
  const c = useCopy();
  const { user } = useAccountAuth();
  const account = useQuery(accountQuery());
  const queryClient = useQueryClient();
  const [busy, setBusy] = useState(false);

  async function markRead(id?: string) {
    if (!user) return;
    setBusy(true);
    let query = supabase.from('notifications').update({ is_read: true }).eq('user_id', user.id);
    if (id) query = query.eq('id', id);
    else query = query.eq('is_read', false);
    await query;
    await queryClient.invalidateQueries({ queryKey: ['account'] });
    setBusy(false);
  }

  const notifications = account.data?.notifications ?? [];
  const unread = notifications.filter((item) => !item.is_read).length;

  return (
    <AccountPage title={c.notifications}>
      {unread > 0 && <div className="mb-4"><Button variant="outline" disabled={busy} onClick={() => void markRead()}><CheckCheck />{c.markAll} ({unread})</Button></div>}
      {account.isLoading ? <p className="text-muted-foreground">{c.loading}</p> : notifications.length === 0 ? (
        <EmptyState icon={<Bell />} title={c.emptyNotifications} />
      ) : (
        <div className="space-y-3">
          {notifications.map((notification) => (
            <article key={notification.id} className={`card-soft p-4 ${notification.is_read ? 'opacity-70' : 'border-primary/35'}`}>
              <div className="flex items-start gap-3">
                <div className="grid size-10 shrink-0 place-items-center rounded-xl bg-primary/10 text-primary"><Bell className="size-5" /></div>
                <div className="min-w-0 flex-1">
                  <p className="leading-relaxed text-foreground">{notification.body}</p>
                  <p className="num mt-2 text-xs text-muted-foreground" dir="ltr">{notification.due_date}</p>
                </div>
                {!notification.is_read && <Button size="sm" variant="ghost" disabled={busy} onClick={() => void markRead(notification.id)} aria-label={c.markRead}><Check />{c.markRead}</Button>}
              </div>
            </article>
          ))}
        </div>
      )}
    </AccountPage>
  );
}
