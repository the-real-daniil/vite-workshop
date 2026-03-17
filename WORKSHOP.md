# 🛠 Vite Production Config Workshop

**Цель:** найти и исправить 5 проблем в конфиге Vite, которые замедляют загрузку и создают риски на проде.

**Время:** ~60 минут  
**Уровень:** Middle Frontend

---

## 🚀 Быстрый старт

```bash
cd starter
npm install
npm run build   # запомни размер бандла — потом сравним!
```

Открой `dist/` и посмотри, что сгенерировалось. Видишь один жирный `index.js`? Это проблема.

---

## 📋 Чеклист (5 проблем)

Исправляй по порядку — каждый фикс виден в `npm run build`.

---

### ✅ Задача 1 — Code Splitting (lazy loading)

**Файл:** `src/main.jsx`

**Проблема:**
```js
// Все страницы грузятся сразу при старте приложения
import HomePage from './pages/HomePage'
import DashboardPage from './pages/DashboardPage'
```

**Что плохо:** пользователь открыл главную страницу, а браузер уже скачал код Settings и Dashboard — страниц, которые он, возможно, никогда не увидит.

**Задача:** перепиши импорты через `React.lazy()` и оберни роуты в `<Suspense>`.

<details>
<summary>💡 Подсказка</summary>

```js
import { lazy, Suspense } from 'react'

const HomePage = lazy(() => import('./pages/HomePage'))
// ...

<Suspense fallback={<div>Loading...</div>}>
  <Routes>...</Routes>
</Suspense>
```
</details>

**Проверка:** после `npm run build` в `dist/assets/` должны появиться отдельные файлы для каждой страницы.

---

### ✅ Задача 2 — Vendor Chunk

**Файл:** `vite.config.js`

**Проблема:** `react`, `lodash`, `date-fns`, `axios` — всё в одном `index.js` вместе с кодом приложения.

**Что плохо:** ты поправил одну строку в компоненте → браузер перекачивает весь бандл заново (400+ KB), хотя `node_modules` не изменились.

**Задача:** добавь в `vite.config.js` → `build.rollupOptions.output.manualChunks` функцию, которая отделяет `node_modules` от кода приложения.

<details>
<summary>💡 Подсказка</summary>

```js
build: {
  rollupOptions: {
    output: {
      manualChunks: (id) => {
        if (id.includes('node_modules')) {
          return 'vendor'
        }
      }
    }
  }
}
```

**Бонус:** раздели крупные либы на отдельные чанки: `react-vendor`, `lodash-vendor`.  
Так браузер кэширует их независимо друг от друга.
</details>

**Проверка:** в `dist/assets/` должен появиться `vendor-[hash].js`.

---

### ✅ Задача 3 — Sourcemaps на проде

**Файл:** `vite.config.js`

**Проблема:**
```js
build: {
  sourcemap: true, // ← работает на любой среде
}
```

**Что плохо:**
- sourcemaps раскрывают оригинальный исходный код приложения любому, кто откроет DevTools
- увеличивают размер деплоя (`.map` файлы весят столько же, сколько сам бандл)
- замедляют сборку

**Задача:** включай sourcemaps только вне production. Используй параметр `mode`, который Vite передаёт в `defineConfig`.

<details>
<summary>💡 Подсказка</summary>

```js
// defineConfig принимает функцию!
export default defineConfig(({ mode }) => ({
  build: {
    sourcemap: mode !== 'production',
  }
}))
```
</details>

**Проверка:** `npm run build` — `.map` файлов в `dist/` быть не должно.

---

### ✅ Задача 4 — import.meta.env

**Файл:** `src/api/client.js`

**Проблема:**
```js
const BASE_URL = 'http://localhost:3000/api'  // ← захардкожено
```

**Что плохо:**
- для каждой среды (dev/staging/prod) нужно менять код руками
- риск закоммитить localhost или секреты в репозиторий
- нарушает принцип [12-factor app](https://12factor.net/config)

**Задача:**
1. Скопируй `.env.example` → `.env.local`
2. Замени захардкоженные строки на `import.meta.env.VITE_*`
3. Добавь проверку при старте: если переменная не задана — выброси ошибку

<details>
<summary>💡 Подсказка</summary>

```js
const BASE_URL = import.meta.env.VITE_API_URL

if (!BASE_URL) {
  throw new Error('VITE_API_URL is not defined. Check your .env.local')
}
```

Важно: все переменные должны начинаться с `VITE_` — иначе Vite их не передаст в браузер (защита от случайной утечки server-side секретов).
</details>

---

### ✅ Задача 5 — Bundle Analyzer

**Файл:** `vite.config.js`

**Проблема:** мы исправляем бандл вслепую. Без визуализации непонятно, что именно весит.

**Задача:**
1. Установи пакет: `npm install -D rollup-plugin-visualizer`
2. Подключи плагин в конфиге
3. Запусти `npm run build` — откроется `dist/stats.html`

<details>
<summary>💡 Подсказка</summary>

```js
import { visualizer } from 'rollup-plugin-visualizer'

plugins: [
  react(),
  visualizer({
    open: true,
    gzipSize: true,
    brotliSize: true,
    filename: 'dist/stats.html',
  }),
]
```
</details>

**Добавь в `package.json`:**
```json
"build:analyze": "vite build && open dist/stats.html"
```

---

## 🏁 Финальная проверка

После всех исправлений запусти `npm run build` и сравни:

| Метрика | До | После |
|---|---|---|
| Количество файлов в `dist/assets/` | 2 | 11+ |
| Наличие `vendor` чанка | ❌ | ✅ |
| `.map` файлы в `dist/` | ✅ (плохо) | ❌ |
| `stats.html` открывается | ❌ | ✅ |
| API URL в коде | `localhost:3000` | `import.meta.env...` |

---

## 🎯 Что это даёт в реальных проектах

| Проблема | Последствие без фикса | После фикса |
|---|---|---|
| Нет code splitting | Пользователь ждёт загрузки всего JS при первом входе | Грузится только нужная страница |
| Нет vendor chunk | При каждом деплое браузер перекачивает всё | Vendor кэшируется месяцами |
| Sourcemaps на проде | Любой видит твой исходный код в DevTools | Исходники скрыты |
| Хардкод env | Разные конфиги для разных сред = ручная работа и баги | Один код, разные `.env` файлы |
| Нет анализа | Не знаешь что весит и почему | Видишь всё на карте за 2 секунды |

---

## 📁 Структура проекта

```
workshop/
├── starter/          ← твой рабочий проект (здесь исправляй)
│   ├── vite.config.js
│   ├── src/
│   │   ├── main.jsx
│   │   ├── api/client.js
│   │   └── pages/
│   └── .env.example
└── solution/         ← смотри только после того, как решил сам!
    ├── vite.config.js
    └── src/
```

---

## 🌳 Бонус — Tree-shaking (задача #6)

После того как ты подключил visualizer и увидел карту бандла — время поговорить о том, **что именно весит**.

### Что ты увидишь в stats.html

| Модуль | Вес (gzip) | Проблема |
|---|---|---|
| `moment` | ~72 KB | Используется только для 1 форматирования |
| `lodash` | ~73 KB | Импортируется целиком через `import _ from 'lodash'` |
| `react-icons/fa` | ~80+ KB | `import * as Icons` тянет все 3000+ иконок |

Это **~225 KB лишнего** (до минификации), который пользователь качает при каждом первом визите.

---

### Фикс 1 — `moment` → `date-fns`

`date-fns` уже есть в `package.json`. Это означает, что `moment` в проекте — **дублирование**.

```js
// ❌ До
import moment from 'moment'
const today = moment().locale('ru').format('LL')

// ✅ После — те же 2 строки, минус 72 KB
import { format } from 'date-fns'
import { ru } from 'date-fns/locale'
const today = format(new Date(), 'PP', { locale: ru })
```

После замены можно удалить `moment` из `package.json`.

---

### Фикс 2 — `lodash` → `lodash-es`

`lodash` (CommonJS) не поддерживает tree-shaking — в бандл всегда попадает вся библиотека.  
`lodash-es` — это тот же lodash, но в ES Module формате. Vite умеет его shake'ать.

```bash
npm remove lodash
npm install lodash-es
```

```js
// ❌ До — весь lodash (73 KB)
import _ from 'lodash'
const total = _.sum(data)

// ✅ После — только нужные функции
import { sum, mean, max, chunk } from 'lodash-es'
const total = sum(data)
```

---

### Фикс 3 — `react-icons`: именованные импорты

`react-icons` поддерживает tree-shaking через именованные импорты. Но `import * as Icons` ломает это.

```js
// ❌ До — все 3000+ иконок
import * as Icons from 'react-icons/fa'
<Icons.FaHome />

// ✅ После — только 3 иконки
import { FaHome, FaClock, FaUser } from 'react-icons/fa'
<FaHome />
```

---

### Итог после всех фиксов

```
До:  index.js ~540 KB (gzip ~184 KB) + sourcemap 4 MB
После: разбито на 11 чанков, итого ~381 KB (gzip ~129 KB), без sourcemaps
```

**-30% gzip, раздельное кэширование, нет утечки исходников** — и пользователь это почувствует.
