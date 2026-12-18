// ملف متغيرات الحركة والانتقالات الخاصة بمكتبة Framer Motion
// يحتوي على تأثيرات الظهور المتدرج، وكشف الصور، وتفاعلات البطاقات الفاخرة

// منحنى الحركة الناعم الفاخر (Cubic Bezier) المستخدم في جميع انتقالات الموقع
export const LUXURY_EASE = [0.22, 1, 0.36, 1];

// متغير الحاوية الرئيسية لتنسيق ظهور العناصر الأبناء بالتتابع (Stagger)
export const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.08,
    },
  },
};

// متغير الظهور من الأسفل للأعلى مع تلاشي ناعم للنصوص والبطاقات
export const fadeUpItem = {
  hidden: { opacity: 0, y: 28 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.75,
      ease: LUXURY_EASE,
    },
  },
};

// متغير الظهور التدريجي للأقسام عند التمرير (Scroll-Triggered Section Reveal)
export const sectionReveal = {
  hidden: { opacity: 0, y: 36 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.85,
      ease: LUXURY_EASE,
    },
  },
};

// متغير قناع كشف الصورة في الواجهة الرئيسية (Hero Image Reveal Mask)
export const heroImageMask = {
  hidden: {
    opacity: 0,
    clipPath: 'inset(12% 0% 12% 0% round 24px)',
    scale: 1.06,
  },
  visible: {
    opacity: 1,
    clipPath: 'inset(0% 0% 0% 0% round 24px)',
    scale: 1,
    transition: {
      duration: 1.05,
      ease: LUXURY_EASE,
    },
  },
};

// متغير الانزلاق الأفقي المتكيف مع اتجاه اللغة (RTL / LTR)
export const slideFromSide = (direction = 'start') => ({
  hidden: {
    opacity: 0,
    x: direction === 'start' ? -32 : 32,
  },
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.8,
      ease: LUXURY_EASE,
    },
  },
});

// متغير بطاقة الطبق داخل المعرض التفاعلي مع دعم AnimatePresence للتصفية
export const dishCardVariants = {
  hidden: { opacity: 0, scale: 0.94, y: 18 },
  visible: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: {
      duration: 0.5,
      ease: LUXURY_EASE,
    },
  },
  exit: {
    opacity: 0,
    scale: 0.92,
    y: 12,
    transition: {
      duration: 0.28,
      ease: 'easeInOut',
    },
  },
};

// متغير نافذة العرض المكبرة للطبق (Lightbox Modal)
export const lightboxBackdrop = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.3 } },
  exit: { opacity: 0, transition: { duration: 0.25 } },
};

export const lightboxContent = {
  hidden: { opacity: 0, scale: 0.94, y: 20 },
  visible: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: { duration: 0.4, ease: LUXURY_EASE },
  },
  exit: {
    opacity: 0,
    scale: 0.95,
    y: 12,
    transition: { duration: 0.25, ease: 'easeInOut' },
  },
};
