import React from 'react';
import { motion } from 'framer-motion';
import { Phone, MessageCircle, Mail, ExternalLink } from 'lucide-react';
import { contactInfo } from '../data/chefData';
import {
  sectionReveal,
  staggerContainer,
  fadeUpItem,
  LUXURY_EASE,
} from '../animations/motionVariants';

// مكون قسم التواصل المباشر والتذييل (Direct Contact & Footer)
// مخصص للتواصل المهني المباشر فقط (اتصال هاتفي، واتساب، بريد إلكتروني، وفيسبوك) دون أي نماذج حجز أو طلبات
export default function ContactFooterSection({ lang, t }) {
  return (
    <footer
      id="contact"
      className="pt-20 pb-10 bg-[#FAF8F5] dark:bg-[#0F0E0D] border-t border-[#EAE4DC] dark:border-[#2C2723] overflow-hidden transition-colors duration-300"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        {/* ترويسة قسم التواصل المباشر */}
        <motion.div
          variants={sectionReveal}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="text-center max-w-3xl mx-auto mb-14"
        >
          <span className="inline-block text-xs sm:text-sm font-bold uppercase tracking-[0.18em] text-[#9A7B2C] dark:text-[#D4AF37] mb-3">
            {t.contact.sectionTag}
          </span>
          <h2
            className={`text-3xl sm:text-4xl font-bold text-[#1A1A1A] dark:text-[#F5F2EB] leading-tight mb-4 ${
              lang === 'en' ? 'font-playfair' : 'font-cairo'
            }`}
          >
            {t.contact.heading}
          </h2>
          <p className="text-base text-[#5C5852] dark:text-[#B5AEA4] leading-relaxed">
            {t.contact.subheading}
          </p>
        </motion.div>

        {/* شبكة بطاقات التواصل المباشر */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16"
        >
          {/* بطاقة أرقام الهاتف والواتساب المباشر */}
          <motion.div
            variants={fadeUpItem}
            whileHover={{ y: -4 }}
            transition={{ duration: 0.3, ease: LUXURY_EASE }}
            className="p-6 sm:p-7 rounded-3xl bg-white dark:bg-[#171513] border border-[#EAE4DC] dark:border-[#2C2723] hover:border-[#C59B27]/60 shadow-sm hover:shadow-luxury transition-all duration-300"
          >
            <div className="w-12 h-12 rounded-2xl bg-[#F4EFE4] dark:bg-[#252018] flex items-center justify-center mb-5">
              <Phone className="w-5 h-5 text-[#9A7B2C] dark:text-[#D4AF37]" />
            </div>
            <h3
              className={`text-lg font-bold text-[#1A1A1A] dark:text-[#F5F2EB] mb-4 ${
                lang === 'en' ? 'font-playfair' : 'font-cairo'
              }`}
            >
              {t.contact.phoneLabel}
            </h3>

            <div className="space-y-4">
              {contactInfo.phones.map((phone) => (
                <div
                  key={phone.raw}
                  className="p-3.5 rounded-2xl bg-[#FAF8F5] dark:bg-[#1E1B18] border border-[#EAE4DC] dark:border-[#2C2723] flex flex-col gap-2.5"
                >
                  <span
                    dir="ltr"
                    className="text-sm sm:text-base font-bold text-[#1A1A1A] dark:text-[#F5F2EB] tracking-wide text-start"
                  >
                    {phone.display}
                  </span>
                  <div className="flex flex-wrap items-center gap-2">
                    <a
                      href={phone.telUrl}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white dark:bg-[#171513] border border-[#EAE4DC] dark:border-[#2C2723] hover:border-[#C59B27] text-xs font-semibold text-[#1A1A1A] dark:text-[#F5F2EB] transition-colors"
                    >
                      <Phone className="w-3.5 h-3.5 text-[#9A7B2C] dark:text-[#D4AF37]" />
                      <span>{t.contact.callNow}</span>
                    </a>
                    <a
                      href={phone.whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#1A1A1A] dark:bg-[#C59B27] hover:bg-[#C59B27] dark:hover:bg-[#D4AF37] text-xs font-semibold text-white dark:text-[#12100E] transition-colors"
                    >
                      <MessageCircle className="w-3.5 h-3.5" />
                      <span>{t.contact.whatsappNow}</span>
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* بطاقة البريد الإلكتروني الرسمي */}
          <motion.div
            variants={fadeUpItem}
            whileHover={{ y: -4 }}
            transition={{ duration: 0.3, ease: LUXURY_EASE }}
            className="p-6 sm:p-7 rounded-3xl bg-white dark:bg-[#171513] border border-[#EAE4DC] dark:border-[#2C2723] hover:border-[#C59B27]/60 shadow-sm hover:shadow-luxury transition-all duration-300 flex flex-col justify-between"
          >
            <div>
              <div className="w-12 h-12 rounded-2xl bg-[#F4EFE4] dark:bg-[#252018] flex items-center justify-center mb-5">
                <Mail className="w-5 h-5 text-[#9A7B2C] dark:text-[#D4AF37]" />
              </div>
              <h3
                className={`text-lg font-bold text-[#1A1A1A] dark:text-[#F5F2EB] mb-2 ${
                  lang === 'en' ? 'font-playfair' : 'font-cairo'
                }`}
              >
                {t.contact.emailLabel}
              </h3>
              <p
                dir="ltr"
                className="text-sm sm:text-base font-semibold text-[#5C5852] dark:text-[#B5AEA4] break-all mb-6 text-start"
              >
                {contactInfo.email}
              </p>
            </div>

            <a
              href={`mailto:${contactInfo.email}`}
              className="inline-flex items-center justify-center gap-2 w-full py-3.5 px-5 rounded-full bg-[#1A1A1A] dark:bg-[#C59B27] hover:bg-[#C59B27] dark:hover:bg-[#D4AF37] text-white dark:text-[#12100E] text-sm font-semibold transition-colors duration-300"
            >
              <Mail className="w-4 h-4" />
              <span>{t.contact.sendEmail}</span>
            </a>
          </motion.div>

          {/* بطاقة الحساب الرسمي على فيسبوك */}
          <motion.div
            variants={fadeUpItem}
            whileHover={{ y: -4 }}
            transition={{ duration: 0.3, ease: LUXURY_EASE }}
            className="p-6 sm:p-7 rounded-3xl bg-white dark:bg-[#171513] border border-[#EAE4DC] dark:border-[#2C2723] hover:border-[#C59B27]/60 shadow-sm hover:shadow-luxury transition-all duration-300 flex flex-col justify-between"
          >
            <div>
              <div className="w-12 h-12 rounded-2xl bg-[#F4EFE4] dark:bg-[#252018] flex items-center justify-center mb-5">
                <ExternalLink className="w-5 h-5 text-[#9A7B2C] dark:text-[#D4AF37]" />
              </div>
              <h3
                className={`text-lg font-bold text-[#1A1A1A] dark:text-[#F5F2EB] mb-2 ${
                  lang === 'en' ? 'font-playfair' : 'font-cairo'
                }`}
              >
                {t.contact.facebookLabel}
              </h3>
              <p
                dir="ltr"
                className="text-sm text-[#5C5852] dark:text-[#B5AEA4] break-all mb-6 text-start"
              >
                facebook.com/amr.mourad.79
              </p>
            </div>

            <a
              href={contactInfo.facebook}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 w-full py-3.5 px-5 rounded-full bg-white dark:bg-[#1E1B18] border border-[#EAE4DC] dark:border-[#2C2723] hover:border-[#C59B27] text-[#1A1A1A] dark:text-[#F5F2EB] text-sm font-semibold transition-colors duration-300"
            >
              <span>{t.contact.visitFacebook}</span>
              <ExternalLink className="w-4 h-4 text-[#9A7B2C] dark:text-[#D4AF37]" />
            </a>
          </motion.div>
        </motion.div>

        {/* الشريط السفلي للتذييل (Footer Bar) */}
        <div className="pt-8 border-t border-[#EAE4DC] dark:border-[#2C2723] flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-start">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-full bg-white dark:bg-[#171513] border border-[#C59B27]/50 flex items-center justify-center">
              <span className="font-playfair font-bold text-xs text-[#9A7B2C] dark:text-[#D4AF37]">
                AM
              </span>
            </div>
            <span className="text-xs sm:text-sm font-medium text-[#5C5852] dark:text-[#B5AEA4]">
              {t.contact.footerNote}
            </span>
          </div>

          <p className="text-xs sm:text-sm text-[#5C5852] dark:text-[#B5AEA4]">
            {t.contact.copyright}
          </p>
        </div>
      </div>
    </footer>
  );
}
