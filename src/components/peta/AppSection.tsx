import { Bell, CalendarCheck, Download, MessageCircle, Pill, Smartphone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useI18n } from "@/i18n";
import { CLINIC_WHATSAPP } from "@/utils/booking";
import portrait from "@/assets/dr-muawiya-portrait.png.asset.json";

const copy = {
  label: { en: "OUR APP", ar: "تطبيقنا" },
  doctor: { en: "Dr. Muawiya Mohamed Ali Al-Fadil", ar: "د. معاوية محمد علي الفاضل" },
  description: {
    en: "Pet care in Sudan, wherever you are. Book veterinary visits, keep track of vaccinations, and order your pet’s medicines with Beta Pets.",
    ar: "رعاية حيوانك الأليف في السودان أينما كنت. احجز الزيارات البيطرية، وتابع التطعيمات، واطلب الأدوية مع تطبيق بيتا بيتس.",
  },
  download: { en: "Download app", ar: "تحميل التطبيق" },
  pending: { en: "Download link not yet available", ar: "رابط التحميل غير متاح بعد" },
  contact: { en: "Contact the clinic", ar: "تواصل مع العيادة" },
  message: { en: "Hello, I’d like to know more about the Beta Pets app.", ar: "مرحباً، أود معرفة المزيد عن تطبيق بيتا بيتس." },
  logoAlt: {
    en: "Dr. Muawiya Mohamed Ali Al-Fadil, founder of the Beta Pets app",
    ar: "د. معاوية محمد علي الفاضل، مؤسس تطبيق بيتا بيتس",
  },
};

const features = [
  { icon: CalendarCheck, text: { en: "Veterinary appointments", ar: "حجز المواعيد البيطرية" } },
  { icon: Bell, text: { en: "Vaccination reminders", ar: "تذكيرات التطعيمات" } },
  { icon: Pill, text: { en: "Pet medicine orders", ar: "طلب أدوية الحيوانات" } },
];

export default function AppSection() {
  const { pick } = useI18n();

  return (
    <section aria-labelledby="beta-pets-title" className="mt-6 border-y border-primary/25 py-6 md:py-8 text-foreground tracking-normal">
      <div className="flex items-center gap-2 text-primary text-xs font-bold">
        <Smartphone className="size-4" aria-hidden="true" />
        <span>{pick(copy.label)}</span>
      </div>
      <div className="mt-4 flex items-start gap-4">
        <img
          src={portrait.url}
          alt={pick(copy.logoAlt)}
          width={720}
          height={720}
          className="size-[60px] md:size-[76px] shrink-0 rounded-full object-cover border border-white/12 ring-2 ring-primary/50 shadow-[0_12px_30px_-14px_rgba(0,0,0,0.95)]"
        />
        <div className="min-w-0">
          <h2 id="beta-pets-title" className="text-2xl md:text-3xl font-extrabold leading-tight" dir="ltr">Beta Pets</h2>
          <p className="mt-1 text-xs md:text-sm text-primary leading-relaxed">{pick(copy.doctor)}</p>
        </div>
      </div>
      <p className="mt-4 max-w-2xl text-sm text-muted-foreground leading-relaxed">{pick(copy.description)}</p>
      <ul className="mt-5 grid gap-3 sm:grid-cols-3">
        {features.map(({ icon: Icon, text }) => (
          <li key={text.en} className="flex items-center gap-2.5 text-xs md:text-sm font-semibold leading-relaxed min-w-0">
            <Icon className="size-4 shrink-0 text-primary" aria-hidden="true" />
            <span>{pick(text)}</span>
          </li>
        ))}
      </ul>
      <div className="mt-6 flex flex-col sm:flex-row gap-3 sm:items-start">
        <div>
          <Button disabled size="lg" className="w-full sm:w-auto font-bold" aria-describedby="app-download-status">
            <Download aria-hidden="true" />
            {pick(copy.download)}
          </Button>
          <p id="app-download-status" className="mt-2 text-xs text-muted-foreground">{pick(copy.pending)}</p>
        </div>
        <Button asChild variant="outline" size="lg" className="font-bold border-primary/35 text-primary">
          <a href={`https://wa.me/${CLINIC_WHATSAPP}?text=${encodeURIComponent(pick(copy.message))}`} target="_blank" rel="noopener noreferrer">
            <MessageCircle aria-hidden="true" />
            {pick(copy.contact)}
          </a>
        </Button>
      </div>
    </section>
  );
}