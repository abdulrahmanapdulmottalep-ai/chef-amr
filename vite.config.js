import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// إعدادات أداة البناء Vite لمشروع معرض أعمال الشيف عمرو أحمد مراد
export default defineConfig({
  plugins: [react()],
  base: '/chef-amr/',
});
