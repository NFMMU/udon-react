/** @type {import('tailwindcss').Config} */
import animate from "tailwindcss-animate";
import udonPreset from "./src/tailwind-preset";

export default {
  content: ["./src/**/*.{ts,tsx}", "./.storybook/**/*.{ts,tsx}"],
  presets: [udonPreset],
  theme: {
    extend: {},
  },
  plugins: [animate],
};
