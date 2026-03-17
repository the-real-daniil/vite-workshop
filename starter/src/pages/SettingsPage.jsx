// src/pages/SettingsPage.jsx
import _ from 'lodash'
import { FaCog, FaBell, FaShieldAlt, FaPalette } from 'react-icons/fa'

const sections = [
  { icon: FaCog,      title: 'Основные',         desc: 'Язык, регион, часовой пояс' },
  { icon: FaBell,     title: 'Уведомления',       desc: 'Email, push, Telegram' },
  { icon: FaShieldAlt, title: 'Безопасность',     desc: '2FA, сессии, пароль' },
  { icon: FaPalette,  title: 'Интерфейс',         desc: 'Тема, шрифт, плотность' },
]

export default function SettingsPage() {
  const titles = sections.map(s => _.startCase(s.title))

  return (
    <div style={{ padding: 32 }}>
      <h1 style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
        <FaCog /> Настройки
      </h1>
      <div style={{ marginTop: 24, display: 'grid', gap: 12 }}>
        {sections.map((s, i) => {
          const Icon = s.icon
          return (
            <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 16, padding: '14px 18px', border: '1px solid #e5e7eb', borderRadius: 10 }}>
              <Icon size={20} color="#6366f1" />
              <div>
                <div style={{ fontWeight: 600 }}>{titles[i]}</div>
                <div style={{ fontSize: 13, color: '#6b7280', marginTop: 2 }}>{s.desc}</div>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
