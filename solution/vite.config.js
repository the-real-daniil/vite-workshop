import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { visualizer } from 'rollup-plugin-visualizer'

// ✅ Исправленный конфиг — результат воркшопа
export default defineConfig(({ mode }) => ({
  plugins: [
    react(),

    // ✅ Fix #5: анализ бандла — генерирует stats.html после build
    visualizer({
      open: true,           // открыть автоматически после сборки
      gzipSize: true,       // показать gzip-размер
      brotliSize: true,     // показать brotli-размер
      filename: 'dist/stats.html',
    }),
  ],

  build: {
    // ✅ Fix #3: sourcemaps только в dev/staging, не на проде
    sourcemap: mode !== 'production',

    rollupOptions: {
      output: {
        // ✅ Fix #2: vendor chunk — node_modules отдельно от кода приложения
        // Браузер кэширует vendor.js независимо от изменений в коде
        manualChunks: (id) => {
          if (id.includes('node_modules')) {
            // Разбиваем крупные либы на отдельные чанки для лучшего кэширования
            if (id.includes('react') || id.includes('react-dom')) return 'react-vendor'
            if (id.includes('react-router')) return 'router-vendor'
            if (id.includes('lodash')) return 'lodash-vendor'
            if (id.includes('date-fns')) return 'date-fns-vendor'
            return 'vendor' // остальные node_modules
          }
        },
      },
    },
  },
}))
