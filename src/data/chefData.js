// ملف البيانات الشخصية والمهنية للشيف العمومي عمرو أحمد مراد
// يضم صور البورتريه الرسمية، الوجهات السياحية، الخبرات الفندقية، وبيانات التواصل المباشر

// مسارات صور البورتريه الرسمية للشيف عمرو أحمد مراد
const base = import.meta.env.BASE_URL;

export const chefPortraits = {
  // صورة الشيف بالزي الأسود الرسمي في المطبخ - تُستخدم في الواجهة الرئيسية
  heroBlackUniform: `${base}images/WhatsApp Image 2026-12-08 at 9.37.07 AM.jpeg`,
  // صورة الشيف بالزي الأبيض الرسمي أثناء الاستراحة الفندقية - تُستخدم في قسم النبذة والفلسفة
  aboutWhiteUniform: `${base}images/WhatsApp Image 2026-12-08 at 10.27.40 AM.jpeg`,
  // صورة الشيف الاحتفالية في منتجع جولدن بيتش الغردقة بشعار Worldchefs - تُستخدم في قسم المسيرة المهنية
  journeyResortPortrait: `${base}images/WhatsApp Image 2026-12-08 at 9.39.16 AM.jpeg`,
};

// بيانات التواصل المباشر الرسمية (بدون أي نماذج حجز أو متجر إلكتروني)
export const contactInfo = {
  phones: [
    {
      display: '+20 100 687 5359',
      raw: '+201006875359',
      whatsappUrl: 'https://wa.me/201006875359',
      telUrl: 'tel:+201006875359',
    },
    {
      display: '+20 122 646 2650',
      raw: '+201226462650',
      whatsappUrl: 'https://wa.me/201226462650',
      telUrl: 'tel:+201226462650',
    },
  ],
  email: 'amr.mourad53@gmail.com',
  facebook: 'https://www.facebook.com/amr.mourad.79',
};

// قائمة الوجهات والمحطات المهنية البارزة على مدار أكثر من ٢٤ عاماً من الخبرة
export const careerDestinations = [
  {
    id: 'hurghada',
    period: { ar: 'القيادة التنفيذية الحالية', en: 'Executive Leadership' },
    city: { ar: 'الغردقة', en: 'Hurghada' },
    property: { ar: 'منتجع جولدن بيتش ريزورت', en: 'Golden Beach Resort' },
    role: { ar: 'شيف عمومي تنفيذي', en: 'Executive Chef' },
    description: {
      ar: 'قيادة المنظومة الغذائية الكاملة في منتجع جولدن بيتش الغردقة، وتطوير قوائم المطاعم المتخصصة والبوفيهات العالمية وفق أعلى معايير الضيافة الدولية وسلامة الغذاء.',
      en: 'Spearheading all culinary operations at Golden Beach Resort Hurghada, crafting international buffets, specialty à la carte menus, and maintaining five-star hospitality & HACCP standards.',
    },
    highlight: true,
  },
  {
    id: 'sharm',
    period: { ar: 'خبرة فنادق البحر الأحمر', en: 'Red Sea Hospitality' },
    city: { ar: 'شرم الشيخ', en: 'Sharm El Sheikh' },
    property: { ar: 'فندق غزالة بيتش هوتيل', en: 'Ghazala Beach Hotel' },
    role: { ar: 'قيادة المطابخ العالمية والإيطالية', en: 'Culinary & Kitchen Leadership' },
    description: {
      ar: 'إدارة وتشغيل المطابخ الرئيسية والمطاعم الإيطالية والغربية في فندق غزالة بيتش بشرم الشيخ، مع تقديم تجربة طعام رفيعة لضيوف السياحة العالمية.',
      en: 'Directed main kitchens and Italian & Western dining venues at Ghazala Beach Hotel in Sharm El Sheikh, delivering refined gastronomic experiences for international resort guests.',
    },
    highlight: true,
  },
  {
    id: 'dahab',
    period: { ar: 'الضيافة الشاطئية الراقية', en: 'Coastal Gastronomy' },
    city: { ar: 'دهب', en: 'Dahab' },
    property: { ar: 'منتجعات وفنادق دهب السياحية', en: 'Prestigious Dahab Resorts' },
    role: { ar: 'شيف أول ومطور قوائم طعام', en: 'Senior Chef & Menu Architect' },
    description: {
      ar: 'الجمع بين المأكولات البحرية الطازجة للبحر الأحمر والنكهات المتوسطية والشرقية الأصيلة في أجواء ضيافة سياحية متميزة.',
      en: 'Blending fresh Red Sea seafood with authentic Mediterranean and Oriental flavors across boutique beachfront resorts and international hospitality destinations.',
    },
    highlight: false,
  },
  {
    id: 'cairo',
    period: { ar: 'الأساس الأكاديمي والانطلاقة', en: 'Academic Foundation & Heritage' },
    city: { ar: 'القاهرة', en: 'Cairo' },
    property: { ar: 'المعهد العالي للسياحة والفنادق وفنادق القاهرة الكبرى', en: 'Higher Institute of Tourism & Hotels & Cairo Hotels' },
    role: { ar: 'بكالوريوس السياحة والفنادق وبدايات الاحتراف', en: 'Bachelor’s Degree & Fine Dining Foundations' },
    description: {
      ar: 'التخرج من المعهد العالي للسياحة والفنادق وبناء القاعدة العلمية والعملية في أرقى فنادق العاصمة القاهرة قبل الانطلاق نحو المنتجعات الدولية.',
      en: 'Graduated with a Bachelor’s Degree from the Higher Institute of Tourism and Hotels and honed classical culinary discipline in prestigious Cairo hotels.',
    },
    highlight: false,
  },
];

// قائمة التخصصات المطبخية الأربعة الرئيسية للشيف عمرو أحمد مراد
export const culinarySpecialties = [
  {
    id: 'international',
    title: { ar: 'المطبخ العالمي', en: 'International Cuisine' },
    subtitle: {
      ar: 'تشكيلة عالمية متوازنة تجمع بين المعايير الفندقية الخمس نجوم والعرض الراقي.',
      en: 'Five-star global gastronomy uniting refined presentation with luxury resort standards.',
    },
  },
  {
    id: 'italian',
    title: { ar: 'المطبخ الإيطالي', en: 'Italian Cuisine' },
    subtitle: {
      ar: 'الباستا الطازجة المصنوعة يدوياً، بيتزا فرن الحطب، والوصفات الإيطالية الأصيلة.',
      en: 'Handcrafted fresh pasta, wood-fired Neapolitan pizza, and authentic regional classics.',
    },
  },
  {
    id: 'oriental',
    title: { ar: 'المطبخ الشرقي', en: 'Oriental Cuisine' },
    subtitle: {
      ar: 'نكهات الشرق الأوسط الأصيلة والتوابل العربية العريقة بلمسة تقديم فندقية معاصرة.',
      en: 'Rich Middle Eastern heritage and aromatic spices elevated with modern fine-dining plating.',
    },
  },
  {
    id: 'western',
    title: { ar: 'المطبخ الغربي', en: 'Western Cuisine' },
    subtitle: {
      ar: 'تقنيات الطهي الكلاسيكية الأوروبية، المشويات الفاخرة، والصلصات الفرنسية المتقنة.',
      en: 'Classical European techniques, premium roasted cuts, and precision reduction sauces.',
    },
  },
];
