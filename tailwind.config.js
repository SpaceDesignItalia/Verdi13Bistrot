import { nextui } from "@nextui-org/react";

/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
    "./node_modules/@nextui-org/theme/dist/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {},
  },
  darkMode: "class",
  plugins: [
    nextui({
      themes: {
        light: {
          colors: {
            primary: {
              DEFAULT: "#B77539",
              foreground: "#ffffff",
            },
            secondary: {
              DEFAULT: "#332F29",
              foreground: "#ffffff",
            },
            tertiary: {
              DEFAULT: "#F9EED3",
              foreground: "#332F29",
            },
            focus: "#B77539",
          },
        },
      },
    }),
  ],
};
