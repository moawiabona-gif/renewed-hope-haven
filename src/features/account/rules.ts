import { z } from 'zod';
export const petSchema = z.object({ name:z.string().trim().min(1).max(100), type:z.enum(['cat','dog']), age:z.string().max(50), breed:z.string().max(100) });
export const vaccinationSchema = z.object({ pet_id:z.uuid(), vaccination_type:z.enum(['deworming','triple']), date:z.iso.date(), next_date:z.iso.date() }).refine(v=>v.next_date>v.date);
export const orderSchema = z.object({ full_name:z.string().trim().min(2).max(150), whatsapp_number:z.string().regex(/^\+?[0-9 ()-]{9,24}$/), address:z.string().trim().min(5).max(1000), email:z.email(), facebook_profile:z.url().refine(v=>/^https:\/\/(www\.)?(facebook\.com|fb\.com)\/.+/.test(v)) });
export function reminderText(lang:string,type:string,pet:string,date:string) {
 return lang==='ar' ? `${type==='deworming'?'تذكير: جرعة الديدان لقطتك':'تذكير: التطعيم الثلاثي لحيوانك'} ${pet} بعد 7 أيام يوم ${date}.` : `Reminder: ${type==='deworming'?'Deworming dose':'Triple Vaccine'} for your pet ${pet} is in 7 days on ${date}.`;
}
export function isReminderDay(due:string,today:string) { return (Date.parse(due+'T00:00:00Z')-Date.parse(today+'T00:00:00Z'))/86400000===7; }
