import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import { lightboxBackdrop, lightboxContent } from '../animations/motionVariants';

// مكون نافذة العرض المكبرة للطبق (Lightbox Modal)
// يتيح للمستخدم معاينة صورة الطبق بالحجم الكامل مع التنقل بين الأطباق وإغلاق النافذة بلوحة المفاتيح
export default function DishLightboxModal({
  selectedDish,
  onClose,
  onPrev,
  onNext,
  lang,
  categoryLabel,
  t,
}) {
  // دعم التنقل والإغلاق عبر لوحة المفاتيح (Escape, ArrowLeft, ArrowRight)
  useEffect(() => {
    if (!selectedDish) return undefined;

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') {
        if (lang === 'rtl') onPrev();
        else onNext();
      }
      if (e.key === 'ArrowLeft') {
        if (lang === 'rtl') onNext();
        else onPrev();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    document.body.style.overflow = 'hidden';

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [selectedDish, onClose, onPrev, onNext, lang]);

  return (
    <AnimatePresence>
      {selectedDish && (
        <motion.div
          variants={lightboxBackdrop}
          initial="hidden"
          animate="visible"
          exit="exit"
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#1A1A1A]/75 backdrop-blur-md"
          role="dialog"
          aria-modal="true"
          aria-label={selectedDish.title[lang]}
        >
          {/* صندوق المحتوى الداخلي مع منع إغلاق النافذة عند النقر بداخله */}
          <motion.div
            variants={lightboxContent}
            initial="hidden"
            animate="visible"
            exit="exit"
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-4xl rounded-3xl overflow-hidden bg-white dark:bg-[#171513] border border-[#EAE4DC] dark:border-[#2C2723] shadow-2xl grid grid-cols-1 md:grid-cols-12"
          >
            {/* زر الإغلاق العلوي */}
            <button
              type="button"
              onClick={onClose}
              aria-label={t.dishes.closeModal}
              className="absolute top-4 end-4 z-20 w-10 h-10 rounded-full bg-white/95 dark:bg-[#1E1B18]/95 border border-[#EAE4DC] dark:border-[#2C2723] flex items-center justify-center text-[#1A1A1A] dark:text-[#F5F2EB] hover:border-[#C59B27] hover:text-[#9A7B2C] dark:hover:text-[#D4AF37] shadow-md transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            {/* قسم الصورة المكبرة للطبق */}
            <div className="md:col-span-7 relative bg-[#FAF8F5] dark:bg-[#1E1B18] max-h-[65vh] md:max-h-[78vh]">
              <img
                src={selectedDish.image}
                alt={selectedDish.title[lang]}
                className="w-full h-full object-cover"
              />
            </div>

            {/* قسم تفاصيل الطبق والتنقل بين الأطباق */}
            <div className="md:col-span-5 p-6 sm:p-8 flex flex-col justify-between bg-white dark:bg-[#171513]">
              <div>
                <span className="inline-block px-3.5 py-1 rounded-full bg-[#F4EFE4] dark:bg-[#252018] text-[#9A7B2C] dark:text-[#D4AF37] text-xs font-bold mb-4">
                  {categoryLabel}
                </span>

                <h3
                  className={`text-2xl sm:text-3xl font-bold text-[#1A1A1A] dark:text-[#F5F2EB] leading-snug mb-4 ${
                    lang === 'en' ? 'font-playfair' : 'font-cairo'
                  }`}
                >
                  {selectedDish.title[lang]}
                </h3>

                <p className="text-sm sm:text-base text-[#5C5852] dark:text-[#B5AEA4] leading-relaxed">
                  {selectedDish.description[lang]}
                </p>
              </div>

              {/* أزرار التنقل بين الطبق السابق والطبق التالي */}
              <div className="mt-8 pt-5 border-t border-[#EAE4DC] dark:border-[#2C2723] flex items-center justify-between gap-3">
                <span className="text-xs font-medium text-[#5C5852] dark:text-[#B5AEA4]">
                  {t.hero.name}
                </span>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={onPrev}
                    aria-label={t.dishes.prevDish}
                    className="w-10 h-10 rounded-full bg-[#FAF8F5] dark:bg-[#1E1B18] border border-[#EAE4DC] dark:border-[#2C2723] hover:border-[#C59B27] flex items-center justify-center text-[#1A1A1A] dark:text-[#F5F2EB] transition-colors"
                  >
                    {lang === 'rtl' ? (
                      <ChevronRight className="w-5 h-5" />
                    ) : (
                      <ChevronLeft className="w-5 h-5" />
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={onNext}
                    aria-label={t.dishes.nextDish}
                    className="w-10 h-10 rounded-full bg-[#FAF8F5] dark:bg-[#1E1B18] border border-[#EAE4DC] dark:border-[#2C2723] hover:border-[#C59B27] flex items-center justify-center text-[#1A1A1A] dark:text-[#F5F2EB] transition-colors"
                  >
                    {lang === 'rtl' ? (
                      <ChevronLeft className="w-5 h-5" />
                    ) : (
                      <ChevronRight className="w-5 h-5" />
                    )}
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
