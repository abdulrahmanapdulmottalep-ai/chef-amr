import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Maximize2 } from 'lucide-react';
import { dishesData, dishCategories } from '../data/dishesData';
import {
  sectionReveal,
  dishCardVariants,
  LUXURY_EASE,
} from '../animations/motionVariants';
import DishLightboxModal from './DishLightboxModal';

// مكون قسم معرض الأطباق المميزة (Signature Dishes Gallery)
// يدعم التصفية التفاعلية السلسة عبر AnimatePresence وتخطيط Framer Motion بالإضافة إلى نافذة العرض المكبرة
export default function SignatureDishesSection({ lang, t }) {
  // حالة التصنيف المطبخي النشط حالياً (الافتراضي: عرض جميع الأطباق)
  const [activeCategory, setActiveCategory] = useState('all');

  // حالة الطبق المختار لعرضه داخل نافذة Lightbox المكبرة
  const [selectedDish, setSelectedDish] = useState(null);

  // تصفية الأطباق بناءً على التصنيف المختار مع حفظ النتيجة بالأداء الأمثل
  const filteredDishes = useMemo(() => {
    if (activeCategory === 'all') return dishesData;
    return dishesData.filter((dish) => dish.category === activeCategory);
  }, [activeCategory]);

  // دالة مساعدة لاسترجاع اسم التصنيف المترجم لكل طبق
  const getCategoryLabel = (categoryId) => {
    const found = dishCategories.find((cat) => cat.id === categoryId);
    return found ? found.label[lang] : categoryId;
  };

  // التنقل للطبق السابق داخل القائمة المصفاة حالياً
  const handlePrevDish = () => {
    if (!selectedDish) return;
    const idx = filteredDishes.findIndex((d) => d.id === selectedDish.id);
    const prevIdx = (idx - 1 + filteredDishes.length) % filteredDishes.length;
    setSelectedDish(filteredDishes[prevIdx]);
  };

  // التنقل للطبق التالي داخل القائمة المصفاة حالياً
  const handleNextDish = () => {
    if (!selectedDish) return;
    const idx = filteredDishes.findIndex((d) => d.id === selectedDish.id);
    const nextIdx = (idx + 1) % filteredDishes.length;
    setSelectedDish(filteredDishes[nextIdx]);
  };

  return (
    <section
      id="dishes"
      className="py-20 sm:py-28 bg-white dark:bg-[#151311] border-t border-[#EAE4DC] dark:border-[#2C2723] overflow-hidden transition-colors duration-300"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        {/* ترويسة المعرض وشريط أزرار التصفية */}
        <motion.div
          variants={sectionReveal}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-12"
        >
          <div className="max-w-2xl">
            <span className="inline-block text-xs sm:text-sm font-bold uppercase tracking-[0.18em] text-[#9A7B2C] dark:text-[#D4AF37] mb-3">
              {t.dishes.sectionTag}
            </span>
            <h2
              className={`text-3xl sm:text-4xl lg:text-[42px] font-bold text-[#1A1A1A] dark:text-[#F5F2EB] leading-tight mb-4 ${
                lang === 'en' ? 'font-playfair' : 'font-cairo'
              }`}
            >
              {t.dishes.heading}
            </h2>
            <p className="text-base text-[#5C5852] dark:text-[#B5AEA4] leading-relaxed">
              {t.dishes.subheading}
            </p>
          </div>

          {/* عداد الأطباق المعروضة حالياً */}
          <div className="inline-flex items-center gap-2 self-start lg:self-end px-4 py-2 rounded-full bg-[#FAF8F5] dark:bg-[#1E1B18] border border-[#EAE4DC] dark:border-[#2C2723]">
            <span className="text-sm font-bold text-[#9A7B2C] dark:text-[#D4AF37]">
              {filteredDishes.length}
            </span>
            <span className="text-xs sm:text-sm font-medium text-[#5C5852] dark:text-[#B5AEA4]">
              {t.dishes.countLabel}
            </span>
          </div>
        </motion.div>

        {/* أزرار التصفية حسب نوع المطبخ مع مؤشر خلفية متحرك */}
        <div
          role="tablist"
          aria-label={t.dishes.sectionTag}
          className="flex flex-wrap items-center gap-2.5 mb-10"
        >
          {dishCategories.map((category) => {
            const isSelected = activeCategory === category.id;
            return (
              <button
                key={category.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setActiveCategory(category.id)}
                className={`relative px-5 py-2.5 rounded-full text-sm font-semibold transition-colors duration-300 border ${
                  isSelected
                    ? 'text-white dark:text-[#12100E] border-transparent'
                    : 'bg-[#FAF8F5] dark:bg-[#1E1B18] text-[#5C5852] dark:text-[#B5AEA4] border-[#EAE4DC] dark:border-[#2C2723] hover:border-[#C59B27] hover:text-[#1A1A1A] dark:hover:text-[#F5F2EB]'
                }`}
              >
                {isSelected && (
                  <motion.span
                    layoutId="activeDishCategoryPill"
                    transition={{ duration: 0.35, ease: LUXURY_EASE }}
                    className="absolute inset-0 rounded-full bg-[#1A1A1A] dark:bg-[#C59B27] shadow-sm"
                  />
                )}
                <span className="relative z-10">{category.label[lang]}</span>
              </button>
            );
          })}
        </div>

        {/* شبكة عرض الأطباق المميزة مع حركة layout عند التصفية */}
        <motion.div
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
        >
          <AnimatePresence mode="popLayout">
            {filteredDishes.map((dish) => (
              <motion.article
                key={dish.id}
                layout
                variants={dishCardVariants}
                initial="hidden"
                animate="visible"
                exit="exit"
                onClick={() => setSelectedDish(dish)}
                className="group cursor-pointer rounded-3xl overflow-hidden bg-[#FAF8F5] dark:bg-[#1E1B18] border border-[#EAE4DC] dark:border-[#2C2723] hover:border-[#C59B27]/60 dark:hover:border-[#C59B27]/60 shadow-sm hover:shadow-luxury transition-all duration-500 flex flex-col"
              >
                {/* حاوية الصورة مع تكبير سلس scale-105 خلال 700ms وتدرج ذهبي دافئ عند التحويم */}
                <div className="relative aspect-[4/5] overflow-hidden bg-[#EAE4DC]/40 dark:bg-[#2C2723]/40">
                  <img
                    src={dish.image}
                    alt={dish.title[lang]}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />

                  {/* طبقة التدرج الذهبي الناعمة التي تكشف العنوان ووسم المطبخ عند التحويم */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#1A1A1A]/85 via-[#9A7B2C]/35 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-between p-5">
                    <div className="flex justify-end">
                      <span className="w-10 h-10 rounded-full bg-white/90 backdrop-blur-sm flex items-center justify-center text-[#1A1A1A] shadow-md transform translate-y-2 group-hover:translate-y-0 transition-transform duration-500">
                        <Maximize2 className="w-4 h-4 text-[#9A7B2C]" />
                      </span>
                    </div>

                    <div className="transform translate-y-3 group-hover:translate-y-0 transition-transform duration-500">
                      <span className="inline-block px-3 py-1 rounded-full bg-[#C59B27] text-white text-[11px] font-bold mb-2">
                        {getCategoryLabel(dish.category)}
                      </span>
                      <h3
                        className={`text-lg font-bold text-white leading-snug ${
                          lang === 'en' ? 'font-playfair' : 'font-cairo'
                        }`}
                      >
                        {dish.title[lang]}
                      </h3>
                    </div>
                  </div>
                </div>

                {/* المعلومات المختصرة أسفل الصورة لوضوح القراءة الدائم */}
                <div className="p-5 flex-1 flex flex-col justify-between bg-white">
                  <div>
                    <span className="inline-block text-[11px] font-bold uppercase tracking-wider text-[#9A7B2C] mb-1.5">
                      {getCategoryLabel(dish.category)}
                    </span>
                    <h3
                      className={`text-base sm:text-lg font-bold text-[#1A1A1A] leading-snug mb-2 line-clamp-2 ${
                        lang === 'en' ? 'font-playfair' : 'font-cairo'
                      }`}
                    >
                      {dish.title[lang]}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#5C5852] leading-relaxed line-clamp-2">
                      {dish.description[lang]}
                    </p>
                  </div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* نافذة العرض المكبرة للطبق المختار */}
      <DishLightboxModal
        selectedDish={selectedDish}
        onClose={() => setSelectedDish(null)}
        onPrev={handlePrevDish}
        onNext={handleNextDish}
        lang={lang}
        categoryLabel={selectedDish ? getCategoryLabel(selectedDish.category) : ''}
        t={t}
      />
    </section>
  );
}
