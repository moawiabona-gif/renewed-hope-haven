/* Clinic content: contact details, doctors, departments and the full service menu.
   Prices given by the clinic are exact; anything not yet agreed shows "price on booking". */

export const CLINIC = {
  name: { ar: 'بيتا بيتس', en: 'Peta Pets' },
  nameFull: { ar: 'عيادة بيتا بيتس للحيوانات الأليفة', en: 'Peta Pets Veterinary Clinic' },
  phone: '+249991518076',
  whatsapp: '249991518076',
  address: { ar: 'الخرطوم، السودان', en: 'Khartoum, Sudan' },
  hours: {
    ar: 'يومياً 10:00 صباحاً – 9:00 مساءً · الطوارئ 24 ساعة',
    en: 'Daily 10:00 AM – 9:00 PM · Emergency 24h',
  },
}

export const CATEGORIES = [
  {
    id: 'consultation',
    icon: 'stethoscope',
    accent: 'teal',
    label: { ar: 'الاستشارات', en: 'Consultations' },
    text: { ar: 'كشف ومتابعة داخل العيادة أو أونلاين', en: 'Checkups and follow-up, in clinic or online' },
  },
  {
    id: 'vaccination',
    icon: 'syringe',
    accent: 'amber',
    label: { ar: 'التطعيمات والجرعات', en: 'Vaccinations & doses' },
    text: { ar: 'تطعيمات أساسية وسنوية مع تذكير تلقائي', en: 'Core and annual vaccines with auto reminders' },
  },
  {
    id: 'medicine',
    icon: 'pill',
    accent: 'rose',
    label: { ar: 'الأدوية', en: 'Medicines' },
    text: { ar: 'اطلب الدواء ويوصلك رد العيادة على واتساب', en: 'Order medicine, the clinic replies on WhatsApp' },
  },
  {
    id: 'surgery',
    icon: 'scissors',
    accent: 'violet',
    label: { ar: 'العمليات', en: 'Surgeries' },
    text: { ar: 'تعقيم، عمليات صغرى وكبرى', en: 'Neutering, minor and major surgery' },
  },
  {
    id: 'examination',
    icon: 'scan',
    accent: 'sky',
    label: { ar: 'الفحوصات', en: 'Examinations' },
    text: { ar: 'سونار، أشعة وتحاليل دم', en: 'Ultrasound, X-ray and blood tests' },
  },
  {
    id: 'grooming',
    icon: 'sparkles',
    accent: 'teal',
    label: { ar: 'العناية والاستحمام', en: 'Grooming' },
    text: { ar: 'استحمام، قص وتنظيف', en: 'Bathing, clipping and cleaning' },
  },
  {
    id: 'emergency',
    icon: 'siren',
    accent: 'rose',
    label: { ar: 'الطوارئ', en: 'Emergency' },
    text: { ar: 'استقبال الحالات الحرجة 24 ساعة', en: 'Critical cases received 24/7' },
  },
]

export const DOCTORS = [
  {
    id: 'muawiya',
    initials: 'MA',
    accent: 'teal',
    name: { ar: 'د. معاوية محمد علي الفاضل', en: 'Dr. Muawiya Mohamed Ali Al-Fadil' },
    specialty: { ar: 'الجراحة العامة والتخدير', en: 'General surgery & anesthesia' },
    bio: {
      ar: 'يشرف على العمليات الجراحية والتعقيم وخطط التخدير الآمن للقطط والكلاب.',
      en: 'Leads surgical cases, neutering and safe anesthesia plans for cats and dogs.',
    },
    rating: 4.9,
  },
  {
    id: 'asmahan',
    initials: 'AK',
    accent: 'rose',
    name: { ar: 'د. أسمهان عبد المطلب خالد عبد المطلب', en: 'Dr. Asmahan Abdelmuti Khalid Abdelmuti' },
    specialty: { ar: 'الطب الباطني والفحوصات', en: 'Internal medicine & diagnostics' },
    bio: {
      ar: 'متخصصة في الأمراض الباطنية، تحاليل الدم ومتابعة الحالات المزمنة.',
      en: 'Specialist in internal medicine, blood work and long-term case follow-up.',
    },
    rating: 4.8,
  },
  {
    id: 'elias',
    initials: 'EM',
    accent: 'sky',
    name: { ar: 'د. إلياس بوعدي المحروي موسى', en: 'Dr. Elias Bu Adi Al-Mahrawi Musa' },
    specialty: { ar: 'الأشعة والسونار والتشخيص', en: 'Radiology, ultrasound & imaging' },
    bio: {
      ar: 'يقرأ الأشعة والسونار ويشرف على تشخيص الحمل والحالات الداخلية.',
      en: 'Reads X-rays and ultrasound, including pregnancy and internal imaging.',
    },
    rating: 4.7,
  },
  {
    id: 'manal',
    initials: 'MQ',
    accent: 'amber',
    name: { ar: 'د. منال عيدون حميدة القوط', en: 'Dr. Manal Eidoun Hamida Al-Qut' },
    specialty: { ar: 'الأمراض الجلدية والتغذية', en: 'Dermatology & nutrition' },
    bio: {
      ar: 'تتابع حساسية الجلد، الأمراض الفطرية والبراغيث وبرامج التغذية العلاجية.',
      en: 'Handles skin allergies, fungal and flea cases and therapeutic diets.',
    },
    rating: 4.9,
  },
]

export const DOCTOR_ANY = {
  id: 'any',
  initials: '+',
  accent: 'slate',
  name: { ar: 'أي طبيب متاح', en: 'Any available doctor' },
  specialty: { ar: 'العيادة تختار الأنسب لحالة حيوانك', en: 'The clinic picks the best fit for your pet' },
  rating: null,
}

const S = (o) => o

export const SERVICES = [
  /* ── Consultations ─────────────────────────────────── */
  S({
    id: 'cons-normal', cat: 'consultation', icon: 'stethoscope', accent: 'teal', price: 30000,
    name: { ar: 'استشارة عادية', en: 'Normal consultation' },
    desc: {
      ar: 'فحص سريري شامل للحيوان مع تشخيص مبدئي وخطة علاج واضحة، ويشمل تسجيل الوزن والعلامات الحيوية.',
      en: 'A full clinical examination with a preliminary diagnosis and a clear treatment plan, including weight and vital signs.',
    },
    duration: { ar: '20 – 30 دقيقة', en: '20 – 30 min' },
    place: 'clinic',
  }),
  S({
    id: 'cons-periodic', cat: 'consultation', icon: 'calendar-check', accent: 'teal', price: 80000,
    name: { ar: 'استشارة دورية', en: 'Periodic consultation' },
    desc: {
      ar: 'متابعة دورية لصحة الحيوان كل فترة محددة: قياس الوزن، فحص الجلد والفم، مراجعة الأدوية والوقاية.',
      en: 'A scheduled health follow-up: weight, skin and mouth check, medication and prevention review.',
    },
    duration: { ar: '25 دقيقة', en: '25 min' },
    place: 'clinic',
  }),
  S({
    id: 'cons-followup', cat: 'consultation', icon: 'clipboard-list', accent: 'amber', price: 130000,
    name: { ar: 'استشارة مع متابعة', en: 'Consultation with follow-up' },
    desc: {
      ar: 'كشف كامل إضافة إلى جلسة متابعة بعد أسبوع لتقييم استجابة الحيوان للعلاج وتعديل الجرعات عند الحاجة.',
      en: 'A full examination plus a follow-up session a week later to assess the response and adjust doses if needed.',
    },
    duration: { ar: 'كشف + متابعة بعد أسبوع', en: 'Exam + follow-up after one week' },
    place: 'clinic',
  }),
  S({
    id: 'cons-home', cat: 'consultation', icon: 'house', accent: 'rose', price: 200000,
    name: { ar: 'متابعة منزلية', en: 'Home follow-up' },
    desc: {
      ar: 'زيارة منزلية يقوم بها الطبيب لمتابعة الحالة داخل المنزل، مناسبة للحيوانات التي لا تتحمل التنقل أو بعد العمليات.',
      en: 'The doctor visits your home to follow the case on site — ideal for pets that cannot travel or after surgery.',
    },
    duration: { ar: '45 – 60 دقيقة', en: '45 – 60 min' },
    place: 'home',
  }),

  /* ── Vaccinations ──────────────────────────────────── */
  S({
    id: 'vax-triple', cat: 'vaccination', icon: 'syringe', accent: 'amber', price: null, intervalDays: 365,
    name: { ar: 'التطعيم الثلاثي', en: 'Triple vaccine' },
    desc: {
      ar: 'حماية من الفيروسات التنفسية والمعوية الأساسية (الهربس، الكاليسي، البانليكوبينيا في القطط / نظائرها في الكلاب).',
      en: 'Protects against the core respiratory and enteric viruses (feline herpes, calici, panleukopenia / canine equivalents).',
    },
    age: { ar: 'من عمر 6 – 8 أسابيع', en: 'From 6 – 8 weeks' },
    repeat: { ar: '3 جرعات بين كل واحدة 21 يوم، ثم جرعة سنوية', en: '3 doses 21 days apart, then annually' },
    duration: { ar: '10 دقائق', en: '10 min' },
    place: 'clinic',
  }),
  S({
    id: 'vax-quad', cat: 'vaccination', icon: 'syringe', accent: 'amber', price: null, intervalDays: 365,
    name: { ar: 'التطعيم الرباعي', en: 'Quadruple vaccine' },
    desc: {
      ar: 'تغطية أوسع تشمل الفيروسات التنفسية والمعوية مع حماية إضافية من أحد الفيروسات الشائعة في المنطقة.',
      en: 'Broader cover of respiratory and enteric viruses with extra protection against a common local strain.',
    },
    age: { ar: 'من عمر 8 أسابيع', en: 'From 8 weeks' },
    repeat: { ar: 'جرعتان بينهما 21 يوم، ثم سنوياً', en: '2 doses 21 days apart, then annually' },
    duration: { ar: '10 دقائق', en: '10 min' },
    place: 'clinic',
  }),
  S({
    id: 'vax-five', cat: 'vaccination', icon: 'syringe', accent: 'amber', price: null, intervalDays: 365,
    name: { ar: 'التطعيم الخماسي', en: 'Fivefold vaccine' },
    desc: {
      ar: 'أوسع تطعيم أساسي، يغطي خمسة مسببات مرضية شائعة ويُستخدم في المناطق ذات الانتشار العالي.',
      en: 'The broadest core vaccine, covering five common pathogens, used where exposure risk is high.',
    },
    age: { ar: 'من عمر 8 أسابيع', en: 'From 8 weeks' },
    repeat: { ar: 'جرعتان بينهما 14 – 21 يوم، ثم سنوياً', en: '2 doses 14 – 21 days apart, then annually' },
    duration: { ar: '10 دقائق', en: '10 min' },
    place: 'clinic',
  }),
  S({
    id: 'vax-rabies', cat: 'vaccination', icon: 'shield', accent: 'amber', price: null, intervalDays: 365,
    name: { ar: 'تطعيم السعار', en: 'Rabies vaccine' },
    desc: {
      ar: 'تطعيم إلزامي ضد السعار، مهم لكل حيوان يخرج من المنزل أو يتعامل مع حيوانات أخرى.',
      en: 'The mandatory rabies vaccine — essential for any pet that goes outside or meets other animals.',
    },
    age: { ar: 'من عمر 3 أشهر', en: 'From 3 months' },
    repeat: { ar: 'جرعة كل سنة', en: 'One dose every year' },
    duration: { ar: '10 دقائق', en: '10 min' },
    place: 'clinic',
  }),
  S({
    id: 'vax-deworm', cat: 'vaccination', icon: 'pill', accent: 'amber', price: null, intervalDays: 90,
    name: { ar: 'جرعة الديدان', en: 'Deworming dose' },
    desc: {
      ar: 'جرعة مضادة للديدان الداخلية، تُعطى حسب الوزن وتقيي الطبيب لحالة الجهاز الهضمي.',
      en: 'A deworming dose given by weight after the doctor assesses the digestive system.',
    },
    age: { ar: 'من عمر 3 أسابيع', en: 'From 3 weeks' },
    repeat: { ar: 'كل 3 أشهر للحيوانات البالغة، وشهرياً للصغار', en: 'Every 3 months for adults, monthly for puppies/kittens' },
    duration: { ar: '10 دقائق', en: '10 min' },
    place: 'clinic',
  }),
  S({
    id: 'vax-flea', cat: 'vaccination', icon: 'bug', accent: 'amber', price: null, intervalDays: 30,
    name: { ar: 'جرعة الوقاية من البراغيث', en: 'Flea prevention dose' },
    desc: {
      ar: 'حماية شهرية من البراغيث والقراد، على شكل أمبولة تُوضع على الجلد أو جرعة فموية حسب الحالة.',
      en: 'Monthly protection against fleas and ticks — a spot-on ampoule or an oral dose depending on the case.',
    },
    age: { ar: 'من عمر 8 أسابيع (حسب المنتج)', en: 'From 8 weeks (product dependent)' },
    repeat: { ar: 'كل شهر', en: 'Every month' },
    duration: { ar: '10 دقائق', en: '10 min' },
    place: 'clinic',
  }),
  S({
    id: 'vax-booster', cat: 'vaccination', icon: 'refresh', accent: 'amber', price: null, intervalDays: 365,
    name: { ar: 'الجرعة المنشطة', en: 'Booster dose' },
    desc: {
      ar: 'جرعة سنوية تعيد تنشيط المناعة بعد الجرعات الأساسية، ويُفحص الحيوان قبلها للتأكد من جاهزيته.',
      en: 'The annual dose that re-activates immunity after the core course, given after a quick health check.',
    },
    age: { ar: 'بعد سنة من آخر تطعيم', en: 'One year after the last vaccination' },
    repeat: { ar: 'كل سنة', en: 'Every year' },
    duration: { ar: '10 دقائق', en: '10 min' },
    place: 'clinic',
  }),

  /* ── Medicines ─────────────────────────────────────── */
  S({
    id: 'med-antibiotic', cat: 'medicine', icon: 'pill', accent: 'rose', price: 95000,
    name: { ar: 'مضادات حيوية', en: 'Antibiotic medicines' },
    desc: {
      ar: 'مضادات حيوية بيطرية للعدوى البكتيرية (التنفسية، الجلدية والبولية) بجرعات محسوبة بالوزن.',
      en: 'Veterinary antibiotics for bacterial infections (respiratory, skin, urinary), dosed by weight.',
    },
    usage: { ar: 'علاج العدوى البكتيرية', en: 'Bacterial infections' },
    dose: { ar: 'حسب الوزن ونوع المضاد — عادةً كل 12 أو 24 ساعة لمدة 5 – 7 أيام', en: 'By weight and product — usually every 12 or 24 hours for 5 – 7 days' },
  }),
  S({
    id: 'med-deworm', cat: 'medicine', icon: 'bug', accent: 'rose', price: 60000,
    name: { ar: 'أدوية الديدان', en: 'Deworming medicines' },
    desc: {
      ar: 'أقراص أو شراب لطرد الديدان الداخلية، آمنة للصغار عند حساب الجرعة بدقة.',
      en: 'Tablets or syrup to clear internal parasites, safe for young pets when dosed precisely.',
    },
    usage: { ar: 'طرد الديدان الداخلية', en: 'Internal parasite control' },
    dose: { ar: 'جرعة واحدة لكل 10 كغ، تُكرر بعد أسبوعين عند الحاجة', en: 'One dose per 10 kg, repeated after two weeks if needed' },
  }),
  S({
    id: 'med-antiinflam', cat: 'medicine', icon: 'activity', accent: 'rose', price: 85000,
    name: { ar: 'مضادات الالتهاب', en: 'Anti-inflammatory medicines' },
    desc: {
      ar: 'تخفيف الألم والالتهاب بعد العمليات أو في حالات المفاصل والعضلات، بتركيبات آمنة للقطط والكلاب.',
      en: 'Relieves pain and inflammation after surgery or in joint and muscle conditions, in cat- and dog-safe formulas.',
    },
    usage: { ar: 'الألم والالتهاب', en: 'Pain and inflammation' },
    dose: { ar: 'حسب الوزن مرة يومياً لمدة 3 – 5 أيام', en: 'By weight, once daily for 3 – 5 days' },
  }),
  S({
    id: 'med-vitamins', cat: 'medicine', icon: 'sparkles', accent: 'rose', price: 70000,
    name: { ar: 'فيتامينات ومكملات', en: 'Vitamins & supplements' },
    desc: {
      ar: 'دعم المناعة ونمو العظام والشعر، مفيدة في فترات النقاهة وبعد الأمراض.',
      en: 'Immune, bone and coat support — helpful during recovery and after illness.',
    },
    usage: { ar: 'دعم المناعة والنقاهة', en: 'Immunity and recovery support' },
    dose: { ar: 'حسب العمر والوزن — عادةً مرة يومياً مع الطعام', en: 'By age and weight — usually once daily with food' },
  }),
  S({
    id: 'med-digest', cat: 'medicine', icon: 'droplet', accent: 'rose', price: 65000,
    name: { ar: 'أدوية الإسهال والإمساك', en: 'Diarrhea & constipation medicines' },
    desc: {
      ar: 'معالجة اضطرابات الجهاز الهضمي، تعويض السوائل وتهدئة الأمعاء مع نظام غذائي مناسب.',
      en: 'Treats digestive upset, supports rehydration and soothes the gut alongside a suitable diet.',
    },
    usage: { ar: 'اضطرابات الهضم', en: 'Digestive upset' },
    dose: { ar: 'حسب الحالة — تُعطى مع الطعام أو بعد الفحص', en: 'Per case — given with food or after examination' },
  }),
  S({
    id: 'med-allergy', cat: 'medicine', icon: 'shield', accent: 'rose', price: 90000,
    name: { ar: 'أدوية الحساسية والجلد', en: 'Allergy & skin medicines' },
    desc: {
      ar: 'علاج الحكة والحساسية الجلدية، مضادات الهيستامين ومرطبات علاجية للفرو.',
      en: 'Treats itching and skin allergy — antihistamines and therapeutic coat care.',
    },
    usage: { ar: 'الحساسية والحكة', en: 'Allergy and itching' },
    dose: { ar: 'حسب الوزن — مرة أو مرتين يومياً', en: 'By weight — once or twice daily' },
  }),
  S({
    id: 'med-antifungal', cat: 'medicine', icon: 'shield', accent: 'rose', price: 80000,
    name: { ar: 'أدوية الفطريات', en: 'Antifungal medicines' },
    desc: {
      ar: 'لعلاج الالتهابات الفطرية في الجلد والأذن، مع محلول موضعي عند الحاجة.',
      en: 'For fungal infections of the skin and ear, with a topical solution where needed.',
    },
    usage: { ar: 'الالتهابات الفطرية', en: 'Fungal infections' },
    dose: { ar: 'حسب نوع الفطر — 1 – 2 مرة يومياً لمدة 2 – 4 أسابيع', en: 'By fungal type — 1 – 2 times daily for 2 – 4 weeks' },
  }),
  S({
    id: 'med-earmite', cat: 'medicine', icon: 'ear', accent: 'rose', price: 45000,
    name: { ar: 'قطرة عث الأذن', en: 'Ear mite drops' },
    desc: {
      ar: 'قطرة لعلاج عث الأذن والالتهاب المصاحب، تُنظف الأذن قبل الاستخدام.',
      en: 'Drops that clear ear mites and the inflammation they cause; clean the ear before use.',
    },
    usage: { ar: 'عث الأذن', en: 'Ear mites' },
    dose: { ar: '5 – 8 قطرات في كل أذن، يومياً لـ 7 – 10 أيام', en: '5 – 8 drops per ear daily for 7 – 10 days' },
  }),
  S({
    id: 'med-eyedrops', cat: 'medicine', icon: 'eye', accent: 'rose', price: 50000,
    name: { ar: 'قطرة العيون', en: 'Eye drops' },
    desc: {
      ar: 'قطرة مضاد حيوي أو مرطبة لالتهاب العين والقرنية، تُستخدم بعد فحص الطبيب.',
      en: 'Antibiotic or lubricating drops for eye and corneal inflammation, used after a doctor’s check.',
    },
    usage: { ar: 'التهاب العين', en: 'Eye inflammation' },
    dose: { ar: 'قطرة واحدة في كل عين 2 – 3 مرات يومياً لـ 5 أيام', en: 'One drop per eye 2 – 3 times daily for 5 days' },
  }),
  S({
    id: 'med-flea', cat: 'medicine', icon: 'bug', accent: 'rose', price: 40000,
    name: { ar: 'أمبولة البراغيث', en: 'Flea ampoules' },
    desc: {
      ar: 'أمبولة موضعية شهرية للوقاية من البراغيث والقراد — الأكثر طلباً والأقل سعراً.',
      en: 'A monthly spot-on ampoule against fleas and ticks — our most requested, lowest-priced item.',
    },
    usage: { ar: 'الوقاية من البراغيث', en: 'Flea prevention' },
    dose: { ar: 'أمبولة واحدة على الجلد بين الكتفين كل 4 أسابيع', en: 'One ampoule between the shoulder blades every 4 weeks' },
  }),
  S({
    id: 'med-shampoo', cat: 'medicine', icon: 'sparkles', accent: 'rose', price: 75000,
    name: { ar: 'شامبو طبي', en: 'Medical shampoo' },
    desc: {
      ar: 'شامبو علاجي للفطريات والحساسية والتهاب الجلد، لطيف على الفرو ولا يجففه.',
      en: 'Therapeutic shampoo for fungus, allergy and skin inflammation — gentle on the coat.',
    },
    usage: { ar: 'أمراض الجلد', en: 'Skin conditions' },
    dose: { ar: 'حمّام مرتين أسبوعياً حتى تتحسن الحالة', en: 'Two baths a week until the condition improves' },
  }),
  S({
    id: 'med-food', cat: 'medicine', icon: 'bowl', accent: 'rose', price: 120000,
    name: { ar: 'طعام جاف علاجي', en: 'Therapeutic dry food' },
    desc: {
      ar: 'أطعمة علاجية للكلى، الجهاز الهضمي أو الجلد حسب وصف الطبيب، تُصرف بكيس كامل.',
      en: 'Prescription diets for kidney, digestive or skin support — supplied as a full bag.',
    },
    usage: { ar: 'تغذية علاجية', en: 'Therapeutic diet' },
    dose: { ar: 'حسب الوزن والوصفة — راجع الطبيب قبل التبديل', en: 'By weight and prescription — ask the doctor before switching' },
  }),

  /* ── Surgeries ─────────────────────────────────────── */
  S({
    id: 'surg-neuter', cat: 'surgery', icon: 'scissors', accent: 'violet', price: null, negotiable: true,
    name: { ar: 'تعقيم الذكور', en: 'Male neutering' },
    desc: {
      ar: 'عملية بسيطة لإزالة الخصيتين تحت تخدير، تقلل السلوك العدواني والهروب وتحمي من أمراض لاحقة.',
      en: 'A short procedure under anesthesia that reduces aggression and roaming and prevents later disease.',
    },
    duration: { ar: '30 – 45 دقيقة', en: '30 – 45 min' },
    place: 'clinic',
  }),
  S({
    id: 'surg-spay', cat: 'surgery', icon: 'scissors', accent: 'violet', price: null, negotiable: true,
    name: { ar: 'تعقيم الإناث', en: 'Female spaying' },
    desc: {
      ar: 'إزالة المبيضين والرحم لمنع الحمل وحماية الأنثى من التهابات الرحم وأورامه.',
      en: 'Removal of the ovaries and uterus to prevent pregnancy and protect against uterine infection and tumours.',
    },
    duration: { ar: '45 – 75 دقيقة', en: '45 – 75 min' },
    place: 'clinic',
  }),
  S({
    id: 'surg-minor-home', cat: 'surgery', icon: 'house', accent: 'violet', price: 400000,
    name: { ar: 'عمليات صغيرة في المنزل', en: 'Small surgeries at home' },
    desc: {
      ar: 'إجراء عمليات صغيرة مثل تنظيف الجروح والخياطة في منزل العميل، بأدوات معقمة وفريق بيطري.',
      en: 'Small procedures such as wound cleaning and suturing performed at your home with sterile equipment and a vet team.',
    },
    duration: { ar: '45 – 90 دقيقة', en: '45 – 90 min' },
    place: 'home',
  }),
  S({
    id: 'surg-major', cat: 'surgery', icon: 'activity', accent: 'violet', price: null, negotiable: true,
    name: { ar: 'العمليات الكبرى', en: 'Major surgeries' },
    desc: {
      ar: 'العمليات التي تحتاج تخديراً كاملاً ومتابعة بعد العملية. السعر يُتفق عليه مباشرة مع الطبيب حسب الحالة.',
      en: 'Procedures needing full anesthesia and post-operative care. The price is agreed directly with the doctor based on the case.',
    },
    duration: { ar: 'حسب الحالة', en: 'Case dependent' },
    place: 'clinic',
  }),
  S({
    id: 'surg-tumor', cat: 'surgery', icon: 'scissors', accent: 'violet', price: null, negotiable: true,
    name: { ar: 'عملية إزالة الأورام', en: 'Tumor removal surgery' },
    desc: {
      ar: 'استئصال الكتل والأورام مع إرسال العينة للفحص عند الحاجة، تحت تخدير كامل.',
      en: 'Removal of masses and tumours with biopsy where needed, under full anesthesia.',
    },
    duration: { ar: '45 – 120 دقيقة', en: '45 – 120 min' },
    place: 'clinic',
  }),
  S({
    id: 'surg-hernia', cat: 'surgery', icon: 'scissors', accent: 'violet', price: null, negotiable: true,
    name: { ar: 'عملية الفتق', en: 'Hernia surgery' },
    desc: {
      ar: 'إصلاح الفتق السري أو الإربي وإعادة الأنسجة لمكانها مع تثبيت الجدار العضلي.',
      en: 'Repairs umbilical or inguinal hernias, returning tissue and reinforcing the muscle wall.',
    },
    duration: { ar: '40 – 90 دقيقة', en: '40 – 90 min' },
    place: 'clinic',
  }),
  S({
    id: 'surg-bone', cat: 'surgery', icon: 'bone', accent: 'violet', price: null, negotiable: true,
    name: { ar: 'عملية كسر العظام', en: 'Bone fracture surgery' },
    desc: {
      ar: 'تثبيت الكسور بالمسامير أو الصفائح بعد الأشعة، مع خطة راحة وتأهيل بعد العملية.',
      en: 'Fracture fixation with pins or plates after X-ray, plus a rest and rehabilitation plan.',
    },
    duration: { ar: '1 – 3 ساعات', en: '1 – 3 hours' },
    place: 'clinic',
  }),
  S({
    id: 'surg-eye', cat: 'surgery', icon: 'eye', accent: 'violet', price: null, negotiable: true,
    name: { ar: 'عمليات العيون', en: 'Eye surgery' },
    desc: {
      ar: 'معالجة تدلي الجفن الثالث، تقرحات القرنية والانسداد الدمعي، وقد تشمل إزالة العين في الحالات المتقدمة.',
      en: 'Treats cherry eye, corneal ulcers and tear-duct blockage, and may include enucleation in advanced cases.',
    },
    duration: { ar: '40 – 90 دقيقة', en: '40 – 90 min' },
    place: 'clinic',
  }),
  S({
    id: 'surg-dental', cat: 'surgery', icon: 'tooth', accent: 'violet', price: null, negotiable: true,
    name: { ar: 'تنظيف الأسنان وخلع الضرس', en: 'Dental cleaning & tooth extraction' },
    desc: {
      ar: 'إزالة الجير والالتهاب اللثوي وخلع الأسنان التالفة تحت تخدير، مع نصائح للعناية بعد الجلسة.',
      en: 'Scaling, gum treatment and extraction of damaged teeth under anesthesia, with aftercare advice.',
    },
    duration: { ar: '45 – 90 دقيقة', en: '45 – 90 min' },
    place: 'clinic',
  }),
  S({
    id: 'surg-cesarean', cat: 'surgery', icon: 'heart', accent: 'violet', price: null, negotiable: true,
    name: { ar: 'عملية قيصرية / ولادة', en: 'Cesarean section' },
    desc: {
      ar: 'ولادة قيصرية للحالات المتعسرة، مع رعاية الأم والمولود بعد العملية.',
      en: 'A cesarean for difficult births, with aftercare for the mother and newborns.',
    },
    duration: { ar: '1 – 2 ساعة', en: '1 – 2 hours' },
    place: 'clinic',
  }),
  S({
    id: 'surg-ear', cat: 'surgery', icon: 'ear', accent: 'violet', price: null, negotiable: true,
    name: { ar: 'عمليات الأذن', en: 'Ear surgery' },
    desc: {
      ar: 'فتح وتنظيف الأذن في حالات الالتهاب المزمن أو الأورام، بعد فحص وتصوير.',
      en: 'Opening and cleaning the ear in chronic infection or tumour cases, after examination and imaging.',
    },
    duration: { ar: '40 – 90 دقيقة', en: '40 – 90 min' },
    place: 'clinic',
  }),
  S({
    id: 'surg-abscess', cat: 'surgery', icon: 'scissors', accent: 'violet', price: null, negotiable: true,
    name: { ar: 'الخراجات والجروح العميقة', en: 'Abscess & deep wound surgery' },
    desc: {
      ar: 'فتح الخراج وتجفيفه وتنظيف الجروح العميقة مع وضع أنبوب تصريف وعلاج بالمضاد الحيوي.',
      en: 'Opens and drains the abscess and cleans deep wounds, with a drain and antibiotic cover.',
    },
    duration: { ar: '30 – 60 دقيقة', en: '30 – 60 min' },
    place: 'clinic',
  }),
  S({
    id: 'surg-undescended', cat: 'surgery', icon: 'scissors', accent: 'violet', price: null, negotiable: true,
    name: { ar: 'عملية الخصية المعلقة', en: 'Undescended testicle surgery' },
    desc: {
      ar: 'استخراج الخصية المعلقة من البطن أو القناة الإربية لمنع مضاعفاتها وأورامها لاحقاً.',
      en: 'Removes the retained testicle from the abdomen or inguinal canal to prevent later complications.',
    },
    duration: { ar: '45 – 90 دقيقة', en: '45 – 90 min' },
    place: 'clinic',
  }),

  /* ── Examinations ──────────────────────────────────── */
  S({
    id: 'exam-general', cat: 'examination', icon: 'stethoscope', accent: 'sky', price: null,
    name: { ar: 'فحص عام', en: 'General examination' },
    desc: {
      ar: 'فحص كامل من الرأس للذيل: القلب والصدر، البطن، الجلد، الأسنان والعيون، مع تقرير مكتوب.',
      en: 'A nose-to-tail examination — heart and chest, abdomen, skin, teeth and eyes — with a written report.',
    },
    duration: { ar: '20 دقيقة', en: '20 min' },
    place: 'clinic',
  }),
  S({
    id: 'exam-ultrasound', cat: 'examination', icon: 'scan', accent: 'sky', price: null,
    name: { ar: 'فحص السونار / الأمواج', en: 'Ultrasound / sonar examination' },
    desc: {
      ar: 'تصوير داخلي للأعضاء والكبد والكلى والرحم، دون ألم، ويشمل تقريراً بالصور.',
      en: 'Non-invasive imaging of the organs, liver, kidneys and uterus, including an image report.',
    },
    duration: { ar: '20 – 30 دقيقة', en: '20 – 30 min' },
    place: 'clinic',
  }),
  S({
    id: 'exam-xray', cat: 'examination', icon: 'scan', accent: 'sky', price: null,
    name: { ar: 'فحص الأشعة السينية', en: 'X-ray examination' },
    desc: {
      ar: 'أشعة للصدر والعظام والبطن لتشخيص الكسور والأجسام الغريبة ومشاكل الرئة.',
      en: 'Chest, bone and abdominal X-rays for fractures, foreign bodies and lung problems.',
    },
    duration: { ar: '20 دقيقة', en: '20 min' },
    place: 'clinic',
  }),
  S({
    id: 'exam-cbc', cat: 'examination', icon: 'droplet', accent: 'sky', price: null,
    name: { ar: 'تحليل دم كامل (CBC)', en: 'Complete blood test (CBC)' },
    desc: {
      ar: 'صورة دم كاملة تكشف الأنيميا والعدوى ومشاكل المناعة، والنتيجة مع تفسير الطبيب.',
      en: 'A full blood count revealing anemia, infection and immune issues, explained by the doctor.',
    },
    duration: { ar: '15 دقيقة + النتيجة', en: '15 min + results' },
    place: 'clinic',
  }),
  S({
    id: 'exam-liver', cat: 'examination', icon: 'activity', accent: 'sky', price: null,
    name: { ar: 'وظائف الكبد والكلى', en: 'Liver & kidney function test' },
    desc: {
      ar: 'تحليل كيمياء الدم لتقييم الكبد والكلى، ضروري قبل التخدير وفي الحالات المزمنة.',
      en: 'Blood chemistry assessing liver and kidneys — required before anesthesia and in chronic cases.',
    },
    duration: { ar: '15 دقيقة + النتيجة', en: '15 min + results' },
    place: 'clinic',
  }),
  S({
    id: 'exam-stool-urine', cat: 'examination', icon: 'flask', accent: 'sky', price: null,
    name: { ar: 'تحليل البراز والبول', en: 'Stool & urine test' },
    desc: {
      ar: 'كشف الديدان والطفيليات في البراز، وفحص البول للالتهابات والسكر والكلى.',
      en: 'Detects worms and parasites in stool, and checks urine for infection, sugar and kidney health.',
    },
    duration: { ar: '15 – 20 دقيقة', en: '15 – 20 min' },
    place: 'clinic',
  }),
  S({
    id: 'exam-skin', cat: 'examination', icon: 'shield', accent: 'sky', price: null,
    name: { ar: 'فحص الجلد والفطريات', en: 'Skin & fungal examination' },
    desc: {
      ar: 'مسح جلدي ومصباح وود لتحديد الفطريات والطفيليات المسببة للحكة وتساقط الشعر.',
      en: 'Skin scrapes and Wood’s lamp to identify the fungi and parasites behind itching and hair loss.',
    },
    duration: { ar: '20 – 30 دقيقة', en: '20 – 30 min' },
    place: 'clinic',
  }),
  S({
    id: 'exam-dental', cat: 'examination', icon: 'tooth', accent: 'sky', price: null,
    name: { ar: 'فحص الأسنان والفم', en: 'Dental & mouth examination' },
    desc: {
      ar: 'تقييم الجير واللثة والأسنان المكسورة والتهابات الفم، مع توصية بخطة تنظيف.',
      en: 'Assesses tartar, gums, broken teeth and mouth inflammation, with a cleaning plan.',
    },
    duration: { ar: '15 – 20 دقيقة', en: '15 – 20 min' },
    place: 'clinic',
  }),
  S({
    id: 'exam-pregnancy', cat: 'examination', icon: 'heart', accent: 'sky', price: null,
    name: { ar: 'سونار الحمل', en: 'Pregnancy ultrasound' },
    desc: {
      ar: 'تأكيد الحمل وتحديد عدد الأجنة وعمرها المتوقع، مع نصائح للرعاية قبل الولادة.',
      en: 'Confirms pregnancy, counts the fetuses and estimates age, with pre-birth care advice.',
    },
    duration: { ar: '20 دقيقة', en: '20 min' },
    place: 'clinic',
  }),
  S({
    id: 'exam-prevax', cat: 'examination', icon: 'shield', accent: 'sky', price: null,
    name: { ar: 'فحص ما قبل التطعيم', en: 'Pre-vaccination checkup' },
    desc: {
      ar: 'فحص سريع للتأكد أن الحيوان سليم وقادر على أخذ التطعيم، ويُجرى في نفس الزيارة.',
      en: 'A quick check that your pet is healthy enough for the vaccine, done in the same visit.',
    },
    duration: { ar: '10 – 15 دقيقة', en: '10 – 15 min' },
    place: 'clinic',
  }),

  /* ── Grooming ──────────────────────────────────────── */
  S({
    id: 'groom-full', cat: 'grooming', icon: 'sparkles', accent: 'teal', price: null,
    name: { ar: 'عناية كاملة', en: 'Full grooming' },
    desc: {
      ar: 'استحمام، تجفيف، تمشيط وقص الفرو، تقليم الأظافر وتنظيف الأذنين — مع فحص جلدي سريع.',
      en: 'Bath, dry, brush and clip, nail trim and ear cleaning — with a quick skin check.',
    },
    duration: { ar: '60 – 90 دقيقة', en: '60 – 90 min' },
    place: 'clinic',
  }),
  S({
    id: 'groom-bath', cat: 'grooming', icon: 'droplet', accent: 'teal', price: null,
    name: { ar: 'استحمام وتجفيف', en: 'Bath & dry' },
    desc: {
      ar: 'حمّام بشامبو مناسب لنوع الفرو مع تجفيف كامل وتمشيط خفيف.',
      en: 'A bath with a shampoo suited to the coat, full drying and light brushing.',
    },
    duration: { ar: '30 – 45 دقيقة', en: '30 – 45 min' },
    place: 'clinic',
  }),
  S({
    id: 'groom-nails', cat: 'grooming', icon: 'scissors', accent: 'teal', price: null,
    name: { ar: 'أظافر وتنظيف الأذن', en: 'Nails & ear cleaning' },
    desc: {
      ar: 'تقليم الأظافر وتنظيف الأذن من الإفرازات والشعر الزائد.',
      en: 'Nail trimming and ear cleaning to remove wax and excess hair.',
    },
    duration: { ar: '15 – 20 دقيقة', en: '15 – 20 min' },
    place: 'clinic',
  }),
  S({
    id: 'groom-medicated', cat: 'grooming', icon: 'shield', accent: 'teal', price: null,
    name: { ar: 'حمّام علاجي', en: 'Medicated bath' },
    desc: {
      ar: 'حمّام بشامبو طبي لحالات الفطريات والحساسية، بوصفة الطبيب ومتابعة التحسن.',
      en: 'A therapeutic bath for fungal and allergy cases, prescribed by the doctor with progress follow-up.',
    },
    duration: { ar: '40 دقيقة', en: '40 min' },
    place: 'clinic',
  }),

  /* ── Emergency ─────────────────────────────────────── */
  S({
    id: 'emg-24', cat: 'emergency', icon: 'siren', accent: 'rose', price: null,
    name: { ar: 'استشارة طوارئ 24 ساعة', en: '24-hour emergency consultation' },
    desc: {
      ar: 'استقبال فوري للحالات الحرجة: النزيف، صعوبة التنفس، التسمم، الحوادث والولادة المتعسرة.',
      en: 'Immediate reception for critical cases: bleeding, breathing difficulty, poisoning, accidents and difficult births.',
    },
    duration: { ar: 'حسب الحالة', en: 'Case dependent' },
    place: 'clinic',
  }),
  S({
    id: 'emg-home', cat: 'emergency', icon: 'house', accent: 'rose', price: null,
    name: { ar: 'طوارئ منزلية', en: 'Home emergency visit' },
    desc: {
      ar: 'خروج طبيب للحالة الحرجة داخل المنزل بأدوات الإسعاف الأولي، حسب توفر الفريق.',
      en: 'A doctor comes to your home with first-aid equipment for a critical case, subject to team availability.',
    },
    duration: { ar: 'حسب الحالة', en: 'Case dependent' },
    place: 'home',
  }),
]

export const SERVICE_BY_ID = Object.fromEntries(SERVICES.map((s) => [s.id, s]))
export const DOCTOR_BY_ID = Object.fromEntries([...DOCTORS, DOCTOR_ANY].map((d) => [d.id, d]))
export const CATEGORY_BY_ID = Object.fromEntries(CATEGORIES.map((c) => [c.id, c]))

export const servicesByCat = (cat) => SERVICES.filter((s) => s.cat === cat)
