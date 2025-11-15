/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        primary: "#627EEA",
        gray: "#D9D9D9",
        "theme-black": "#02071A",
      },
      fontFamily: {
        montreal: ["neue_montrealregular"],
        montrealBold: ["neue_montrealbold"],
        montrealLight: ["neue_montreallight"],
        montrealMedium: ["neue_montrealmedium"],
        poppins: ["Poppins"],
      },
    },
  },
  plugins: [],
};
