import { useState, type FormEvent } from 'react';
import { useQueryClient } from '@tanstack/react-query';
import { Camera, Cat, Dog, PawPrint, Plus } from 'lucide-react';
import { supabase } from '@/integrations/supabase/client';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Sheet, EmptyState } from '@/components/peta/ui';
import { useI18n } from '@/i18n';
import { useAccountAuth } from './AuthProvider';
import { petSchema } from './rules';
import { Field, selectClass, useCopy } from './ui';
import type { AccountPet } from './account.functions';

const emptyForm = { name: '', type: 'cat' as 'cat' | 'dog', age: '', breed: '' };

export default function PetManager({ pets }: { pets: AccountPet[] }) {
  const c = useCopy();
  const { lang } = useI18n();
  const { user } = useAccountAuth();
  const queryClient = useQueryClient();
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState(emptyForm);
  const [photo, setPhoto] = useState<File | null>(null);
  const [busy, setBusy] = useState(false);
  const [feedback, setFeedback] = useState('');

  function openForm() {
    setForm(emptyForm);
    setPhoto(null);
    setFeedback('');
    setOpen(true);
  }

  async function submit(event: FormEvent) {
    event.preventDefault();
    if (!user) return;
    const parsed = petSchema.safeParse(form);
    if (!parsed.success) {
      setFeedback(c.invalid);
      return;
    }
    setBusy(true);
    setFeedback('');
    let photoPath: string | null = null;
    try {
      if (photo) {
        const extension = photo.name.split('.').pop()?.replace(/[^a-zA-Z0-9]/g, '').slice(0, 8) || 'jpg';
        photoPath = `${user.id}/${crypto.randomUUID()}.${extension}`;
        const uploaded = await supabase.storage.from('pet-photos').upload(photoPath, photo, { contentType: photo.type || 'image/jpeg' });
        if (uploaded.error) throw uploaded.error;
      }
      const { error } = await supabase.from('pets').insert({
        ...parsed.data,
        user_id: user.id,
        photo_path: photoPath,
      });
      if (error) throw error;
      await queryClient.invalidateQueries({ queryKey: ['account'] });
      setOpen(false);
    } catch {
      setFeedback(c.error);
    } finally {
      setBusy(false);
    }
  }

  return (
    <section>
      <div className="mb-3 flex items-center justify-between gap-3">
        <h2 className="text-lg font-extrabold text-foreground">{c.pets}</h2>
        <Button onClick={openForm}><Plus />{c.addPet}</Button>
      </div>
      {pets.length === 0 ? (
        <EmptyState icon={<PawPrint />} title={c.emptyPets} action={<Button onClick={openForm}><Plus />{c.addPet}</Button>} />
      ) : (
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {pets.map((pet) => (
            <article key={pet.id} className="card-soft overflow-hidden">
              {pet.photoUrl ? (
                <img src={pet.photoUrl} alt={pet.name} className="h-40 w-full object-cover" />
              ) : (
                <div className="grid h-32 place-items-center bg-muted text-primary"><PawPrint className="size-10" /></div>
              )}
              <div className="p-4">
                <div className="flex items-center gap-2">
                  {pet.type === 'dog' ? <Dog className="size-4 text-primary" /> : <Cat className="size-4 text-primary" />}
                  <h3 className="font-extrabold text-foreground">{pet.name}</h3>
                </div>
                <p className="mt-1 text-sm text-muted-foreground">
                  {pet.type === 'dog' ? c.dog : c.cat}{pet.age ? ` · ${pet.age}` : ''}{pet.breed ? ` · ${pet.breed}` : ''}
                </p>
              </div>
            </article>
          ))}
        </div>
      )}
      <Sheet open={open} onClose={() => setOpen(false)} title={c.addPet}>
        <form onSubmit={submit} className="space-y-4">
          <Field label={c.petName} required maxLength={100} value={form.name} onChange={(event) => setForm({ ...form, name: event.target.value })} />
          <label className="block space-y-1.5 text-sm font-semibold">
            <span>{c.petType}</span>
            <select className={selectClass} value={form.type} onChange={(event) => setForm({ ...form, type: event.target.value === 'dog' ? 'dog' : 'cat' })}>
              <option value="cat">{c.cat}</option>
              <option value="dog">{c.dog}</option>
            </select>
          </label>
          <div className="grid grid-cols-2 gap-3">
            <Field label={c.age} maxLength={50} value={form.age} onChange={(event) => setForm({ ...form, age: event.target.value })} />
            <Field label={c.breed} maxLength={100} value={form.breed} onChange={(event) => setForm({ ...form, breed: event.target.value })} />
          </div>
          <label className="block space-y-1.5 text-sm font-semibold">
            <span>{c.photo}</span>
            <Input type="file" accept="image/*" className="h-auto bg-muted py-3" onChange={(event) => setPhoto(event.target.files?.[0] ?? null)} />
          </label>
          {feedback && <p role="alert" className="text-sm text-destructive">{feedback}</p>}
          <Button type="submit" className="h-11 w-full" disabled={busy}><Camera />{busy ? c.loading : c.save}</Button>
        </form>
      </Sheet>
      <span className="sr-only">{lang}</span>
    </section>
  );
}
