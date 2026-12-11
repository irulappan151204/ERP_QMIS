import { defineConfig } from 'vite'
import react, { reactCompilerPreset } from '@vitejs/plugin-react'
import babel from '@rolldown/plugin-babel'
import tailwindcss from '@tailwindcss/vite'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))

// https://vite.dev/config/
export default defineConfig({
  resolve: {
    alias: [
      { find: /^@\/(.*)/, replacement: path.resolve(__dirname, 'src/$1') },
      { find: /^(.*)[/\\]Context[/\\](.*)$/, replacement: '$1/context/$2' },
    ],
  },
  plugins: [
    react(),
    tailwindcss(),
    babel({ presets: [reactCompilerPreset()] })
  ],
  optimizeDeps: {
    include: [
      'react',
      'react-dom',
      'react-dom/client',
      'react-router-dom',
      'lucide-react',
      'react-toastify',
      'echarts',
      'echarts-for-react',
      'react-datepicker',
      'react-select',
      'date-fns',
      'leaflet',
      'react-leaflet',
      'html5-qrcode',
      'tslib',
    ],
  },
  build: {
    chunkSizeWarningLimit: 1000,
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('node_modules')) {
            if (id.includes('react') || id.includes('react-dom') || id.includes('react-router')) {
              return 'vendor-react'
            }
            if (id.includes('lucide-react')) {
              return 'vendor-icons'
            }
            if (id.includes('echarts')) {
              return 'vendor-echarts'
            }
            if (id.includes('leaflet')) {
              return 'vendor-leaflet'
            }
            if (id.includes('html5-qrcode')) {
              return 'vendor-qr'
            }
            if (id.includes('react-datepicker') || id.includes('date-fns') || id.includes('react-select')) {
              return 'vendor-inputs'
            }
            return 'vendor'
          }
        }
      }
    }
  }
})
