/** @type {import('tailwindcss').Config} */
export default {
  content: ['./app/**/*.{js,ts,jsx,tsx}', './lib/**/*.{js,ts,jsx,tsx}', './*.{js,ts,jsx,tsx}'],
  theme: { extend: { fontFamily: { sans: ['Manrope', 'sans-serif'] } } },
  plugins: [],
};
