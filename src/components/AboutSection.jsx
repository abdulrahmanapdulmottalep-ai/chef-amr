import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, Quote, UtensilsCrossed } from 'lucide-react';
import { chefPortraits, culinarySpecialties } from '../data/chefData';
import {
  sectionReveal,
  staggerContainer,
  fadeUpItem,
  LUXURY_EASE,
} from '../animations/motionVariants';

// مكون قسم نبذة عن الشيف وفلسفته المطبخية (About & Culinary Philosophy)
// يبرز الصورة الثانية للشيف بالزي الأبيض، والمؤهل الأكاديمي من المعهد العالي للسياحة والفنادق، والتخصصات الأربعة
export default function AboutSection({ lang, t }) {
  return (
    <section
      id="about"
      className="py-20 sm:py-28 bg-white dark:bg-[#151311] border-y border-[#EAE4DC] dark:border-[#2C2723] overflow-hidden transition-colors duration-300"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* عمود الصورة الشخصية للشيف بالزي الأبيض الرسمي */}
          <motion.div
            variants={sectionReveal}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            className="lg:col-span-5"
          >
            <div className="relative mx-auto max-w-md lg:max-w-none">
              <div className="aspect-[4/5] rounded-3xl overflow-hidden border border-[#EAE4DC] dark:border-[#2C2723] shadow-luxury bg-[#FAF8F5] dark:bg-[#1E1B18]">
                <motion.img
                  whileHover={{ scale: 1.04 }}
                  transition={{ duration: 0.7, ease: LUXURY_EASE }}
                  src={chefPortraits.aboutWhiteUniform}
                  alt={t.hero.name}
                  className="w-full h-full object-cover object-top"
                />
              </div>

              {/* شارة طافية تعكس العضوية والاحترافية الدولية */}
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, delay: 0.2, ease: LUXURY_EASE }}
                className="mt-4 sm:mt-0 sm:absolute sm:-bottom-5 sm:inset-x-6 px-5 py-3.5 rounded-2xl bg-[#FAF8F5] dark:bg-[#1E1B18] border border-[#C59B27]/40 shadow-md flex items-center gap-3"
              >
                <div className="w-2.5 h-2.5 rounded-full bg-[#C59B27] shrink-0" />
                <span className="text-xs sm:text-sm font-semibold text-[#1A1A1A] dark:text-[#F5F2EB]">
                  {t.about.portraitBadge}
                </span>
              </motion.div>
            </div>
          </motion.div>

          {/* عمود المحتوى النصي: المؤهل الأكاديمي، الفلسفة، والتخصصات المطبخية الأربعة */}
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.18 }}
            className="lg:col-span-7"
          >
            {/* وسم القسم العلوي */}
            <motion.span
              variants={fadeUpItem}
              className="inline-block text-xs sm:text-sm font-bold uppercase tracking-[0.18em] text-[#9A7B2C] dark:text-[#D4AF37] mb-3"
            >
              {t.about.sectionTag}
            </motion.span>

            {/* العنوان الرئيسي للقسم */}
            <motion.h2
              variants={fadeUpItem}
              className={`text-3xl sm:text-4xl font-bold text-[#1A1A1A] dark:text-[#F5F2EB] leading-snug mb-5 ${
                lang === 'en' ? 'font-playfair' : 'font-cairo'
              }`}
            >
              {t.about.heading}
            </motion.h2>

            {/* الفقرة التمهيدية والتفصيلية */}
            <motion.p
              variants={fadeUpItem}
              className="text-base sm:text-lg font-medium text-[#1A1A1A]/90 dark:text-[#F5F2EB]/90 leading-relaxed mb-4"
            >
              {t.about.lead}
            </motion.p>
            <motion.p
              variants={fadeUpItem}
              className="text-sm sm:text-base text-[#5C5852] dark:text-[#B5AEA4] leading-relaxed mb-7"
            >
              {t.about.paragraph}
            </motion.p>

            {/* بطاقتا المؤهل الأكاديمي وفلسفة الطهي */}
            <motion.div
              variants={fadeUpItem}
              className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8"
            >
              {/* بطاقة المؤهل العلمي */}
              <div className="p-5 rounded-2xl bg-[#FAF8F5] dark:bg-[#1E1B18] border border-[#EAE4DC] dark:border-[#2C2723]">
                <div className="flex items-center gap-2.5 mb-2">
                  <GraduationCap className="w-5 h-5 text-[#C59B27]" />
                  <h3 className="text-xs font-bold uppercase tracking-wider text-[#9A7B2C] dark:text-[#D4AF37]">
                    {t.about.educationTitle}
                  </h3>
                </div>
                <p className="text-sm sm:text-base font-bold text-[#1A1A1A] dark:text-[#F5F2EB] leading-snug">
                  {t.about.educationValue}
                </p>
              </div>

              {/* بطاقة فلسفة الطهي */}
              <div className="p-5 rounded-2xl bg-[#FAF8F5] dark:bg-[#1E1B18] border border-[#EAE4DC] dark:border-[#2C2723]">
                <div className="flex items-center gap-2.5 mb-2">
                  <Quote className="w-5 h-5 text-[#C59B27]" />
                  <h3 className="text-xs font-bold uppercase tracking-wider text-[#9A7B2C] dark:text-[#D4AF37]">
                    {t.about.philosophyTitle}
                  </h3>
                </div>
                <p className="text-xs sm:text-sm text-[#5C5852] dark:text-[#B5AEA4] leading-relaxed italic">
                  {t.about.philosophyQuote}
                </p>
              </div>
            </motion.div>

            {/* شبكة التخصصات المطبخية الأربعة: العالمي، الإيطالي، الشرقي، الغربي */}
            <motion.div variants={fadeUpItem}>
              <div className="flex items-center gap-2 mb-4">
                <UtensilsCrossed className="w-4 h-4 text-[#C59B27]" />
                <h3 className="text-sm font-bold text-[#1A1A1A] dark:text-[#F5F2EB]">
                  {t.about.specialtiesHeading}
                </h3>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {culinarySpecialties.map((item) => (
                  <motion.div
                    key={item.id}
                    whileHover={{ y: -3 }}
                    transition={{ duration: 0.25, ease: LUXURY_EASE }}
                    className="p-4 rounded-2xl bg-[#FAF8F5] dark:bg-[#1E1B18] border border-[#EAE4DC] dark:border-[#2C2723] hover:border-[#C59B27]/70 dark:hover:border-[#C59B27]/70 transition-colors duration-300"
                  >
                    <h4
                      className={`text-base font-bold text-[#1A1A1A] dark:text-[#F5F2EB] mb-1 ${
                        lang === 'en' ? 'font-playfair' : 'font-cairo'
                      }`}
                    >
                      {item.title[lang]}
                    </h4>
                    <p className="text-xs sm:text-sm text-[#5C5852] dark:text-[#B5AEA4] leading-relaxed">
                      {item.subtitle[lang]}
                    </p>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
