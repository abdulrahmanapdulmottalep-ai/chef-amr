import React, { useState, useEffect } from 'react';
import { MotionConfig } from 'framer-motion';
import { translations } from './data/translations';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import AboutSection from './components/AboutSection';
import CareerJourneySection from './components/CareerJourneySection';
import SignatureDishesSection from './components/SignatureDishesSection';
import ContactFooterSection from './components/ContactFooterSection';

// المكون الجذري للتطبيق (App)
// يدير حالة اللغة الحالية (العربية / الإنجليزية)، ويضبط اتجاه الصفحة RTL / LTR ديناميكياً، ويجمع كافة أقسام المعرض
export default function App() {
  // حالة اللغة الحالية: تبدأ بالعربية مع إمكانية التبديل السلس إلى الإنجليزية
  const [lang, setLang] = useState('ar');

  // حالة الوضع المظلم / الفاتح مع الحفظ في localStorage
  const [theme, setTheme] = useState(() => {
    if (typeof window !== 'undefined') {
      return localStorage.getItem('theme') === 'dark' ? 'dark' : 'light';
    }
    return 'light';
  });

  // اختيار قاموس الترجمة المطابق للغة الحالية
  const t = translations[lang];

  // مزامنة كلاس dark على عنصر html وحفظ التفضيل
  useEffect(() => {
    const isDark = theme === 'dark';
    document.documentElement.classList.toggle('dark', isDark);
    localStorage.setItem('theme', theme);
  }, [theme]);

  // دالة التبديل بين الوضع الفاتح والمظلم
  const handleToggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  // مزامنة اتجاه الوثيقة (dir) ولغة الصفحة (lang) وعنوان المتصفح عند تغيير اللغة
  useEffect(() => {
    const dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.setAttribute('dir', dir);
    document.documentElement.setAttribute('lang', lang);
    document.title =
      lang === 'ar'
        ? 'الشيف عمرو أحمد مراد | مساعد شيف عمومي'
        : 'Chef Amr Ahmed Mourad | Executive Sous Chef Portfolio';
  }, [lang]);

  // دالة التبديل بين العربية والإنجليزية
  const handleToggleLang = () => {
    setLang((prev) => (prev === 'ar' ? 'en' : 'ar'));
  };

  return (
    // MotionConfig يحترم تفضيلات المستخدم لتقليل الحركة عند تفعيلها في نظام التشغيل
    <MotionConfig reducedMotion="user">
      <div
        dir={lang === 'ar' ? 'rtl' : 'ltr'}
        className={`min-h-screen bg-[#FAF8F5] dark:bg-[#0F0E0D] text-[#1A1A1A] dark:text-[#F5F2EB] transition-colors duration-300 ${
          lang === 'ar' ? 'font-cairo' : 'font-jakarta'
        }`}
      >
        {/* شريط التنقل العلوي الثابت */}
        <Navbar
          lang={lang}
          onToggleLang={handleToggleLang}
          theme={theme}
          onToggleTheme={handleToggleTheme}
          t={t}
        />

        {/* المحتوى الرئيسي للموقع مرتباً حسب الأقسام الخمسة */}
        <main>
          {/* ١. الواجهة الرئيسية */}
          <HeroSection lang={lang} t={t} />

          {/* ٢. نبذة عن الشيف وفلسفته */}
          <AboutSection lang={lang} t={t} />

          {/* ٣. المسيرة المهنية والوجهات السياحية */}
          <CareerJourneySection lang={lang} t={t} />

          {/* ٤. معرض الأطباق المميزة */}
          <SignatureDishesSection lang={lang} t={t} />
        </main>

        {/* ٥. التواصل المباشر والتذييل */}
        <ContactFooterSection lang={lang} t={t} />
      </div>
    </MotionConfig>
  );
}
