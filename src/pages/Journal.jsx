import { useMemo, useState } from 'react'
import { BookHeart, ChevronLeft, ChevronRight, Save, Sparkles } from 'lucide-react'
import { useApp } from '../context/AppContext'
import { Card, TinyPill } from '../components/ui'

const prompts = [
  { key: 'wentWell', title: 'What went well today?', subtitle: 'Let yourself notice the good, even if it felt small.', emoji: '☀️' },
  { key: 'difficult', title: 'What was difficult?', subtitle: 'Name it gently. There is no need to solve it all here.', emoji: '☁️' },
  { key: 'grateful', title: 'What are you grateful for?', subtitle: 'A moment, a person, a small ordinary miracle.', emoji: '🌷' },
  { key: 'tomorrow', title: 'What would help tomorrow feel softer?', subtitle: 'Offer your future self one thoughtful kindness.', emoji: '🌙' },
]

export default function Journal() {
  const { journals, saveJournal } = useApp()
  const today = new Date().toISOString().slice(0, 10)
  const existing = journals.find((entry) => entry.date === today)
  const [entries, setEntries] = useState(() => existing || { wentWell: '', difficult: '', grateful: '', tomorrow: '' })
  const [mood, setMood] = useState(existing?.mood || 'Peaceful')
  const savedCount = Object.values(entries).filter(Boolean).length
  const submit = () => saveJournal({ ...entries, mood })
  return <div className="space-y-7"><section className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end"><div><p className="eyebrow">A soft landing for your thoughts</p><h2 className="page-title">Daily reflection</h2><p className="page-copy">There’s nothing to perform here. Just a little room to listen to yourself.</p></div><div className="flex items-center gap-2"><button className="icon-button"><ChevronLeft size={18} /></button><span className="rounded-xl bg-lavender-100 px-3 py-2 text-xs font-bold text-lavender-500 dark:bg-lavender-500/15 dark:text-lavender-200">Today</span><button className="icon-button"><ChevronRight size={18} /></button></div></section>
    <section className="rounded-[28px] bg-gradient-to-r from-[#F6EAF0] to-[#EEE9FF] p-5 sm:p-7"><div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-center"><div><TinyPill tone="rose">Wednesday evening</TinyPill><h3 className="mt-3 font-display text-2xl font-semibold sm:text-3xl">How are you arriving today?</h3><p className="mt-1 text-sm text-[#746B78]">Pick the feeling that’s closest — no overthinking needed.</p></div><div className="flex flex-wrap gap-2">{['Peaceful', 'Energised', 'Tender', 'Proud', 'Tired'].map((item) => <button onClick={() => setMood(item)} key={item} className={`rounded-xl px-3 py-2 text-xs font-bold transition ${mood === item ? 'bg-white text-rose-500 shadow-sm' : 'bg-white/45 text-[#817886] hover:bg-white/80'}`}>{item}</button>)}</div></div></section>
    <section className="grid gap-5 lg:grid-cols-2">{prompts.map((prompt, index) => <Card key={prompt.key} delay={index * .05}><div className="flex items-start gap-3"><span className="grid h-10 w-10 shrink-0 place-items-center rounded-2xl bg-[#FBF5F5] text-lg dark:bg-white/5">{prompt.emoji}</span><div><h3 className="font-display text-lg font-semibold">{prompt.title}</h3><p className="mt-1 text-xs leading-5 text-[#8C828E]">{prompt.subtitle}</p></div></div><textarea value={entries[prompt.key]} onChange={(event) => setEntries({ ...entries, [prompt.key]: event.target.value })} className="journal-input mt-4" rows="4" placeholder="Write freely…" /></Card>)}</section>
    <section className="flex flex-col gap-4 rounded-[25px] border border-[#F0E5E7] bg-white p-4 shadow-soft dark:border-white/5 dark:bg-[#28222F] sm:flex-row sm:items-center sm:justify-between sm:p-5"><div className="flex items-center gap-3"><div className="grid h-10 w-10 place-items-center rounded-2xl bg-lavender-100 text-lavender-500"><BookHeart size={19} /></div><div><p className="font-semibold">{savedCount} reflections ready</p><p className="text-xs text-[#908692]">Your words are private, and saved on this device.</p></div></div><button className="button-primary justify-center" onClick={submit}><Save size={17} /> Save today’s reflection</button></section>
    {journals.length > 0 && <section><p className="eyebrow">Your story, lately</p><h3 className="mb-4 font-display text-2xl font-semibold">Past reflections</h3><div className="grid gap-3 md:grid-cols-2">{journals.slice(0, 2).map((entry) => <Card key={entry.id} className="!p-4"><div className="flex justify-between"><p className="text-xs font-bold text-lavender-500">{entry.date}</p><TinyPill tone="lavender">{entry.mood}</TinyPill></div><p className="mt-3 line-clamp-2 font-display text-sm leading-6">{entry.wentWell || entry.grateful || 'A quiet reflection.'}</p></Card>)}</div></section>}
  </div>
}
