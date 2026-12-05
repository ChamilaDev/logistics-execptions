import path from 'node:path'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// Long-lived vendor chunks, so app changes don't bust them and no chunk exceeds 500 kB.
const sep = String.raw`[/\\]` // path separator on POSIX or Windows
const vendor = (pkgs: string) => new RegExp(`node_modules${sep}(${pkgs})${sep}`)
const vendorChunks: Record<string, RegExp> = {
  react: vendor("react|react-dom|scheduler|react-router|react-router-dom"),
  radix: vendor("radix-ui|@radix-ui|cmdk|@floating-ui"),
  icons: vendor("lucide-react"),
  charts: vendor("recharts|d3-[a-z-]+|victory-vendor"),
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      '@': path.resolve(import.meta.dirname, './src'),
    },
  },
  build: {
    rollupOptions: {
      output: {
        manualChunks(id) {
          for (const [name, pattern] of Object.entries(vendorChunks)) {
            if (pattern.test(id)) return name
          }
          return undefined
        },
      },
    },
  },
})
