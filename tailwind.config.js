/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"], 
  theme: {
    extend: {
      fontFamily:{
        poppins: ["Poppins", 'serif'],
        kalpurush: ['Kalpurush', 'sans-serif'],
      },
      colors:{
        primaryClr: "#422AD5"
      }
    },
  },
  plugins: [require("daisyui")],  // Make sure this is added
};
