// src/pages/HomePage.jsx
// ❌ Проблема: moment — одна из самых тяжёлых JS-либ (72 KB gzip)
// Используется только для форматирования одной даты, хотя date-fns уже есть в проекте
import moment from 'moment'
import 'moment/locale/ru'

// ❌ Импорт ВСЕЙ библиотеки иконок вместо конкретных иконок
// react-icons/fa = весь Font Awesome = ~3000 иконок, из которых нужно 3
import * as Icons from 'react-icons/fa'

export default function HomePage() {
  const today = moment().locale('ru').format('LL')
  const lastSeen = moment().subtract(3, 'hours').fromNow()

  return (
    <div style={{ padding: 32 }}>
      <h1 style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
        <Icons.FaHome /> Home Page
      </h1>
      <p>Сегодня: {today}</p>
      <p style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
        <Icons.FaClock /> Последний визит: {lastSeen}
      </p>
      <p style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
        <Icons.FaUser /> Добро пожаловать!
      </p>
    </div>
  )
}
