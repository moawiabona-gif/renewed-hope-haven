import { describe, expect, it } from 'vitest';
import { isReminderDay, orderSchema, petSchema, reminderText, vaccinationSchema } from '@/features/account/rules';

describe('Account and reminder rules', () => {
  it('writes the exact Arabic deworming reminder', () => {
    expect(reminderText('ar', 'deworming', 'سيمبا', '2026-12-16')).toBe('تذكير: جرعة الديدان لقطتك سيمبا بعد 7 أيام يوم 2026-12-16.');
  });
  it('writes the exact English deworming reminder', () => {
    expect(reminderText('en', 'deworming', 'Simba', '2026-12-16')).toBe('Reminder: Deworming dose for your pet Simba is in 7 days on 2026-12-16.');
  });
  it('writes the exact Arabic triple-vaccine reminder', () => {
    expect(reminderText('ar', 'triple', 'سيمبا', '2026-12-16')).toBe('تذكير: التطعيم الثلاثي لحيوانك سيمبا بعد 7 أيام يوم 2026-12-16.');
  });
  it('writes the exact English triple-vaccine reminder', () => {
    expect(reminderText('en', 'triple', 'Simba', '2026-12-16')).toBe('Reminder: Triple Vaccine for your pet Simba is in 7 days on 2026-12-16.');
  });
  it('creates a reminder only exactly seven days before the due date', () => {
    expect(isReminderDay('2026-12-16', '2026-12-09')).toBe(true);
    expect(isReminderDay('2026-12-16', '2026-12-08')).toBe(false);
    expect(isReminderDay('2026-12-16', '2026-12-10')).toBe(false);
  });
  it('allows only cat and dog profiles', () => {
    expect(petSchema.safeParse({ name: 'Simba', type: 'cat', age: '2', breed: '' }).success).toBe(true);
    expect(petSchema.safeParse({ name: 'Coco', type: 'dog', age: '3', breed: '' }).success).toBe(true);
    expect(petSchema.safeParse({ name: 'Birdy', type: 'bird', age: '', breed: '' }).success).toBe(false);
  });
  it('requires a next vaccination date after the given date', () => {
    const value = { pet_id: crypto.randomUUID(), vaccination_type: 'triple', date: '2026-12-01', next_date: '2026-12-08' };
    expect(vaccinationSchema.safeParse(value).success).toBe(true);
    expect(vaccinationSchema.safeParse({ ...value, next_date: '2026-12-01' }).success).toBe(false);
  });
  it('requires every customer detail on a store order', () => {
    const value = { full_name: 'Mona Ali', whatsapp_number: '+249912345678', address: 'Khartoum, Sudan', email: 'mona@example.com', facebook_profile: 'https://facebook.com/mona.ali' };
    expect(orderSchema.safeParse(value).success).toBe(true);
    expect(orderSchema.safeParse({ ...value, facebook_profile: '' }).success).toBe(false);
  });
});
