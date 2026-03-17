import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// TODO: ученик должен найти и исправить все проблемы в этом файле
export default defineConfig({
  plugins: [react()],

  build: {
    // ❌ Проблема #3: sourcemaps на проде — утечка исходников
    sourcemap: true,

    // ❌ Проблема #1 и #2: нет rollupOptions — нет code splitting, нет vendor chunk
    // всё сваливается в один index.js
  },

  // ❌ Проблема #4: захардкоженные значения вместо import.meta.env
  // (смотри src/api/client.js)

  // ❌ Проблема #5: нет анализа бандла
  // (rollup-plugin-visualizer не подключён)
})
