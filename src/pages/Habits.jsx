import { useState } from 'react'
import { Check, Flame, Plus, Sparkles } from 'lucide-react'
import { useApp } from '../context/AppContext'
import Modal from '../components/Modal'
import { Card, EmptyState, ProgressRing, TinyPill } from '../components/ui'

function NewHabit({ close }) {
  const { addHabit } = useApp()
  const [title, setTitle] = useState('')
  const [category, setCategory] = useState('Personal Growth')
  const submit = (event) => {
    event.preventDefault()
    if (!title.trim()) return
    addHabit({ title, category, color: '#8877BC' })
    close()
  }

  return <form onSubmit={submit} className="space-y-4">
    <div><label className="field-label">Your tiny daily promise</label><input autoFocus required className="field-input" placeholder="e.g. Write one page" value={title} onChange={(e) => setTitle(e.target.value)} /></div>
    <div><label className="field-label">Category</label><select className="field-input" value={category} onChange={(e) => setCategory(e.target.value)}><option>Personal Growth</option><option>Health</option><option>Fitness</option><option>Reading</option><option>Mindfulness</option></select></div>
    <button className="button-primary w-full justify-center"><Plus size={18} /> Start this habit</button>
  </form>
}

export default function Habits() {
  const { habits, toggleHabit, completedHabits } = useApp()
  const [open, setOpen] = useState(false)
  const habitScore = habits.length ? Math.round(completedHabits / habits.length * 100) : 0

  return <div className="space-y-7">
    <section className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end"><div><p className="eyebrow">The little things are the big things</p><h2 className="page-title">Habit garden</h2><p className="page-copy">Start with one promise that is small enough to keep on an ordinary day.</p></div><button className="button-primary" onClick={() => setOpen(true)}><Plus size={18} /> New habit</button></section>

    <section className="grid gap-5 lg:grid-cols-[.75fr_1.25fr]"><Card className="flex flex-col items-center justify-center bg-[#FDF1F4] text-center dark:bg-[#38252D]"><ProgressRing value={habitScore} size={132} stroke={11} color="#DA6089"><div><p className="font-display text-3xl font-semibold">{habitScore}%</p><p className="text-[10px] font-bold uppercase tracking-wider text-[#928896]">today</p></div></ProgressRing><h3 className="mt-4 font-display text-xl font-semibold">{habits.length ? 'A lovely start' : 'Ready to begin'}</h3><p className="mt-1 max-w-[220px] text-sm leading-5 text-[#817784] dark:text-[#C3BBC5]">{habits.length ? `${completedHabits} of ${habits.length} promises kept today.` : 'Add one habit first. Keep it almost too easy.'}</p></Card>
      <Card className="overflow-hidden p-0"><div className="flex items-center justify-between border-b border-[#F0E9E8] p-5 dark:border-white/5"><div><p className="eyebrow !mb-1">Today's check-in</p><h3 className="font-display text-xl font-semibold">Keep your streak warm</h3></div><Sparkles size={22} className="text-rose-400" /></div>{habits.length ? <div className="divide-y divide-[#F1EAEA] dark:divide-white/5">{habits.map((habit) => <div className="flex items-center gap-3 p-4 sm:p-5" key={habit.id}><button onClick={() => toggleHabit(habit.id)} className={`grid h-9 w-9 shrink-0 place-items-center rounded-xl border-2 transition ${habit.completed ? 'border-[#57B99A] bg-[#57B99A] text-white shadow-sm' : 'border-[#DCD3D9] text-transparent hover:border-rose-300 dark:border-white/20'}`}><Check size={19} strokeWidth={3} /></button><div className="min-w-0 flex-1"><p className={`text-sm font-semibold ${habit.completed ? 'text-[#8F8691] line-through' : 'text-ink dark:text-white'}`}>{habit.title}</p><p className="mt-0.5 text-xs text-[#968D98]">{habit.category}</p></div><div className="flex items-center gap-1 text-xs font-bold text-gold-400"><Flame size={15} fill="currentColor" />{habit.streak}</div></div>)}</div> : <div className="p-5"><EmptyState title="No habits yet" copy="Choose one tiny promise. One minute still counts." action={<button className="button-primary" onClick={() => setOpen(true)}><Plus size={18} /> Create habit</button>} /></div>}</Card></section>

    {habits.length > 0 && <section><div className="mb-4"><p className="eyebrow">A month of showing up</p><h3 className="font-display text-2xl font-semibold">Your consistency map</h3></div><div className="grid gap-5 md:grid-cols-2">{habits.map((habit, index) => <Card key={habit.id} delay={index * .05}><div className="flex items-start justify-between"><div><p className="font-semibold">{habit.title}</p><p className="mt-1 text-xs text-[#908792]">{habit.streak} day current streak</p></div><TinyPill tone={habit.completed ? 'green' : 'lavender'}>{habit.completed ? 'Done today' : 'Still time'}</TinyPill></div><div className="mt-5 grid grid-cols-10 gap-1.5">{habit.checks.map((check, day) => <span key={day} title={`Day ${day + 1}`} className={`aspect-square rounded-[5px] ${check ? '' : 'bg-[#F0ECEE] dark:bg-white/10'}`} style={check ? { backgroundColor: habit.color } : {}} />)}</div><div className="mt-3 flex justify-between text-[10px] font-medium text-[#9A919D]"><span>30 days ago</span><span>Today</span></div></Card>)}</div></section>}

    <section className="rounded-[28px] bg-gradient-to-r from-[#FFF3D9] to-[#FDEAF0] p-5 sm:p-7"><div className="flex items-start gap-4"><div className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-white/70 text-gold-400"><Sparkles size={20} /></div><div><p className="eyebrow !mb-1 text-gold-400">A small nudge</p><h3 className="font-display text-xl font-semibold">{habits.length ? 'Attach the habit to a moment that already exists.' : 'Make the first habit smaller than your ambition.'}</h3><p className="mt-1 text-sm leading-6 text-[#766D77]">{habits.length ? 'After tea, after brushing, after opening your notebook: simple cues make habits easier to remember.' : 'A starter habit should take less than two minutes. It is a doorway, not a test.'}</p></div></div></section>
    <Modal title="Plant a tiny promise" isOpen={open} onClose={() => setOpen(false)}><NewHabit close={() => setOpen(false)} /></Modal>
  </div>
}
