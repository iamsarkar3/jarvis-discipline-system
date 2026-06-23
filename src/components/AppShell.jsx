import { AnimatePresence, motion } from 'framer-motion'
import { Bell, CalendarDays, ChartNoAxesCombined, CheckSquare, Home, Menu, Moon, NotebookPen, Search, Sparkles, Sun, Target, Timer, Trophy, UserRound, X } from 'lucide-react'
import { NavLink, useLocation } from 'react-router-dom'
import { useState } from 'react'
import { useApp } from '../context/AppContext'

const navItems = [
  { to: '/', label: 'Today', icon: Home, end: true },
  { to: '/routines', label: 'Routines', icon: CalendarDays },
  { to: '/goals', label: 'Goals', icon: Target },
  { to: '/habits', label: 'Habits', icon: CheckSquare },
  { to: '/focus', label: 'Focus', icon: Timer },
  { to: '/journal', label: 'Journal', icon: NotebookPen },
  { to: '/insights', label: 'Insights', icon: ChartNoAxesCombined },
  { to: '/achievements', label: 'Achievements', icon: Trophy },
]

function Brand() {
  return <div className="flex items-center gap-3 px-2">
    <div className="grid h-10 w-10 place-items-center rounded-2xl bg-rose-400 text-white shadow-soft"><Sparkles size={18} /></div>
    <div><p className="font-display text-lg font-semibold tracking-tight text-ink dark:text-white">JARVIS</p><p className="-mt-0.5 text-[10px] font-semibold uppercase tracking-[0.18em] text-lavender-500">Daily Coach</p></div>
  </div>
}

function NavList({ close }) {
  return <nav className="mt-8 space-y-1">{navItems.map(({ to, label, icon: Icon, end }) => <NavLink key={to} to={to} end={end} onClick={close} className={({ isActive }) => `group flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition ${isActive ? 'bg-rose-100 text-rose-500 dark:bg-white/10 dark:text-rose-200' : 'text-[#726C79] hover:bg-white/60 hover:text-ink dark:text-[#B9B2C0] dark:hover:bg-white/5 dark:hover:text-white'}`}>
    <Icon size={18} strokeWidth={2} />{label}
  </NavLink>)}</nav>
}

function Sidebar() {
  return <aside className="fixed inset-y-0 left-0 z-40 hidden w-[244px] flex-col border-r border-white/70 bg-[#FBF8F4]/90 px-4 py-7 backdrop-blur-xl dark:border-white/5 dark:bg-[#211D28]/90 lg:flex">
    <Brand />
    <NavList />
    <div className="mt-auto rounded-2xl bg-lavender-100/75 p-4 dark:bg-white/5">
      <div className="mb-2 flex items-center gap-2 text-lavender-500"><Sparkles size={16} /><span className="text-xs font-semibold">Aura's gentle note</span></div>
      <p className="font-display text-sm leading-5 text-ink dark:text-white">Small steps, kept kindly, make a beautiful life.</p>
    </div>
  </aside>
}

function MobileMenu({ isOpen, onClose }) {
  return <AnimatePresence>{isOpen && <><motion.div className="fixed inset-0 z-50 bg-ink/25 backdrop-blur-sm lg:hidden" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose} />
    <motion.aside className="fixed inset-y-0 left-0 z-[60] w-[278px] bg-[#FBF8F4] px-5 py-7 shadow-float dark:bg-[#211D28] lg:hidden" initial={{ x: -300 }} animate={{ x: 0 }} exit={{ x: -300 }} transition={{ type: 'spring', damping: 28, stiffness: 260 }}>
      <div className="flex items-center justify-between"><Brand /><button onClick={onClose} className="icon-button"><X size={19} /></button></div><NavList close={onClose} />
    </motion.aside></>}</AnimatePresence>
}

function Topbar({ onMenu }) {
  const { darkMode, setDarkMode, requestNotifications, notificationPermission, userName } = useApp()
  const [searchOpen, setSearchOpen] = useState(false)
  const location = useLocation()
  const current = navItems.find((item) => item.to === location.pathname) || navItems[0]

  return <header className="sticky top-0 z-30 flex h-[76px] items-center justify-between border-b border-[#EEE8E2]/80 bg-[#FFFCF8]/80 px-4 backdrop-blur-lg dark:border-white/5 dark:bg-[#1B1721]/80 sm:px-7 lg:pl-8 lg:pr-10">
    <div className="flex items-center gap-3"><button className="icon-button lg:hidden" onClick={onMenu}><Menu size={20} /></button><div><p className="text-xs font-medium text-[#8B8492] dark:text-[#B3ABB9]">Your calm space</p><h1 className="font-display text-xl font-semibold text-ink dark:text-white">{current.label}</h1></div></div>
    <div className="flex items-center gap-2 sm:gap-3">
      <div className={`relative hidden sm:block ${searchOpen ? 'w-52' : 'w-10'} transition-all duration-300`}><button className="icon-button absolute right-0 z-10" onClick={() => setSearchOpen(!searchOpen)}><Search size={19} /></button>{searchOpen && <input autoFocus placeholder="Search your day" className="h-10 w-full rounded-xl border border-lavender-200 bg-white pl-3 pr-10 text-sm outline-none dark:border-white/10 dark:bg-white/5" />}</div>
      <button onClick={() => setDarkMode(!darkMode)} className="icon-button" aria-label="Toggle theme">{darkMode ? <Sun size={18} /> : <Moon size={18} />}</button>
      <button onClick={requestNotifications} className={`icon-button relative ${notificationPermission === 'granted' ? 'text-rose-500' : ''}`} aria-label="Enable notifications"><Bell size={18} />{notificationPermission !== 'granted' && <span className="absolute right-2 top-2 h-1.5 w-1.5 rounded-full bg-rose-400" />}</button>
      <div className="ml-1 flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-br from-rose-200 to-lavender-200 font-display text-sm font-semibold text-ink" aria-label={userName || 'User'}>{userName ? userName.trim().charAt(0).toUpperCase() : <UserRound size={17} />}</div>
    </div>
  </header>
}

function BottomNav() {
  const items = navItems.slice(0, 5)
  return <nav className="fixed bottom-0 inset-x-0 z-40 flex h-[68px] items-center justify-around border-t border-[#EEE8E2] bg-[#FFFCF8]/95 px-2 backdrop-blur-xl dark:border-white/5 dark:bg-[#211D28]/95 lg:hidden">{items.map(({ to, icon: Icon, label, end }) => <NavLink key={to} to={to} end={end} className={({ isActive }) => `flex min-w-[50px] flex-col items-center gap-1 text-[9px] font-semibold ${isActive ? 'text-rose-500' : 'text-[#928A96] dark:text-[#AFA7B3]'}`}><Icon size={19} strokeWidth={2} /><span>{label}</span></NavLink>)}</nav>
}

export default function AppShell({ children }) {
  const [menuOpen, setMenuOpen] = useState(false)
  return <div className="min-h-screen bg-[#FFFCF8] text-ink transition-colors duration-300 dark:bg-[#1B1721] dark:text-white">
    <Sidebar /><MobileMenu isOpen={menuOpen} onClose={() => setMenuOpen(false)} />
    <main className="min-h-screen lg:ml-[244px]"><Topbar onMenu={() => setMenuOpen(true)} />
      <div className="mx-auto max-w-[1520px] px-4 pb-24 pt-6 sm:px-7 sm:pt-8 lg:px-9 lg:pb-10">{children}</div>
    </main><BottomNav />
  </div>
}
