import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        ink: "#07111f",
        mist: "#edf2fb",
        gold: "#f1c27d",
        crimson: "#d55050",
        teal: "#6dd6d6",
        slate: "#101b2c"
      },
      boxShadow: {
        halo: "0 18px 80px rgba(7, 17, 31, 0.28)"
      },
      backgroundImage: {
        grain:
          "radial-gradient(circle at top, rgba(241, 194, 125, 0.32), transparent 32%), radial-gradient(circle at bottom right, rgba(109, 214, 214, 0.18), transparent 28%)"
      }
    }
  },
  plugins: []
};

export default config;
