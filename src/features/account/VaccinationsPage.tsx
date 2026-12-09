import { useState, type FormEvent } from 'react';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { CalendarDays, Plus, Syringe } from 'lucide-react';
import { supabase } from '@/integrations/supabase/client';
import { Button } from '@/components/ui/button';
import { EmptyState } from '@/components/peta/ui';
import { useI18n } from '@/i18n';
import { accountQuery } from './account.functions';
import { useAccountAuth } from './AuthProvider';
import { vaccinationSchema } from './rules';
import { AccountPage, Field, selectClass, useCopy } from './ui';

const today = () => new Date().toISOString().slice(0, 10);
const emptyForm = { pet_id: '', vaccination_type: 'deworming' as 'deworming' | 'triple', date: today(), next_date: '' };

export default function VaccinationsPage() {
  const c = useCopy();
  const { pick } = useI18n();
  const { user } = useAccountAuth();
  const queryClient = useQueryClient();
  const account = useQuery(accountQuery());
  const [form, setForm] = useState(emptyForm);
  const [busy, setBusy] = useState(false);
  const [feedback, setFeedback] = useState('');

  async function submit(event: FormEvent) {
    event.preventDefault();
    const parsed = vaccinationSchema.safeParse(form);
    const pet = account.data?.pets.find((item) => item.id === form.pet_id);
    if (!parsed.success || !pet || !user) {
      setFeedback(c.invalid);
      return;
    }
    setBusy(true);
    setFeedback('');
    const typeName = form.vaccination_type === 'deworming' ? { ar: 'جرعة الديدان', en: 'Deworming Dose' } : { ar: 'التطعيم الثلاثي', en: 'Triple Vaccine' };
    const { error } = await supabase.from('vaccinations').insert({
      ...parsed.data,
      pet_name: pet.name,
      vaccine_id: form.vaccination_type,
      vaccine_name: typeName,
      recorded_by: user.id,
    });
    if (error) setFeedback(c.error);
    else {
      setForm({ ...emptyForm, date: today() });
      setFeedback(c.saved);
      await queryClient.invalidateQueries({ queryKey: ['account'] });
    }
    setBusy(false);
  }

  const records = account.data?.vaccinations ?? [];
  const pets = account.data?.pets ?? [];
  const isVet = account.data?.isVet ?? false;

  return (
    <AccountPage title={c.vaccinations}>
      {isVet && (
        <form onSubmit={submit} className="card-soft mb-6 space-y-4 p-4 md:p-5">
          <h2 className="flex items-center gap-2 text-lg font-extrabold text-foreground"><Plus className="size-5 text-primary" />{c.addRecord}</h2>
          <div className="grid gap-4 md:grid-cols-2">
            <label className="block space-y-1.5 text-sm font-semibold">
              <span>{c.selectPet}</span>
              <select required className={selectClass} value={form.pet_id} onChange={(event) => setForm({ ...form, pet_id: event.target.value })}>
                <option value="">{c.selectPet}</option>
                {pets.map((pet) => <option key={pet.id} value={pet.id}>{pet.name}</option>)}
              </select>
            </label>
            <label className="block space-y-1.5 text-sm font-semibold">
              <span>{c.vaccinations}</span>
              <select className={selectClass} value={form.vaccination_type} onChange={(event) => setForm({ ...form, vaccination_type: event.target.value === 'triple' ? 'triple' : 'deworming' })}>
                <option value="deworming">{c.deworming}</option>
                <option value="triple">{c.triple}</option>
              </select>
            </label>
            <Field label={c.given} type="date" dir="ltr" required max={today()} value={form.date} onChange={(event) => setForm({ ...form, date: event.target.value })} />
            <Field label={c.due} type="date" dir="ltr" required min={form.date} value={form.next_date} onChange={(event) => setForm({ ...form, next_date: event.target.value })} />
          </div>
          {feedback && <p role="status" className="text-sm text-primary">{feedback}</p>}
          <Button type="submit" disabled={busy || pets.length === 0}><Syringe />{busy ? c.loading : c.save}</Button>
        </form>
      )}
      {account.isLoading ? <p className="text-muted-foreground">{c.loading}</p> : records.length === 0 ? (
        <EmptyState icon={<Syringe />} title={c.noVaccinations} />
      ) : (
        <div className="space-y-3">
          {records.map((record) => (
            <article key={record.id} className="card-soft p-4">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <h2 className="font-extrabold text-foreground">{record.vaccination_type === 'deworming' ? c.deworming : record.vaccination_type === 'triple' ? c.triple : pick(record.vaccine_name)}</h2>
                  <p className="mt-1 text-sm text-muted-foreground">{record.pet_name}</p>
                </div>
                <Syringe className="size-5 text-primary" />
              </div>
              <div className="mt-3 grid gap-2 text-sm sm:grid-cols-2">
                <p className="flex items-center gap-2 text-muted-foreground"><CalendarDays className="size-4 text-primary" />{c.given}: <span className="num" dir="ltr">{record.date}</span></p>
                <p className="flex items-center gap-2 text-muted-foreground"><CalendarDays className="size-4 text-primary" />{c.due}: <span className="num" dir="ltr">{record.next_date || '—'}</span></p>
              </div>
            </article>
          ))}
        </div>
      )}
    </AccountPage>
  );
}
