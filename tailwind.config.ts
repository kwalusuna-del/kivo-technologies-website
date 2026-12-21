import type { Config } from "tailwindcss";
const config: Config = {
  content: ["./app/**/*.{js,ts,jsx,tsx,mdx}", "./components/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: { extend: { colors: { kivo: { red: "#8B0000", bright: "#B5121B", ink: "#090909", panel: "#111111" } } } },
  plugins: []
};
export default config;
