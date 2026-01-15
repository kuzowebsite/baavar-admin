/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#FFD700',      // Алтан шаргал (Үндсэн өнгө)
        secondary: '#FF008C',    // Баавар ягаан (Тодотгох өнгө)
        'dark-gold': '#C5A600',  // Бараан алтан
        'light-gold': '#FFFACD', // Цайвар алтан
        'soft-gray': '#F8F8F8',  // Зөөлөн саарал
      },
      fontFamily: {
        // Та энд монгол фонт нэмж болно, жишээ нь:
        // sans: ['Mongolian Baiti', 'sans-serif'], 
        // Хэрэв та тодорхой монгол фонт ашиглахыг хүсвэл, эхлээд түүнийг төсөлдөө импортлох хэрэгтэй.
      }
    },
  },
  plugins: [],
}