import { CheckCircle2, LockKeyhole, Sparkles, Trophy } from 'lucide-react'
import { useApp } from '../context/AppContext'
import { achievements } from '../data/mockData'
import { Card, EmptyState, TinyPill } from '../components/ui'

export default function Achievements() {
  const { routines, habits, focusSessions, goals, journals } = useApp()
  const earnedRules = {
    'first-routine': routines.length > 0,
    'first-habit': habits.length > 0,
    'first-focus': focusSessions.length > 0,
    'first-goal': goals.length > 0,
    'first-reflection': journals.length > 0,
  }
  const items = achievements.map((achievement) => ({ ...achievement, earned: Boolean(earnedRules[achievement.id]) }))
  const unlocked = items.filter((achievement) => achievement.earned)
  const locked = items.filter((achievement) => !achievement.earned)

  return <div className="space-y-7">
    <section><p className="eyebrow">Proof of the person you are becoming</p><h2 className="page-title">Little wins, collected</h2><p className="page-copy">Begin at zero, then let the badges come from real steps you take.</p></section>
    <section className="overflow-hidden rounded-[30px] bg-[#F8E8D0] p-6 sm:p-8"><div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-center"><div><TinyPill tone="gold">Your collection</TinyPill><h3 className="mt-3 font-display text-3xl font-semibold">{unlocked.length} badges unlocked</h3><p className="mt-2 max-w-md text-sm leading-6 text-[#766B70]">The first badge unlocks as soon as you add one routine, habit, goal, focus session, or reflection.</p></div><div className="grid h-24 w-24 place-items-center rounded-[30px] bg-white/60 text-gold-400 shadow-sm"><Trophy size={42} /></div></div></section>

    <section><div className="mb-4 flex items-center justify-between"><div><p className="eyebrow">Unlocked</p><h3 className="font-display text-2xl font-semibold">Your shining moments</h3></div><TinyPill tone="green">{unlocked.length} earned</TinyPill></div>{unlocked.length ? <div className="grid gap-5 md:grid-cols-3">{unlocked.map((item, index) => <Card key={item.id} delay={index * .07} className="relative overflow-hidden text-center"><div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-rose-300 via-gold-300 to-lavender-300" /><div className="mx-auto grid h-20 w-20 place-items-center rounded-[28px] bg-[#FFF7E7] text-2xl font-display font-semibold text-gold-400">{item.icon}</div><h4 className="mt-4 font-display text-xl font-semibold">{item.title}</h4><p className="mt-1 text-sm text-[#8D838F]">{item.subtitle}</p><div className="mt-4 flex items-center justify-center gap-1 text-xs font-bold text-[#45A187]"><CheckCircle2 size={14} /> Earned</div></Card>)}</div> : <EmptyState title="No badges yet" copy="Complete your first setup step and this section will wake up." />}</section>

    <section><div className="mb-4"><p className="eyebrow">Still to bloom</p><h3 className="font-display text-2xl font-semibold">Next little milestones</h3></div>{locked.length ? <div className="grid gap-4 md:grid-cols-2">{locked.map((item) => <Card key={item.id} className="flex items-center gap-4 !bg-[#FCFAF8] opacity-75 dark:!bg-white/[.03]"><div className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-[#F1ECEE] text-xl font-display font-semibold text-[#9C929D] dark:bg-white/10">{item.icon}</div><div className="min-w-0 flex-1"><h4 className="font-display text-lg font-semibold">{item.title}</h4><p className="mt-0.5 text-sm text-[#918792]">{item.subtitle}</p></div><LockKeyhole size={17} className="text-[#B4AAB4]" /></Card>)}</div> : <EmptyState title="All starter badges unlocked" copy="You have completed the simple beginning. Keep going at your own pace." />}</section>

    <Card className="flex items-center gap-4 bg-[#F0EDFF] dark:bg-[#2D293A]"><div className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-white/70 text-lavender-500"><Sparkles size={21} /></div><div><p className="font-display text-lg font-semibold">{locked[0] ? `${locked[0].title} is your next badge.` : 'Your starter collection is complete.'}</p><p className="mt-1 text-sm text-[#827986]">{locked[0] ? locked[0].subtitle : 'Add more routines, habits, and reflections when the basics feel steady.'}</p></div></Card>
  </div>
}
