import path from "node:path"
import { defineConfig } from "vite"
import tailwindcss from "@tailwindcss/vite"
import { tanstackRouter } from "@tanstack/router-plugin/vite"
import react from "@vitejs/plugin-react"

export default defineConfig(() => {
  const proxy = {
    "/hc": {
      target: process.env.SERVER_ORIGIN || "http://localhost:3000",
      changeOrigin: true,
      rewrite: (requestPath: string) => requestPath.replace(/^\/hc/, ""),
    },
  }

  return {
    plugins: [
      tanstackRouter({
        target: "react",
        autoCodeSplitting: true,
        quoteStyle: "double",
        semicolons: false,
      }),
      react(),
      tailwindcss(),
    ],
    resolve: {
      alias: {
        "@": path.resolve(import.meta.dirname, "./src"),
      },
    },
    server: {
      port: Number(process.env.CLIENT_PORT) || 5173,
      proxy,
    },
    preview: {
      proxy,
    },
  }
})
