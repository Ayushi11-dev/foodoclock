/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        jungle: "#162127",
        brass: "#CF9D7B",
        coffee: "#724B39",
        jet: "#3A3534",
        cblack: "#0C1519",
      },
    },
  },
  plugins: [],
};
