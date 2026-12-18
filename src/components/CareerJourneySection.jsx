import React from 'react';
import { motion } from 'framer-motion';
import { Building2, MapPin, Star } from 'lucide-react';
import { careerDestinations, chefPortraits } from '../data/chefData';
import {
  sectionReveal,
  staggerContainer,
  fadeUpItem,
  LUXURY_EASE,
} from '../animations/motionVariants';

// مكون قسم المسيرة المهنية والوجهات السياحية (Career Journey & Destinations)
// يستعرض خبرة الشيف الممتدة لأكثر من ٢٤ عاماً عبر الغردقة وشرم الشيخ ودهب والقاهرة مع إبراز منتجع جولدن بيتش وفندق غزالة بيتش
export default function CareerJourneySection({ lang, t }) {
  return (
    <section id="journey" className="py-20 sm:py-28 bg-[#FAF8F5] dark:bg-[#0F0E0D] overflow-hidden transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        {/* ترويسة القسم مع ظهور تدريجي عند التمرير */}
        <motion.div
          variants={sectionReveal}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="max-w-3xl mb-14"
        >
          <span className="inline-block text-xs sm:text-sm font-bold uppercase tracking-[0.18em] text-[#9A7B2C] dark:text-[#D4AF37] mb-3">
            {t.journey.sectionTag}
          </span>
          <h2
            className={`text-3xl sm:text-4xl lg:text-[42px] font-bold text-[#1A1A1A] dark:text-[#F5F2EB] leading-tight mb-4 ${
              lang === 'en' ? 'font-playfair' : 'font-cairo'
            }`}
          >
            {t.journey.heading}
          </h2>
          <p className="text-base sm:text-lg text-[#5C5852] dark:text-[#B5AEA4] leading-relaxed">
            {t.journey.subheading}
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* العمود الأيمن/الأيسر: بطاقات الخط الزمني التفاعلية للوجهات والفنادق */}
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.12 }}
            className="lg:col-span-7 space-y-5"
          >
            {careerDestinations.map((dest) => (
              <motion.article
                key={dest.id}
                variants={fadeUpItem}
                whileHover={{ y: -4 }}
                transition={{ duration: 0.3, ease: LUXURY_EASE }}
                className={`relative p-6 sm:p-7 rounded-3xl bg-white dark:bg-[#171513] border transition-all duration-300 shadow-sm hover:shadow-luxury ${
                  dest.highlight
                    ? 'border-[#C59B27]/55'
                    : 'border-[#EAE4DC] dark:border-[#2C2723] hover:border-[#C59B27]/50 dark:hover:border-[#C59B27]/50'
                }`}
              >
                <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
                  {/* اسم المدينة ومؤشر الموقع */}
                  <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#FAF8F5] dark:bg-[#1E1B18] border border-[#EAE4DC] dark:border-[#2C2723]">
                    <MapPin className="w-4 h-4 text-[#C59B27]" />
                    <span className="text-sm font-bold text-[#1A1A1A] dark:text-[#F5F2EB]">
                      {dest.city[lang]}
                    </span>
                  </div>

                  {/* وسم الفترة أو المحطة البارزة */}
                  <div className="flex items-center gap-2">
                    {dest.highlight && (
                      <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-[#F4EFE4] dark:bg-[#252018] text-[#9A7B2C] dark:text-[#D4AF37] text-xs font-bold">
                        <Star className="w-3.5 h-3.5 fill-[#C59B27] text-[#C59B27]" />
                        {t.journey.featuredLabel}
                      </span>
                    )}
                    <span className="text-xs font-semibold text-[#5C5852] dark:text-[#B5AEA4]">
                      {dest.period[lang]}
                    </span>
                  </div>
                </div>

                {/* اسم الفندق أو المنتجع البارز */}
                <div className="flex items-center gap-2 mb-1.5">
                  <Building2 className="w-4 h-4 text-[#9A7B2C] dark:text-[#D4AF37] shrink-0" />
                  <h3
                    className={`text-xl font-bold text-[#1A1A1A] dark:text-[#F5F2EB] ${
                      lang === 'en' ? 'font-playfair' : 'font-cairo'
                    }`}
                  >
                    {dest.property[lang]}
                  </h3>
                </div>

                {/* الدور القيادي داخل الوجهة */}
                <p className="text-xs sm:text-sm font-semibold text-[#9A7B2C] dark:text-[#D4AF37] mb-3">
                  {dest.role[lang]}
                </p>

                {/* وصف الإنجازات والمعايير الفندقية */}
                <p className="text-sm sm:text-base text-[#5C5852] dark:text-[#B5AEA4] leading-relaxed">
                  {dest.description[lang]}
                </p>
              </motion.article>
            ))}
          </motion.div>

          {/* العمود المرافق: بورتريه الشيف في منتجع جولدن بيتش الغردقة بشعار Worldchefs */}
          <motion.div
            variants={sectionReveal}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            className="lg:col-span-5 lg:sticky lg:top-28"
          >
            <div className="rounded-3xl bg-white dark:bg-[#171513] p-4 sm:p-5 border border-[#EAE4DC] dark:border-[#2C2723] shadow-luxury">
              <div className="relative aspect-square rounded-2xl overflow-hidden bg-[#FAF8F5] dark:bg-[#1E1B18]">
                <motion.img
                  whileHover={{ scale: 1.04 }}
                  transition={{ duration: 0.7, ease: LUXURY_EASE }}
                  src={chefPortraits.journeyResortPortrait}
                  alt={t.journey.portraitCaption}
                  className="w-full h-full object-cover object-center"
                />
              </div>

              <div className="pt-4 px-1">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#F4EFE4] dark:bg-[#252018] text-[#9A7B2C] dark:text-[#D4AF37] text-xs font-bold mb-2.5">
                  <span>{t.journey.resortBadge}</span>
                </div>
                <p className="text-sm text-[#5C5852] dark:text-[#B5AEA4] leading-relaxed">
                  {t.journey.portraitCaption}
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
