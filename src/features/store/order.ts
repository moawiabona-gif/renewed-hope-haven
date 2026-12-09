export type StoreOrderLine = {
  id: string;
  name_ar: string;
  name_en: string;
  price: number;
  qty: number;
};

export function storePrice(value: number | string) {
  return `${new Intl.NumberFormat('en-US').format(Number(value) || 0)} SDG`;
}

export function storeOrderMessage(input: {
  orderId: string;
  lines: StoreOrderLine[];
  total: number | string;
  fullName: string;
  phone: string;
  address: string;
  email: string;
  facebook: string;
  language: string;
}) {
  const ar = input.language === 'ar';
  const products = input.lines
    .map((line) => `- ${line.name_ar} × ${line.qty} — ${storePrice(Number(line.price) * line.qty)}`)
    .join('\n');
  return [
    ar ? 'طلب جديد من متجر Peta Pets' : 'New Peta Pets store order',
    `${ar ? 'رقم الطلب' : 'Order'}: ${input.orderId}`,
    '',
    ar ? 'المنتجات:' : 'Products:',
    products,
    `${ar ? 'الإجمالي' : 'Total'}: ${storePrice(input.total)}`,
    '',
    `${ar ? 'الاسم' : 'Name'}: ${input.fullName}`,
    `${ar ? 'واتساب' : 'WhatsApp'}: ${input.phone}`,
    `${ar ? 'العنوان' : 'Address'}: ${input.address}`,
    `${ar ? 'البريد الإلكتروني' : 'Email'}: ${input.email}`,
    `Facebook: ${input.facebook}`,
  ].join('\n');
}
