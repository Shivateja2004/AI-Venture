/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#161616",
        cloud: "#f7f7f4",
        panel: "#ffffff",
        line: "#deded8",
        moss: "#687a55",
        flame: "#cf5c36",
        marine: "#246a73"
      },
      boxShadow: {
        soft: "0 18px 60px rgba(22, 22, 22, 0.08)"
      }
    }
  },
  plugins: []
};
