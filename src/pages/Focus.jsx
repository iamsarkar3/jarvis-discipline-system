import { useEffect, useState } from 'react'
import { Pause, Play, RotateCcw, Settings2, Sparkles, Volume2 } from 'lucide-react'
import { useApp } from '../context/AppContext'
import { Card, TinyPill } from '../components/ui'

const quotes = [
  'Give yourself permission to do one thing well.',
  'A quiet mind makes room for a brave idea.',
  'Focus is simply care, pointed in one direction.',
]

const formatTime = (seconds) => `${String(Math.floor(seconds / 60)).padStart(2, '0')}:${String(seconds % 60).padStart(2, '0')}`

export default function Focus() {
  const { routines, addFocusSession, notify } = useApp()
  const firstTask = routines.find((routine) => routine.status === 'active')?.title || routines[0]?.title || 'My first focus session'
  const [duration, setDuration] = useState(10)
  const [seconds, setSeconds] = useState(duration * 60)
  const [running, setRunning] = useState(false)
  const [task, setTask] = useState(firstTask)
  const [complete, setComplete] = useState(false)
  const total = duration * 60
  const progress = Math.min(100, ((total - seconds) / total) * 100)

  useEffect(() => {
    if (!running) return undefined
    const timer = setInterval(() => setSeconds((time) => time > 0 ? time - 1 : 0), 1000)
    return () => clearInterval(timer)
  }, [running])

  useEffect(() => {
    if (seconds === 0 && running) {
      setRunning(false)
      setComplete(true)
      addFocusSession({ minutes: duration, task })
      if ('Notification' in window && Notification.permission === 'granted') new Notification('Focus ritual complete', { body: `Beautiful work on ${task}.` })
    }
  }, [seconds, running, duration, task, addFocusSession])

  const chooseDuration = (minutes) => {
    setDuration(minutes)
    setSeconds(minutes * 60)
    setRunning(false)
    setComplete(false)
  }
  const reset = () => {
    setSeconds(duration * 60)
    setRunning(false)
    setComplete(false)
  }
  const finishEarly = () => {
    const minutes = Math.max(1, Math.round((total - seconds) / 60))
    if (minutes < 2) return notify('Give yourself a little more time to settle in.')
    setRunning(false)
    addFocusSession({ minutes, task })
    setComplete(true)
  }

  return <div className="space-y-7">
    <section className="text-center"><p className="eyebrow">A room for your attention</p><h2 className="page-title">Focus ritual</h2><p className="page-copy mx-auto">Start small. Ten protected minutes can still change the shape of a day.</p></section>
    <section className="relative overflow-hidden rounded-[34px] bg-[#28222F] px-5 py-8 text-white shadow-float sm:px-8 sm:py-11"><div className="relative mx-auto flex max-w-3xl flex-col items-center"><TinyPill tone="rose">Focus space</TinyPill><div className="mt-6 flex flex-wrap justify-center gap-2">{[10, 25, 45].map((item) => <button key={item} onClick={() => chooseDuration(item)} className={`rounded-xl px-4 py-2 text-xs font-bold transition ${duration === item ? 'bg-white text-ink shadow-md' : 'bg-white/10 text-white/70 hover:bg-white/20'}`}>{item} min</button>)}<button onClick={() => { const custom = window.prompt('Choose your focus minutes', String(duration)); if (custom && Number(custom) > 0) chooseDuration(Number(custom)) }} className="rounded-xl bg-white/10 px-4 py-2 text-xs font-bold text-white/70 hover:bg-white/20"><Settings2 size={14} className="mr-1 inline" />Custom</button></div>
      <div className="relative mt-9 grid h-[226px] w-[226px] place-items-center rounded-full sm:h-[272px] sm:w-[272px]" style={{ background: `conic-gradient(#E988A8 ${progress}%, rgba(255,255,255,.13) 0)` }}><div className="grid h-[208px] w-[208px] place-items-center rounded-full bg-[#28222F] text-center sm:h-[250px] sm:w-[250px]"><p className="text-xs font-semibold uppercase tracking-[.18em] text-white/50">{running ? 'In your flow' : complete ? 'Beautifully done' : 'Ready when you are'}</p><p className="mt-2 font-display text-6xl font-semibold tracking-tight sm:text-7xl">{formatTime(seconds)}</p><p className="mt-1 max-w-[150px] truncate text-xs text-white/55">{task}</p></div></div>
      <div className="mt-8 flex items-center gap-3">{!complete && <button onClick={() => setRunning(!running)} className="grid h-14 w-14 place-items-center rounded-2xl bg-rose-400 text-white shadow-lg shadow-rose-500/30 transition hover:scale-105">{running ? <Pause size={23} fill="currentColor" /> : <Play size={23} fill="currentColor" className="ml-0.5" />}</button>}<button onClick={reset} className="grid h-12 w-12 place-items-center rounded-2xl bg-white/10 text-white/80 hover:bg-white/20"><RotateCcw size={19} /></button>{running && <button onClick={finishEarly} className="rounded-xl px-3 py-2 text-xs font-semibold text-white/60 hover:bg-white/10 hover:text-white">End and save</button>}{complete && <button onClick={reset} className="button-primary">Start another</button>}</div>
      <div className="mt-8 flex max-w-lg items-start gap-3 rounded-2xl bg-white/[.07] p-3.5 text-left"><Sparkles size={17} className="mt-0.5 shrink-0 text-gold-300" /><p className="font-display text-sm leading-6 text-white/80">{quotes[Math.floor((duration + seconds) / 30) % quotes.length]}</p></div></div></section>
    <section className="grid gap-5 lg:grid-cols-2"><Card><p className="eyebrow">Set your intention</p><h3 className="font-display text-xl font-semibold">What deserves your full attention?</h3><input value={task} onChange={(event) => setTask(event.target.value)} className="field-input mt-4" placeholder="Name your focus task" /><p className="mt-3 text-xs leading-5 text-[#8B818D]">Keep it specific and small enough for this session.</p></Card><Card className="bg-[#FFF8E8] dark:bg-[#3A3021]"><div className="flex items-center gap-3"><div className="grid h-10 w-10 place-items-center rounded-2xl bg-white/70 text-gold-400"><Volume2 size={19} /></div><div><p className="font-semibold">A gentle soundscape</p><p className="text-xs text-[#8C818B]">Soft rain and distant piano</p></div></div><div className="mt-5 flex gap-2"><button onClick={() => notify('Soundscape selected. Let it support, not distract.') } className="button-secondary">Play ambience</button><button className="button-secondary !px-3">More</button></div></Card></section>
  </div>
}
