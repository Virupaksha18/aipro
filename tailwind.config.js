module.exports = {
  content: ["./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      keyframes: {
        fadeUp: {
          "0%": {
  opacity: "0", transform: "translateY(10px)" },
  "100%":{ opacity: "1", transform: "translateY(0)" },
},

          },
          animation: {
            fadeUp: "fadeUp 1s ease forwards",
          },
        },
      },
  plugins: [],
};
