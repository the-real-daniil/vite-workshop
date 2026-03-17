// src/pages/ProfilePage.jsx
import _ from 'lodash'
import moment from 'moment'
import { FaUserCircle, FaEnvelope, FaMapMarkerAlt, FaBriefcase } from 'react-icons/fa'

const user = {
  name: 'Алексей Петров',
  email: 'alex@example.com',
  location: 'Москва',
  role: 'Senior Frontend Engineer',
  joinedAt: '2021-03-15',
  skills: ['React', 'TypeScript', 'Vite', 'GraphQL', 'Node.js'],
}

export default function ProfilePage() {
  const since = moment(user.joinedAt).fromNow(true)
  const initials = _.words(user.name).map(w => w[0]).join('')

  return (
    <div style={{ padding: 32 }}>
      <h1 style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
        <FaUserCircle /> Профиль
      </h1>
      <div style={{ marginTop: 16 }}>
        <div style={{ fontSize: 32, fontWeight: 700, marginBottom: 4 }}>{initials}</div>
        <div style={{ fontSize: 20 }}>{user.name}</div>
        <p style={{ display: 'flex', alignItems: 'center', gap: 8, marginTop: 8 }}>
          <FaBriefcase /> {user.role}
        </p>
        <p style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <FaEnvelope /> {user.email}
        </p>
        <p style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <FaMapMarkerAlt /> {user.location}
        </p>
        <p style={{ marginTop: 8, color: '#666' }}>В команде уже {since}</p>
        <div style={{ marginTop: 16, display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          {user.skills.map(s => (
            <span key={s} style={{ background: '#eef2ff', color: '#4f46e5', padding: '4px 10px', borderRadius: 6, fontSize: 13 }}>{s}</span>
          ))}
        </div>
      </div>
    </div>
  )
}
