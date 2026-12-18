/** @type {import('tailwindcss').Config} */
// ملف إعدادات Tailwind CSS المخصص بالهوية البصرية الفاخرة والألوان والخطوط
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      // لوحة الألوان الفاخرة المستوحاة من الرخام الدافئ والذهب المصقول
      colors: {
        alabaster: '#FAF8F5',
        cream: '#FFFFFF',
        warmBorder: '#EAE4DC',
        charcoal: '#1A1A1A',
        slateWarm: '#5C5852',
        gold: {
          champagne: '#C59B27',
          bronze: '#9A7B2C',
          soft: '#F4EFE4',
        },
      },
      // عائلات الخطوط الإنجليزية والعربية الفاخرة
      fontFamily: {
        playfair: ['"Playfair Display"', 'Georgia', 'serif'],
        jakarta: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
        cairo: ['"Cairo"', '"Tajawal"', 'sans-serif'],
        tajawal: ['"Tajawal"', '"Cairo"', 'sans-serif'],
      },
      // ظلال ناعمة ودافئة للبطاقات الفندقية الفاخرة
      boxShadow: {
        luxury: '0 20px 50px -15px rgba(26, 26, 26, 0.08)',
        goldGlow: '0 12px 32px -8px rgba(197, 155, 39, 0.28)',
      },
    },
  },
  plugins: [],
};
