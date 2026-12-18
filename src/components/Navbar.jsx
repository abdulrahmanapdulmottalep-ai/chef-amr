import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Globe, Menu, X } from 'lucide-react';
import { LUXURY_EASE } from '../animations/motionVariants';

// مكون شريط التنقل العلوي الثابت بتأثير الزجاج المصقول (Sticky Glassmorphism Navbar)
// يعرض شعار الحروف الأولى (AM)، وروابط التنقل السلسة، وزر التبديل المتحرك بين العربية والإنجليزية
export default function Navbar({ lang, onToggleLang, t }) {
  // حالة تتبع التمرير لتعزيز التباين والظل عند نزول المستخدم في الصفحة
  const [isScrolled, setIsScrolled] = useState(false);

  // حالة فتح وإغلاق قائمة التنقل على الشاشات الصغيرة (الموبايل)
  const [mobileOpen, setMobileOpen] = useState(false);

  // متغير تتبع القسم النشط لإبراز الرابط المناسب بصرياً
  const [activeSection, setActiveSection] = useState('hero');

  // تأثير جانبي لمراقبة موضع التمرير وتحديد القسم النشط
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 24);

      const sections = ['hero', 'about', 'journey', 'dishes', 'contact'];
      const scrollOffset = window.scrollY + 140;

      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i]);
        if (el && el.offsetTop <= scrollOffset) {
          setActiveSection(sections[i]);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // دالة التمرير السلس نحو القسم المستهدف مع إغلاق قائمة الموبايل تلقائياً
  const handleNavClick = (sectionId) => {
    setMobileOpen(false);
    const target = document.getElementById(sectionId);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        isScrolled
          ? 'bg-[#FAF8F5]/85 backdrop-blur-xl border-b border-[#EAE4DC] shadow-sm py-3'
          : 'bg-[#FAF8F5]/65 backdrop-blur-md border-b border-transparent py-4'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 flex items-center justify-between gap-4">
        {/* شعار العلامة الشخصية للشيف (AM Monogram) مع الاسم واللقب */}
        <a
          href="#hero"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick('hero');
          }}
          className="group flex items-center gap-3 focus:outline-none"
        >
          <motion.div
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.96 }}
            className="w-11 h-11 rounded-full bg-white border border-[#C59B27]/50 flex items-center justify-center shadow-sm group-hover:border-[#C59B27] group-hover:shadow-goldGlow transition-all duration-300"
          >
            <span className="font-playfair font-bold text-base tracking-wider text-[#9A7B2C]">
              AM
            </span>
          </motion.div>
          <div className="flex flex-col leading-tight">
            <span
              className={`font-bold text-sm sm:text-base text-[#1A1A1A] ${
                lang === 'en' ? 'font-playfair tracking-wide' : 'font-cairo'
              }`}
            >
              {t.nav.brandName}
            </span>
            <span className="text-[11px] sm:text-xs text-[#9A7B2C] font-medium">
              {t.nav.brandRole}
            </span>
          </div>
        </a>

        {/* روابط التنقل الرئيسية على الشاشات المتوسطة والكبيرة */}
        <nav className="hidden md:flex items-center gap-1 lg:gap-2">
          {t.nav.links.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(link.id);
                }}
                className={`relative px-3.5 py-2 text-sm font-medium rounded-full transition-colors duration-300 ${
                  isActive
                    ? 'text-[#1A1A1A]'
                    : 'text-[#5C5852] hover:text-[#1A1A1A]'
                }`}
              >
                {link.label}
                {/* شريط ذهبي متحرك أسفل الرابط النشط */}
                {isActive && (
                  <motion.span
                    layoutId="activeNavIndicator"
                    transition={{ duration: 0.35, ease: LUXURY_EASE }}
                    className="absolute inset-x-3 bottom-1 h-[2px] rounded-full bg-[#C59B27]"
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* مجموعة أزرار تبديل اللغة وزر قائمة الموبايل */}
        <div className="flex items-center gap-2.5">
          {/* زر تبديل اللغة المتحرك (العربية / EN) */}
          <motion.button
            type="button"
            onClick={onToggleLang}
            aria-label={t.nav.langAria}
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.95 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-[#EAE4DC] hover:border-[#C59B27] text-xs sm:text-sm font-semibold text-[#1A1A1A] shadow-sm transition-colors duration-300"
          >
            <Globe className="w-4 h-4 text-[#C59B27]" />
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={lang}
                initial={{ opacity: 0, y: -6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 6 }}
                transition={{ duration: 0.2 }}
              >
                {t.nav.langButton}
              </motion.span>
            </AnimatePresence>
          </motion.button>

          {/* زر فتح وإغلاق قائمة الموبايل */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle Menu"
            className="md:hidden w-10 h-10 rounded-full bg-white border border-[#EAE4DC] flex items-center justify-center text-[#1A1A1A] hover:border-[#C59B27] transition-colors"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* القائمة المنسدلة للشاشات الصغيرة بتأثير حركة ناعم */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: LUXURY_EASE }}
            className="md:hidden overflow-hidden bg-[#FAF8F5]/95 backdrop-blur-xl border-b border-[#EAE4DC]"
          >
            <div className="px-4 py-4 flex flex-col gap-1.5">
              {t.nav.links.map((link) => (
                <a
                  key={link.id}
                  href={`#${link.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(link.id);
                  }}
                  className={`px-4 py-2.5 rounded-xl text-sm font-semibold transition-colors ${
                    activeSection === link.id
                      ? 'bg-white text-[#9A7B2C] border border-[#EAE4DC]'
                      : 'text-[#5C5852] hover:bg-white/60 hover:text-[#1A1A1A]'
                  }`}
                >
                  {link.label}
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
