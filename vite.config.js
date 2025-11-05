import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import { fileURLToPath, URL } from 'node:url'

// https://vite.dev/config/
export default defineConfig({
  plugins: [vue()],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url))
    }
  },
  server: {
    port: 3000, // Changed from 3000 to 3001 to avoid port conflicts
    host: '0.0.0.0',
    strictPort: true,
    cors: true,
    allowedHosts: ['boskier-unaskingly-casen.ngrok-free.dev'],
    hmr: {
      host: 'localhost',
      port: 3000,
      protocol: 'ws'
    }
  },
  define: {
    'process.env': {}
  },
  build: {
    target: 'esnext',
    outDir: 'dist',
    assetsDir: 'assets',
    sourcemap: true,
    chunkSizeWarningLimit: 1000
  }
})
