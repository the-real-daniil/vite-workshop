import React, { lazy, Suspense } from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import './index.css'

// ✅ Fix #1: lazy imports — каждая страница становится отдельным чанком
// Код страницы грузится только когда пользователь переходит на неё
const HomePage      = lazy(() => import('./pages/HomePage'))
const DashboardPage = lazy(() => import('./pages/DashboardPage'))
const ProfilePage   = lazy(() => import('./pages/ProfilePage'))
const SettingsPage  = lazy(() => import('./pages/SettingsPage'))

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      {/* Suspense обязателен для lazy-компонентов */}
      <Suspense fallback={<div>Loading...</div>}>
        <Routes>
          <Route path="/"          element={<HomePage />} />
          <Route path="/dashboard" element={<DashboardPage />} />
          <Route path="/profile"   element={<ProfilePage />} />
          <Route path="/settings"  element={<SettingsPage />} />
        </Routes>
      </Suspense>
    </BrowserRouter>
  </React.StrictMode>
)
