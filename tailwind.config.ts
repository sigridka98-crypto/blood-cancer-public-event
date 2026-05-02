import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        ink: "#111827",
        mist: "#f5f1e8",
        ember: "#b85c38",
        sand: "#e7dbc7",
        leaf: "#255f4a"
      },
      boxShadow: {
        card: "0 24px 80px rgba(17, 24, 39, 0.08)"
      },
      fontFamily: {
        sans: ["ui-sans-serif", "system-ui", "sans-serif"]
      }
    }
  },
  plugins: []
};

export default config;
