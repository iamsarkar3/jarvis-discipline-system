import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import { initialGoals, initialHabits, initialRoutines } from '../data/mockData'
import { readLocal, writeLocal } from '../lib/storage'

const AppContext = createContext(null)
const uid = () => `${Date.now()}-${Math.random().toString(16).slice(2)}`

export function AppProvider({ children }) {
  const [routines, setRoutines] = useState(() => readLocal('routines', initialRoutines))
  const [goals, setGoals] = useState(() => readLocal('goals', initialGoals))
  const [habits, setHabits] = useState(() => readLocal('habits', initialHabits))
  const [journals, setJournals] = useState(() => readLocal('journals', []))
  const [focusSessions, setFocusSessions] = useState(() => readLocal('focus-sessions', []))
  const [darkMode, setDarkMode] = useState(() => readLocal('dark-mode', false))
  const [userName, setUserName] = useState(() => readLocal('user-name', ''))
  const [toast, setToast] = useState(null)
  const [notificationPermission, setNotificationPermission] = useState(() => 'Notification' in window ? Notification.permission : 'unsupported')

  useEffect(() => writeLocal('routines', routines), [routines])
  useEffect(() => writeLocal('goals', goals), [goals])
  useEffect(() => writeLocal('habits', habits), [habits])
  useEffect(() => writeLocal('journals', journals), [journals])
  useEffect(() => writeLocal('focus-sessions', focusSessions), [focusSessions])
  useEffect(() => writeLocal('dark-mode', darkMode), [darkMode])
  useEffect(() => writeLocal('user-name', userName), [userName])
  useEffect(() => {
    document.documentElement.classList.toggle('dark', darkMode)
  }, [darkMode])
  useEffect(() => {
    if (!toast) return undefined
    const timer = setTimeout(() => setToast(null), 3200)
    return () => clearTimeout(timer)
  }, [toast])

  const notify = (message) => setToast(message)

  const toggleRoutine = (id) => {
    setRoutines((items) => items.map((routine) => routine.id === id
      ? { ...routine, status: routine.status === 'completed' ? 'upcoming' : 'completed' }
      : routine))
    notify('Lovely - your progress has been saved.')
  }

  const addRoutine = (routine) => {
    setRoutines((items) => [...items, { ...routine, id: uid(), status: 'upcoming', color: routine.color || '#8877BC' }].sort((a, b) => a.startTime.localeCompare(b.startTime)))
    notify('New routine added to your day.')
  }

  const updateRoutineStatus = (id, status) => {
    setRoutines((items) => items.map((routine) => routine.id === id ? { ...routine, status } : routine))
    notify(status === 'missed' ? 'No guilt - Aura has marked this for a gentle reset.' : 'Routine updated.')
  }

  const toggleHabit = (id) => {
    setHabits((items) => items.map((habit) => habit.id === id
      ? { ...habit, completed: !habit.completed, streak: habit.completed ? Math.max(0, habit.streak - 1) : habit.streak + 1 }
      : habit))
  }

  const addHabit = (habit) => {
    setHabits((items) => [...items, { ...habit, id: uid(), streak: 0, completed: false, checks: Array(30).fill(0) }])
    notify('Your new habit is ready to bloom.')
  }

  const addGoal = (goal) => {
    setGoals((items) => [...items, { ...goal, id: uid(), progress: 0, color: '#8877BC' }])
    notify('A beautiful new goal is on your map.')
  }

  const updateGoalProgress = (id, increment) => {
    setGoals((items) => items.map((goal) => goal.id === id ? { ...goal, progress: Math.min(goal.target, Math.max(0, goal.progress + increment)) } : goal))
  }

  const saveJournal = (entry) => {
    const today = new Date().toISOString().slice(0, 10)
    setJournals((items) => [{ id: uid(), date: today, ...entry }, ...items.filter((item) => item.date !== today)])
    notify('Reflection saved. You showed up for yourself today.')
  }

  const addFocusSession = (session) => {
    setFocusSessions((items) => [{ id: uid(), date: new Date().toDateString(), ...session }, ...items])
    notify(`${session.minutes} mindful minutes added to your day.`)
  }

  const requestNotifications = async () => {
    if (!('Notification' in window)) return notify('Notifications are not available in this browser.')
    const permission = await Notification.requestPermission()
    setNotificationPermission(permission)
    if (permission === 'granted') {
      new Notification('Aura is ready', { body: 'Your gentle routine reminders are on.' })
      notify('Gentle reminders are switched on.')
    } else notify('No problem. You can enable reminders later in Settings.')
  }

  const values = useMemo(() => {
    const completedTasks = routines.filter((routine) => routine.status === 'completed').length
    const completedHabits = habits.filter((habit) => habit.completed).length
    const taskRate = routines.length ? completedTasks / routines.length : 0
    const habitRate = habits.length ? completedHabits / habits.length : 0
    const goalRate = goals.length ? goals.reduce((sum, goal) => sum + goal.progress / goal.target, 0) / goals.length : 0
    const focusMinutes = focusSessions.filter((session) => session.date === new Date().toDateString()).reduce((sum, item) => sum + item.minutes, 0)
    const dailyScore = Math.min(100, Math.round(taskRate * 40 + habitRate * 25 + goalRate * 20 + Math.min(focusMinutes / 90, 1) * 15))
    return { routines, goals, habits, journals, focusSessions, darkMode, userName, toast, notificationPermission, completedTasks, completedHabits, dailyScore, focusMinutes }
  }, [routines, goals, habits, journals, focusSessions, darkMode, userName, toast, notificationPermission])

  return <AppContext.Provider value={{ ...values, setDarkMode, setUserName, toggleRoutine, addRoutine, updateRoutineStatus, toggleHabit, addHabit, addGoal, updateGoalProgress, saveJournal, addFocusSession, requestNotifications, notify }}>{children}</AppContext.Provider>
}

export const useApp = () => {
  const context = useContext(AppContext)
  if (!context) throw new Error('useApp must be used within an AppProvider')
  return context
}
