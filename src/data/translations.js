// ملف الترجمة الشامل ثنائي اللغة (العربية والإنجليزية)
// يحتوي على جميع النصوص الظاهرة في الواجهة لتبديل اللغة بسلاسة مع دعم كامل لاتجاه RTL و LTR

export const translations = {
  ar: {
    // شريط التنقل العلوي
    nav: {
      brandName: 'عمرو مراد',
      brandRole: 'مساعد شيف عمومي',
      links: [
        { id: 'hero', label: 'الرئيسية' },
        { id: 'about', label: 'عن الشيف' },
        { id: 'journey', label: 'المسيرة المهنية' },
        { id: 'dishes', label: 'الأطباق المميزة' },
        { id: 'contact', label: 'التواصل' },
      ],
      langButton: 'EN',
      langAria: 'التبديل إلى اللغة الإنجليزية',
    },

    // قسم الواجهة الرئيسية (Hero Section)
    hero: {
      badge: 'أكثر من ٢٤ عاماً من الخبرة الفندقية',
      eyebrow: 'ملف الأعمال الرسمي • القيادة التنفيذية لفنون الطهي',
      name: 'الشيف عمرو أحمد مراد',
      title: 'مساعد شيف عمومي | أكثر من ٢٤ عاماً من التميز في فنون الطهي',
      bio: 'أكثر من عقدين من القيادة الفندقية وصناعة التجارب الذوقية الرفيعة في كبرى الفنادق والمنتجعات السياحية، بجمع متقن بين المطبخ العالمي والإيطالي والشرقي والغربي.',
      ctaPrimary: 'استكشف الأطباق المميزة',
      ctaSecondary: 'تواصل مع الشيف',
      stats: [
        { value: '+24', label: 'عاماً من الخبرة' },
        { value: '4', label: 'مطابخ عالمية متخصصة' },
        { value: '4', label: 'وجهات سياحية كبرى' },
      ],
      portraitCaption: 'الشيف التنفيذي عمرو أحمد مراد',
    },

    // قسم نبذة عن الشيف وفلسفته (About & Philosophy)
    about: {
      sectionTag: 'نبذة عن الشيف وفلسفته',
      heading: 'انضباط أكاديمي وشغف يصنع معايير الضيافة الفاخرة',
      lead: 'يمتلك الشيف عمرو أحمد مراد مسيرة احترافية تمتد لأكثر من ٢٤ عاماً في إدارة وقيادة المطابخ التنفيذية لأرقى الفنادق والمنتجعات السياحية في مصر.',
      paragraph:
        'تخرّج الشيف عمرو حاملاً درجة البكالوريوس من المعهد العالي للسياحة والفنادق، ليجمع بين التأسيس العلمي المتين في علوم الضيافة وإدارة المطابخ، والخبرة الميدانية الواسعة في تقديم أطباق تجمع بين أصالة النكهات ودقة العرض الفندقي العالمي.',
      educationTitle: 'المؤهل الأكاديمي',
      educationValue: 'بكالوريوس المعهد العالي للسياحة والفنادق',
      philosophyTitle: 'فلسفة الطهي',
      philosophyQuote:
        '«الطهي الفندقي الرفيع يبدأ باحترام المكونات الطازجة، وينضج بالانضباط والعمل الجماعي، ليصل إلى الضيف كذكرى لا تُنسى على المائدة.»',
      specialtiesHeading: 'التخصصات المطبخية',
      portraitBadge: 'عضو رابطة الطهاة العالمية Worldchefs',
    },

    // قسم المسيرة المهنية والوجهات (Career Journey & Destinations)
    journey: {
      sectionTag: 'المسيرة المهنية والوجهات',
      heading: 'محطات من التميز عبر أبرز الوجهات السياحية المصرية',
      subheading:
        'رحلة مهنية حافلة بالقيادة والإبداع المطبخي بين الغردقة، شرم الشيخ، دهب، والقاهرة، شملت إدارة مطابخ منتجعات كبرى أبرزها منتجع جولدن بيتش وفندق غزالة بيتش.',
      featuredLabel: 'محطة بارزة',
      resortBadge: 'منتجع جولدن بيتش الغردقة • فندق غزالة بيتش',
      portraitCaption: 'من قلب الفعاليات الفندقية الكبرى في منتجع جولدن بيتش الغردقة',
    },

    // قسم معرض الأطباق المميزة (Signature Dishes Gallery)
    dishes: {
      sectionTag: 'معرض الأطباق المميزة',
      heading: 'لوحات ذوقية تجمع أصالة الشرق ورقي المطابخ العالمية',
      subheading:
        'مختارات حصرية من إبداعات الشيف عمرو أحمد مراد في التقديم الفندقي الراقي عبر المطابخ العالمية والإيطالية والشرقية والغربية. اضغط على أي طبق لاستعراض التفاصيل.',
      countLabel: 'أطباق معروضة',
      viewDetails: 'عرض التفاصيل',
      closeModal: 'إغلاق',
      prevDish: 'الطبق السابق',
      nextDish: 'الطبق التالي',
    },

    // قسم التواصل المباشر والتذييل (Direct Contact & Footer)
    contact: {
      sectionTag: 'التواصل المهني المباشر',
      heading: 'للتعاون الفندقي والاستشارات التنفيذية في فنون الطهي',
      subheading:
        'هذا الموقع مخصص لاستعراض السيرة المهنية ومعرض الأعمال الخاص بالشيف عمرو أحمد مراد. يسعدنا تواصلكم المباشر للاستفسارات المهنية وإدارة المطابخ الفندقية.',
      callNow: 'اتصال هاتفي',
      whatsappNow: 'مراسلة واتساب',
      emailLabel: 'البريد الإلكتروني الرسمي',
      sendEmail: 'إرسال بريد إلكتروني',
      facebookLabel: 'الصفحة الرسمية على فيسبوك',
      visitFacebook: 'زيارة الحساب الرسمي',
      phoneLabel: 'الهاتف والواتساب المباشر',
      footerNote: 'معرض أعمال شخصي واحترافي — للتواصل المهني المباشر فقط',
      copyright: '© ٢٠٢٦ الشيف التنفيذي عمرو أحمد مراد. جميع الحقوق محفوظة.',
    },
  },

  en: {
    // Top Navigation Bar
    nav: {
      brandName: 'Amr Mourad',
      brandRole: 'Executive Sous Chef',
      links: [
        { id: 'hero', label: 'Home' },
        { id: 'about', label: 'About' },
        { id: 'journey', label: 'Journey' },
        { id: 'dishes', label: 'Signature Dishes' },
        { id: 'contact', label: 'Contact' },
      ],
      langButton: 'العربية',
      langAria: 'Switch language to Arabic',
    },

    // Hero Section
    hero: {
      badge: '24+ Years Experience',
      eyebrow: 'Official Portfolio • Culinary Executive Leadership',
      name: 'Chef Amr Ahmed Mourad',
      title: 'Executive Sous Chef | 24+ Years of Culinary Excellence',
      bio: 'Over two decades of executive kitchen leadership across premier international resorts and luxury hotels, uniting mastery in International, Italian, Oriental, and Western cuisines.',
      ctaPrimary: 'Explore Signature Dishes',
      ctaSecondary: 'Direct Contact',
      stats: [
        { value: '24+', label: 'Years Experience' },
        { value: '4', label: 'Cuisine Specialties' },
        { value: '4', label: 'Premier Destinations' },
      ],
      portraitCaption: 'Executive Chef Amr Ahmed Mourad',
    },

    // About & Culinary Philosophy Section
    about: {
      sectionTag: 'About & Culinary Philosophy',
      heading: 'Academic Rigor Meets Five-Star Culinary Craftsmanship',
      lead: 'With more than 24 years of distinguished leadership, Executive Chef Amr Ahmed Mourad has shaped luxury resort dining and hospitality standards across Egypt’s most celebrated destinations.',
      paragraph:
        'Holding a Bachelor’s Degree from the Higher Institute of Tourism and Hotels, Chef Amr combines classical hospitality scholarship with hands-on executive mastery—elevating fresh ingredients into unforgettable culinary presentations across International, Italian, Oriental, and Western gastronomy.',
      educationTitle: 'Academic Credential',
      educationValue: "Bachelor's Degree — Higher Institute of Tourism and Hotels",
      philosophyTitle: 'Culinary Philosophy',
      philosophyQuote:
        '“True hospitality cuisine begins with respect for ingredients, thrives through kitchen discipline, and arrives at the table as an enduring memory.”',
      specialtiesHeading: 'Culinary Specialties',
      portraitBadge: 'Worldchefs Member • Executive Hospitality',
    },

    // Career Journey & Destinations Section
    journey: {
      sectionTag: 'Career Journey & Destinations',
      heading: 'Two Decades of Excellence Across Egypt’s Premier Destinations',
      subheading:
        'A remarkable executive career spanning Hurghada, Sharm El Sheikh, Dahab, and Cairo—including culinary leadership at prestigious properties such as Golden Beach Resort and Ghazala Beach Hotel.',
      featuredLabel: 'Featured Property',
      resortBadge: 'Golden Beach Resort • Ghazala Beach Hotel',
      portraitCaption: 'Celebrated culinary leadership at Golden Beach Resort Hurghada',
    },

    // Signature Dishes Gallery Section
    dishes: {
      sectionTag: 'Signature Dishes Gallery',
      heading: 'Curated Plates Crafted with Precision & Luxury Aesthetics',
      subheading:
        'Explore Chef Amr Ahmed Mourad’s signature creations across International, Italian, Oriental, and Western culinary traditions. Select any dish to inspect it up close.',
      countLabel: 'Dishes Shown',
      viewDetails: 'View Dish',
      closeModal: 'Close',
      prevDish: 'Previous Dish',
      nextDish: 'Next Dish',
    },

    // Direct Contact & Footer Section
    contact: {
      sectionTag: 'Direct Professional Contact',
      heading: 'For Executive Hospitality Leadership & Culinary Inquiries',
      subheading:
        'This portfolio showcases the career milestones and signature gastronomy of Executive Chef Amr Ahmed Mourad. Reach out directly via phone, WhatsApp, email, or Facebook.',
      callNow: 'Call Directly',
      whatsappNow: 'WhatsApp',
      emailLabel: 'Official Email',
      sendEmail: 'Send Email',
      facebookLabel: 'Official Facebook Profile',
      visitFacebook: 'View Profile',
      phoneLabel: 'Direct Phone & WhatsApp',
      footerNote: 'Executive Culinary Portfolio — Direct Professional Inquiries Only',
      copyright: '© 2026 Executive Chef Amr Ahmed Mourad. All Rights Reserved.',
    },
  },
};
