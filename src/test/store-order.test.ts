import { describe, expect, it } from 'vitest';
import { storeOrderMessage, storePrice } from '@/features/store/order';

describe('Store order handoff', () => {
  it('formats totals with comma-separated SDG amounts', () => {
    expect(storePrice(160000)).toBe('160,000 SDG');
  });
  it('includes selected products, total, and all customer details in WhatsApp', () => {
    const message = storeOrderMessage({
      orderId: 'order-123',
      lines: [{ id: 'large-cage', name_ar: 'قفص كبير', name_en: 'Large Cage', price: 80000, qty: 2 }],
      total: 160000,
      fullName: 'Mona Ali',
      phone: '+249912345678',
      address: 'Khartoum, Sudan',
      email: 'mona@example.com',
      facebook: 'https://facebook.com/mona.ali',
      language: 'en',
    });
    expect(message).toContain('order-123');
    expect(message).toContain('قفص كبير × 2');
    expect(message).toContain('160,000 SDG');
    expect(message).toContain('Mona Ali');
    expect(message).toContain('+249912345678');
    expect(message).toContain('Khartoum, Sudan');
    expect(message).toContain('mona@example.com');
    expect(message).toContain('https://facebook.com/mona.ali');
  });
});
