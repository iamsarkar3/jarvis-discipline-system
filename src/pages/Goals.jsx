import { useState } from 'react'
import { BookOpen, CalendarClock, ChevronRight, Dumbbell, GraduationCap, Plus, Target } from 'lucide-react'
import { useApp } from '../context/AppContext'
import Modal from '../components/Modal'
import { Card, EmptyState, ProgressBar, TinyPill } from '../components/ui'

const blankGoal = { title: '', category: 'Personal Growth', target: 30, unit: 'sessions', deadline: '', icon: 'study' }
const icons = { book: BookOpen, run: Dumbbell, study: GraduationCap }

function NewGoal({ close }) {
  const { addGoal } = useApp()
  const [form, setForm] = useState(blankGoal)
  const submit = (event) => {
    event.preventDefault()
    if (!form.title.trim() || !form.target) return
    addGoal({ ...form, target: Number(form.target), deadline: form.deadline || 'No deadline' })
    close()
  }

  return <form onSubmit={submit} className="space-y-4">
    <div><label className="field-label">What are you growing toward?</label><input required autoFocus className="field-input" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} placeholder="e.g. Learn a new language" /></div>
    <div className="grid grid-cols-2 gap-3"><div><label className="field-label">Target</label><input required min="1" type="number" className="field-input" value={form.target} onChange={(e) => setForm({ ...form, target: e.target.value })} /></div><div><label className="field-label">Unit</label><input className="field-input" value={form.unit} onChange={(e) => setForm({ ...form, unit: e.target.value })} placeholder="hours, pages..." /></div></div>
    <div className="grid grid-cols-2 gap-3"><div><label className="field-label">Category</label><select className="field-input" value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })}><option>Personal Growth</option><option>Study</option><option>Fitness</option><option>Reading</option><option>Health</option></select></div><div><label className="field-label">Deadline</label><input className="field-input" type="date" value={form.deadline} onChange={(e) => setForm({ ...form, deadline: e.target.value })} /></div></div>
    <button className="button-primary w-full justify-center"><Plus size={18} /> Create goal</button>
  </form>
}

export default function Goals() {
  const { goals, updateGoalProgress } = useApp()
  const [open, setOpen] = useState(false)
  const totalPercent = goals.length ? Math.round(goals.reduce((sum, goal) => sum + (goal.progress / goal.target) * 100, 0) / goals.length) : 0

  return <div className="space-y-7">
    <section className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end"><div><p className="eyebrow">Dream, then make it daily</p><h2 className="page-title">Goals in bloom</h2><p className="page-copy">Start with one clear target. You can add more when the first one feels steady.</p></div><button className="button-primary" onClick={() => setOpen(true)}><Plus size={18} /> New goal</button></section>

    <section className="overflow-hidden rounded-[28px] bg-[#EDE7FA] p-5 sm:p-7"><div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-center"><div><TinyPill tone="lavender">Your season of growth</TinyPill><h3 className="mt-3 font-display text-2xl font-semibold text-ink sm:text-3xl">{goals.length ? `You are ${totalPercent}% on your way.` : 'One goal is enough to begin.'}</h3><p className="mt-2 max-w-lg text-sm leading-6 text-[#716979]">Keep the first version small and honest. A goal should give your day direction, not pressure.</p></div><div className="grid h-20 w-20 shrink-0 place-items-center rounded-[26px] bg-white/70 text-lavender-500 shadow-sm"><Target size={34} /></div></div></section>

    <div className="grid gap-5 lg:grid-cols-2 xl:grid-cols-3">
      {goals.length ? goals.map((goal, index) => {
        const Icon = icons[goal.icon] || Target
        const percent = Math.round(goal.progress / goal.target * 100)
        return <Card key={goal.id} delay={index * .06} className="group overflow-hidden">
          <div className="flex items-start justify-between"><div className="grid h-11 w-11 place-items-center rounded-2xl bg-[#F7F3F4] dark:bg-white/5" style={{ color: goal.color }}><Icon size={21} /></div><TinyPill tone={percent > 70 ? 'green' : 'lavender'}>{percent}% done</TinyPill></div>
          <p className="mt-5 text-xs font-bold uppercase tracking-[.12em] text-[#978D99]">{goal.category}</p>
          <h3 className="mt-1 font-display text-xl font-semibold text-ink dark:text-white">{goal.title}</h3>
          <div className="mt-5"><div className="mb-2 flex items-baseline justify-between"><p className="text-sm font-bold" style={{ color: goal.color }}>{goal.progress} <span className="font-medium text-[#98909A]">of {goal.target} {goal.unit}</span></p><p className="text-xs text-[#8F8692]">{goal.deadline}</p></div><ProgressBar value={percent} color={goal.color} height={10} /></div>
          <div className="mt-5 flex items-center justify-between border-t border-[#F0EAE9] pt-4 dark:border-white/5"><span className="inline-flex items-center gap-1 text-xs font-semibold text-[#8E8590]"><CalendarClock size={14} /> Check in today</span><div className="flex overflow-hidden rounded-xl border border-[#EFE7E9] dark:border-white/10"><button onClick={() => updateGoalProgress(goal.id, -1)} className="px-2 py-1 text-sm text-[#928A95] hover:bg-[#F7F3F3]">-</button><button onClick={() => updateGoalProgress(goal.id, 1)} className="px-2 py-1 text-sm font-bold text-rose-500 hover:bg-rose-50">+</button></div></div>
        </Card>
      }) : <div className="lg:col-span-2 xl:col-span-3"><EmptyState title="No goals yet" copy="Pick one small direction for this season. You can always refine it later." action={<button className="button-primary" onClick={() => setOpen(true)}><Plus size={18} /> Create first goal</button>} /></div>}
    </div>

    <Card className="flex flex-col items-start gap-4 bg-[#FFF8E8] sm:flex-row sm:items-center sm:justify-between dark:bg-[#3A3021]"><div className="flex items-center gap-3"><div className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-gold-100 text-gold-400"><Target size={20} /></div><div><h3 className="font-display text-lg font-semibold">Goal tip</h3><p className="mt-0.5 text-sm text-[#817886] dark:text-[#C5BDC7]">{goals.length ? 'Update progress in tiny steps. One point added is still momentum.' : 'Begin with one goal that can be measured in simple units, like pages, minutes, or sessions.'}</p></div></div><button onClick={() => setOpen(true)} className="button-secondary whitespace-nowrap">Add goal <ChevronRight size={16} /></button></Card>
    <Modal title="A dream worth tending" isOpen={open} onClose={() => setOpen(false)}><NewGoal close={() => setOpen(false)} /></Modal>
  </div>
}
