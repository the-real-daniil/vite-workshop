// ✅ Fix: moment → date-fns (уже в проекте! −70 KB gzip)
import { format, formatDistanceToNow, subHours } from 'date-fns'
import { ru } from 'date-fns/locale'

// ✅ Fix: именованный импорт → только нужные иконки попадут в бандл
import { FaHome, FaClock, FaUser } from 'react-icons/fa'

export default function HomePage() {
  const today    = format(new Date(), 'PP', { locale: ru })
  const lastSeen = formatDistanceToNow(subHours(new Date(), 3), { locale: ru, addSuffix: true })

  return (
    <div style={{ padding: 32 }}>
      <h1 style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
        <FaHome /> Home Page
      </h1>
      <p>Сегодня: {today}</p>
      <p style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
        <FaClock /> Последний визит: {lastSeen}
      </p>
      <p style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
        <FaUser /> Добро пожаловать!
      </p>
    </div>
  )
}
