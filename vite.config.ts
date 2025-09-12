import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import svgr from "vite-plugin-svgr";
import path from "path";
import tailwindcss from "@tailwindcss/vite";

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), svgr(), tailwindcss()],
  resolve: {
    alias: {
      "@": path.join(__dirname, "src"),
    },
  },
  server: {
    port: 8000, // 👈 change this to whatever port you want
    // strictPort: true, // 👈 uncomment to make it fail if port is busy
    // host: "0.0.0.0", // 👈 use this if you want to access from LAN / other devices
  },
  preview: {
    port: 5173, // 👈 port used when running `vite preview`
  },
});
