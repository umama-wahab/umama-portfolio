import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bone: "#F8F7F2",
        oat: "#EDEBE0",
        parchment: "#DCDAD1",
        slate: "#707575",
        charcoal: "#3C4242",
        graphite: "#1E2323",
        terracotta: "#E6B086",
        "terracotta-dark": "#CE9569",
        sage: "#C4CDC1",
        "sage-dark": "#9AA697",
      },
      fontFamily: {
        serif: ["Fraunces", "serif"],
        sans: ["IBM Plex Sans", "-apple-system", "sans-serif"],
        mono: ["IBM Plex Mono", "monospace"],
      },
      maxWidth: {
        content: "1160px",
      },
    },
  },
  plugins: [],
};
export default config;
