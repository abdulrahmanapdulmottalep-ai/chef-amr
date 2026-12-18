import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Award, ArrowDown, PhoneCall, Sparkles } from 'lucide-react';
import { chefPortraits } from '../data/chefData';
import {
  staggerContainer,
  fadeUpItem,
  heroImageMask,
  LUXURY_EASE,
} from '../animations/motionVariants';

// مكون الواجهة الرئيسية (Hero Section)
// يعرض صورة الشيف عمرو بالزي الأسود الرسمي مع تأثير كشف القناع والبارالاكس، وشارة الخبرة الذهبية، والعنوان والوصف التعريفي
export default function HeroSection({ lang, t }) {
  // مرجع الحاوية لحساب تأثير التمرير المتوازي (Parallax Scroll)
  const heroRef = useRef(null);

  // ربط حركة الصورة بمعدل التمرير العمودي للنافذة
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  // تحويل التمرير إلى إزاحة عمودية وتكبير طفيف ناعم لصورة الشيف
  const imageY = useTransform(scrollYProgress, [0, 1], [0, 48]);
  const imageScale = useTransform(scrollYProgress, [0, 1], [1, 1.05]);

  // دالة التمرير السلس نحو قسم معرض الأطباق المميزة أو التواصل
  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section
      id="hero"
      ref={heroRef}
      className="relative pt-28 pb-16 sm:pt-36 sm:pb-24 lg:pt-40 lg:pb-28 overflow-hidden bg-[#FAF8F5] dark:bg-[#0F0E0D] transition-colors duration-300"
    >
      {/* زخرفة خلفية دافئة ناعمة بتدرج ذهبي خفيف تعزز الطابع الرخامي الفاخر */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 inset-x-0 h-[520px] bg-[radial-gradient(ellipse_at_top,_rgba(197,155,39,0.10),_transparent_68%)]"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
          {/* العمود النصي: يظهر بتأثير تتابع (Stagger) احترافي */}
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
            className="lg:col-span-7 flex flex-col items-start"
          >
            {/* شارة الخبرة الذهبية البارزة */}
            <motion.div
              variants={fadeUpItem}
              className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-white dark:bg-[#1A1815] border border-[#C59B27]/40 shadow-sm mb-6"
            >
              <Award className="w-4 h-4 text-[#C59B27]" />
              <span className="text-xs sm:text-sm font-semibold text-[#9A7B2C] dark:text-[#D4AF37]">
                {t.hero.badge}
              </span>
            </motion.div>

            {/* سطر تعريفي تمهيدي فوق العنوان الرئيسي */}
            <motion.p
              variants={fadeUpItem}
              className="text-xs sm:text-sm font-semibold uppercase tracking-[0.16em] text-[#5C5852] dark:text-[#B5AEA4] mb-3"
            >
              {t.hero.eyebrow}
            </motion.p>

            {/* الاسم الرئيسي بخط Playfair Display للإنجليزية و Cairo للعربية */}
            <motion.h1
              variants={fadeUpItem}
              className={`text-4xl sm:text-5xl lg:text-6xl font-bold text-[#1A1A1A] dark:text-[#F5F2EB] leading-[1.15] mb-4 ${
                lang === 'en' ? 'font-playfair' : 'font-cairo'
              }`}
            >
              {t.hero.name}
            </motion.h1>

            {/* المسمى الوظيفي الذهبي */}
            <motion.h2
              variants={fadeUpItem}
              className={`text-lg sm:text-xl lg:text-2xl font-semibold text-[#9A7B2C] dark:text-[#D4AF37] mb-6 ${
                lang === 'en' ? 'font-playfair italic' : 'font-tajawal'
              }`}
            >
              {t.hero.title}
            </motion.h2>

            {/* نبذة موجزة عن المسيرة والتخصصات */}
            <motion.p
              variants={fadeUpItem}
              className="text-base sm:text-lg text-[#5C5852] dark:text-[#B5AEA4] leading-relaxed max-w-2xl mb-8"
            >
              {t.hero.bio}
            </motion.p>

            {/* أزرار الإجراء الرئيسية: استكشاف الأطباق المميزة والتواصل المباشر */}
            <motion.div
              variants={fadeUpItem}
              className="flex flex-wrap items-center gap-4 mb-10"
            >
              <motion.button
                type="button"
                onClick={() => scrollToSection('dishes')}
                whileHover={{ y: -2, scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                transition={{ duration: 0.25, ease: LUXURY_EASE }}
                className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-[#1A1A1A] dark:bg-[#C59B27] hover:bg-[#C59B27] dark:hover:bg-[#D4AF37] text-white dark:text-[#12100E] font-semibold text-sm sm:text-base shadow-luxury transition-colors duration-300"
              >
                <span>{t.hero.ctaPrimary}</span>
                <ArrowDown className="w-4 h-4" />
              </motion.button>

              <motion.button
                type="button"
                onClick={() => scrollToSection('contact')}
                whileHover={{ y: -2, scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                transition={{ duration: 0.25, ease: LUXURY_EASE }}
                className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-white dark:bg-[#1A1815] border border-[#EAE4DC] dark:border-[#2C2723] hover:border-[#C59B27] dark:hover:border-[#C59B27] text-[#1A1A1A] dark:text-[#F5F2EB] font-semibold text-sm sm:text-base shadow-sm transition-colors duration-300"
              >
                <PhoneCall className="w-4 h-4 text-[#9A7B2C] dark:text-[#D4AF37]" />
                <span>{t.hero.ctaSecondary}</span>
              </motion.button>
            </motion.div>

            {/* شريط الإحصائيات الفندقية المختصرة */}
            <motion.div
              variants={fadeUpItem}
              className="w-full max-w-xl grid grid-cols-3 gap-4 pt-7 border-t border-[#EAE4DC] dark:border-[#2C2723]"
            >
              {t.hero.stats.map((stat, idx) => (
                <div key={idx} className="flex flex-col">
                  <span
                    className={`text-2xl sm:text-3xl font-bold text-[#1A1A1A] dark:text-[#F5F2EB] ${
                      lang === 'en' ? 'font-playfair' : 'font-cairo'
                    }`}
                  >
                    {stat.value}
                  </span>
                  <span className="text-xs sm:text-sm text-[#5C5852] dark:text-[#B5AEA4] mt-1">
                    {stat.label}
                  </span>
                </div>
              ))}
            </motion.div>
          </motion.div>

          {/* عمود الصورة الشخصية للشيف بالزي الأسود الرسمي مع تأثير كشف القناع والبارالاكس */}
          <div className="lg:col-span-5 relative">
            <motion.div
              variants={heroImageMask}
              initial="hidden"
              animate="visible"
              className="relative mx-auto max-w-md lg:max-w-none"
            >
              {/* إطار زخرفي ذهبي رفيع خلف الصورة */}
              <div
                aria-hidden="true"
                className="absolute -inset-3 rounded-[28px] border border-[#C59B27]/35 pointer-events-none"
              />

              {/* حاوية الصورة مع بارالاكس التمرير وتفاعل التحويم السلس */}
              <motion.div
                style={{ y: imageY, scale: imageScale }}
                whileHover={{ scale: 1.015 }}
                transition={{ duration: 0.6, ease: LUXURY_EASE }}
                className="relative aspect-[4/5] rounded-3xl overflow-hidden bg-white dark:bg-[#1A1815] border border-[#EAE4DC] dark:border-[#2C2723] shadow-luxury"
              >
                <img
                  src={chefPortraits.heroBlackUniform}
                  alt={t.hero.portraitCaption}
                  className="w-full h-full object-cover object-top"
                />

                {/* تدرج خفيف أسفل الصورة لوضوح التسمية التوضيحية */}
                <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#1A1A1A]/75 via-[#1A1A1A]/25 to-transparent" />

                {/* بطاقة تعريفية أنيقة أسفل البورتريه */}
                <div className="absolute bottom-5 inset-x-5 flex items-center justify-between gap-3 px-4 py-3 rounded-2xl bg-white/90 dark:bg-[#171513]/90 backdrop-blur-md border border-[#EAE4DC] dark:border-[#2C2723]">
                  <div>
                    <p
                      className={`text-sm font-bold text-[#1A1A1A] dark:text-[#F5F2EB] ${
                        lang === 'en' ? 'font-playfair' : 'font-cairo'
                      }`}
                    >
                      {t.hero.portraitCaption}
                    </p>
                    <p className="text-xs text-[#9A7B2C] dark:text-[#D4AF37] font-medium">
                      {t.nav.brandRole}
                    </p>
                  </div>
                  <div className="w-9 h-9 rounded-full bg-[#F4EFE4] dark:bg-[#252018] flex items-center justify-center shrink-0">
                    <Sparkles className="w-4 h-4 text-[#C59B27]" />
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
