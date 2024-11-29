/** @type {import('tailwindcss').Config} */
export default {
  content: ["./src/**/*.{js,ts,jsx,tsx}"], 
  theme: {
    extend: {
      width: {
        '11rem': '11rem',
      },
      height: {
        '2.5rem': '2.5rem',
      },
      borderRadius: {
        '1.875rem': '1.875rem',
      },
      fontFamily: {
        poppins: ["Poppins", "sans-serif"],
      },
      colors: {
        primary: "var(--color-txt-primary)",
        secondary: "var(--color-txt-secondary)",
        accent: "var(--color-accent)",
        background: "var(--color-background)",
        border: "var(--color-border-shadow)",
      },
      boxShadow: {
        even: "0 0px 4px rgba(0, 0, 0, 0.15)",
      },
    },
    plugins: [],
  },
};
