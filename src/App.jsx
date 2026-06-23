import { Navigate, Route, Routes, useLocation } from 'react-router-dom'
import AppShell from './components/AppShell'
import Toast from './components/Toast'
import Dashboard from './pages/Dashboard'
import Routines from './pages/Routines'
import Goals from './pages/Goals'
import Habits from './pages/Habits'
import Focus from './pages/Focus'
import Journal from './pages/Journal'
import Insights from './pages/Insights'
import Achievements from './pages/Achievements'
import Auth, { ForgotPassword } from './pages/Auth'

function CoachRoutes() {
  return <AppShell><Routes><Route path="/" element={<Dashboard />} /><Route path="/routines" element={<Routines />} /><Route path="/goals" element={<Goals />} /><Route path="/habits" element={<Habits />} /><Route path="/focus" element={<Focus />} /><Route path="/journal" element={<Journal />} /><Route path="/insights" element={<Insights />} /><Route path="/achievements" element={<Achievements />} /></Routes></AppShell>
}

export default function App() {
  const { pathname } = useLocation()
  if (pathname === '/login') return <Auth />
  if (pathname === '/register') return <Auth mode="register" />
  if (pathname === '/forgot-password') return <ForgotPassword />
  return <><CoachRoutes /><Toast /></>
}
