import { useMemo, useState } from 'react'
import { CalendarDays, Check, ChevronLeft, ChevronRight, MoreHorizontal, Plus, Search, Sparkles } from 'lucide-react'
import { useApp } from '../context/AppContext'
import { categoryOptions } from '../data/mockData'
import Modal from '../components/Modal'
import { Card, EmptyState, StatusDot, TinyPill } from '../components/ui'

const blankRoutine = { title: '', description: '', startTime: '09:00', endTime: '09:30', category: 'Personal Growth', priority: 'medium', recurring: 'Daily', reminders: [10], color: '#8877BC' }
const statusLabel = { completed: 'Completed', active: 'In progress', upcoming: 'Upcoming', missed: 'Missed' }

function AddRoutineForm({ onDone }) {
  const { addRoutine } = useApp()
  const [form, setForm] = useState(blankRoutine)
  const submit = (event) => {
    event.preventDefault()
    if (!form.title.trim()) return
    addRoutine(form)
    onDone()
  }

  return <form onSubmit={submit} className="space-y-4">
    <div><label className="field-label">Routine name</label><input required autoFocus value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} className="field-input" placeholder="e.g. Morning walk" /></div>
    <div><label className="field-label">A small intention</label><input value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} className="field-input" placeholder="What makes this meaningful?" /></div>
    <div className="grid grid-cols-2 gap-3"><div><label className="field-label">Start time</label><input type="time" value={form.startTime} onChange={(e) => setForm({ ...form, startTime: e.target.value })} className="field-input" /></div><div><label className="field-label">End time</label><input type="time" value={form.endTime} onChange={(e) => setForm({ ...form, endTime: e.target.value })} className="field-input" /></div></div>
    <div className="grid grid-cols-2 gap-3"><div><label className="field-label">Category</label><select value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} className="field-input">{categoryOptions.map((category) => <option key={category}>{category}</option>)}</select></div><div><label className="field-label">Repeats</label><select value={form.recurring} onChange={(e) => setForm({ ...form, recurring: e.target.value })} className="field-input"><option>Daily</option><option>Weekdays</option><option>Weekends</option><option>Once</option></select></div></div>
    <div><label className="field-label">Reminder</label><div className="flex gap-2">{[5, 10, 15].map((minutes) => <button type="button" key={minutes} onClick={() => setForm({ ...form, reminders: [minutes] })} className={`rounded-xl px-3 py-2 text-xs font-semibold ${form.reminders[0] === minutes ? 'bg-rose-100 text-rose-500' : 'bg-[#F6F2F3] text-[#857D88] dark:bg-white/5'}`}>{minutes} min before</button>)}</div></div>
    <button className="button-primary mt-2 w-full justify-center" type="submit"><Plus size={18} /> Add to my routine</button>
  </form>
}

export default function Routines() {
  const { routines, updateRoutineStatus } = useApp()
  const [addOpen, setAddOpen] = useState(false)
  const [filter, setFilter] = useState('All')
  const [query, setQuery] = useState('')
  const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']
  const todayIndex = (new Date().getDay() + 6) % 7
  const filtered = useMemo(() => routines.filter((routine) => (filter === 'All' || routine.status === filter.toLowerCase()) && routine.title.toLowerCase().includes(query.toLowerCase())), [routines, filter, query])
  const completeCount = routines.filter((routine) => routine.status === 'completed').length
  const completionWidth = routines.length ? (completeCount / routines.length) * 100 : 0

  return <div className="space-y-7">
    <section className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end"><div><p className="eyebrow">Your intentional day</p><h2 className="page-title">Routine timeline</h2><p className="page-copy">Begin with one time block. A simple day is easier to keep.</p></div><button className="button-primary" onClick={() => setAddOpen(true)}><Plus size={18} /> Create routine</button></section>

    <Card className="p-3 sm:p-4"><div className="flex items-center justify-between gap-2"><button className="icon-button"><ChevronLeft size={18} /></button><div className="flex min-w-0 flex-1 justify-between gap-1">{days.map((day, index) => <button key={day} className={`flex h-14 w-full max-w-[78px] flex-col items-center justify-center rounded-xl transition ${index === todayIndex ? 'bg-rose-400 text-white shadow-md shadow-rose-200' : 'text-[#8C8490] hover:bg-rose-50 dark:hover:bg-white/5'}`}><span className="text-[10px] font-bold uppercase">{day}</span><span className="mt-0.5 text-sm font-semibold">{index === todayIndex ? 'Today' : ''}</span></button>)}</div><button className="icon-button"><ChevronRight size={18} /></button></div></Card>

    <div className="grid gap-6 xl:grid-cols-[1fr_.35fr]"><Card className="p-0"><div className="border-b border-[#F1EBE8] p-4 sm:flex sm:items-center sm:justify-between sm:p-5 dark:border-white/5"><div className="flex gap-2 overflow-x-auto pb-2 sm:pb-0">{['All', 'Upcoming', 'Active', 'Completed', 'Missed'].map((item) => <button key={item} onClick={() => setFilter(item)} className={`whitespace-nowrap rounded-xl px-3 py-2 text-xs font-semibold ${filter === item ? 'bg-lavender-100 text-lavender-500 dark:bg-lavender-500/20 dark:text-lavender-200' : 'text-[#8D8490] hover:bg-[#F8F3F4] dark:hover:bg-white/5'}`}>{item}</button>)}</div><div className="relative mt-2 sm:mt-0"><Search size={15} className="absolute left-3 top-2.5 text-[#9D949F]" /><input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Find a routine" className="h-9 w-full rounded-xl bg-[#F7F3F3] pl-8 pr-3 text-xs outline-none ring-rose-200 focus:ring-2 dark:bg-white/5 sm:w-40" /></div></div>
      <div className="relative px-4 py-3 sm:px-6 sm:py-5"><div className="absolute bottom-7 left-[39px] top-7 w-px bg-[#E9E2E7] dark:bg-white/10 sm:left-[55px]" />{filtered.length ? filtered.map((routine) => <div className="relative flex gap-3 py-3 sm:gap-5 sm:py-4" key={routine.id}><div className="z-10 w-[42px] shrink-0 text-right sm:w-[54px]"><p className="text-xs font-bold text-ink dark:text-white">{new Date(`2000-01-01T${routine.startTime}`).toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' })}</p><p className="mt-0.5 text-[10px] text-[#9A919D]">{routine.endTime}</p></div><div className="z-10 mt-1.5 grid h-4 w-4 shrink-0 place-items-center rounded-full bg-[#FFFCF8] dark:bg-[#28222F]"><StatusDot status={routine.status} /></div><div className={`min-w-0 flex-1 rounded-2xl border p-3.5 transition sm:flex sm:items-center sm:justify-between ${routine.status === 'active' ? 'border-rose-200 bg-rose-50/60 dark:border-rose-500/30 dark:bg-rose-500/5' : 'border-[#F0E9E7] bg-white dark:border-white/5 dark:bg-white/[.02]'}`}><div><div className="flex flex-wrap items-center gap-2"><p className={`text-sm font-semibold ${routine.status === 'completed' ? 'text-[#9C949D] line-through' : 'text-ink dark:text-white'}`}>{routine.title}</p><TinyPill tone={routine.status === 'completed' ? 'green' : routine.status === 'active' ? 'rose' : routine.status === 'missed' ? 'rose' : 'lavender'}>{statusLabel[routine.status]}</TinyPill></div><p className="mt-1 text-xs text-[#8E8591] dark:text-[#B1A9B5]">{routine.description || routine.category} - {routine.recurring}</p></div><div className="mt-3 flex items-center gap-2 sm:mt-0">{routine.status !== 'completed' && <button onClick={() => updateRoutineStatus(routine.id, 'completed')} className="inline-flex h-8 items-center gap-1 rounded-lg bg-[#E0F4ED] px-2.5 text-[11px] font-bold text-[#388C76] hover:bg-[#CDECE2]"><Check size={13} /> Done</button>}<button onClick={() => updateRoutineStatus(routine.id, routine.status === 'missed' ? 'upcoming' : 'missed')} className="icon-button !h-8 !w-8"><MoreHorizontal size={17} /></button></div></div></div>) : <EmptyState title="Nothing here yet" copy="Add one gentle ritual to give the day a starting point." action={<button className="button-primary" onClick={() => setAddOpen(true)}><Plus size={18} /> Create routine</button>} />}</div></Card>
      <div className="space-y-5"><Card><div className="flex items-center gap-3"><div className="grid h-10 w-10 place-items-center rounded-2xl bg-rose-100 text-rose-500"><CalendarDays size={19} /></div><div><p className="text-xs text-[#8A818C]">Today's rhythm</p><p className="font-display text-xl font-semibold">{completeCount}/{routines.length} complete</p></div></div><div className="mt-4 h-2 overflow-hidden rounded-full bg-rose-100"><div className="h-full rounded-full bg-rose-400" style={{ width: `${completionWidth}%` }} /></div></Card><Card><div className="flex items-center gap-2"><div className="grid h-8 w-8 place-items-center rounded-xl bg-gold-100 text-gold-400"><Sparkles size={16} /></div><p className="font-display text-lg font-semibold">Keep it light</p></div><p className="mt-3 text-sm leading-6 text-[#817985] dark:text-[#B6AEB9]">Missed something? Reschedule it, skip it, or simply begin again. Consistency is a relationship, not a scorecard.</p></Card></div></div>
    <Modal isOpen={addOpen} onClose={() => setAddOpen(false)} title="A new little ritual"><AddRoutineForm onDone={() => setAddOpen(false)} /></Modal>
  </div>
}
