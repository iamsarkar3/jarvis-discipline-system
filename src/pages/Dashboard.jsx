import { ArrowRight, CalendarPlus, CheckCircle2, ChevronRight, Clock3, Flame, Plus, Sparkles, Target, Timer, TrendingUp } from 'lucide-react'
import { Link, useNavigate } from 'react-router-dom'
import { Area, AreaChart, ResponsiveContainer, Tooltip, XAxis } from 'recharts'
import { useApp } from '../context/AppContext'
import { weeklyProductivity } from '../data/mockData'
import { Card, EmptyState, ProgressBar, RoutineItem, StatIcon, TinyPill } from '../components/ui'
import SectionHeading from '../components/SectionHeading'

const dailyWords = ['a fresh start', 'one small promise', 'steady progress', 'a calmer rhythm']
const dayLabels = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']

export default function Dashboard() {
  const { routines, goals, completedTasks, completedHabits, habits, dailyScore, focusMinutes, focusSessions, toggleRoutine, userName } = useApp()
  const navigate = useNavigate()
  const now = new Date()
  const currentHour = now.getHours()
  const greeting = currentHour < 12 ? 'Good morning' : currentHour < 17 ? 'Good afternoon' : 'Good evening'
  const todayLabel = now.toLocaleDateString(undefined, { weekday: 'long', month: 'long', day: 'numeric' })
  const upcoming = routines.filter((item) => item.status !== 'completed').slice(0, 4)
  const next = routines.find((item) => item.status === 'active') || upcoming[0]
  const averageGoal = goals.length ? Math.round(goals.reduce((sum, goal) => sum + (goal.progress / goal.target) * 100, 0) / goals.length) : 0
  const currentStreak = habits.length ? Math.max(...habits.map((habit) => habit.streak || 0)) : 0
  const focusTotal = focusSessions.reduce((sum, session) => sum + session.minutes, 0)
  const setupSteps = [
    { title: 'Add one routine', copy: 'Choose one time block you want to protect today.', to: '/routines', action: 'Create routine', done: routines.length > 0, icon: CalendarPlus, tone: 'rose' },
    { title: 'Start one habit', copy: 'Pick a tiny promise that feels easy to repeat.', to: '/habits', action: 'Create habit', done: habits.length > 0, icon: CheckCircle2, tone: 'lavender' },
    { title: 'Choose one goal', copy: 'Name the bigger direction behind your daily effort.', to: '/goals', action: 'Create goal', done: goals.length > 0, icon: Target, tone: 'gold' },
  ]
  const stepsDone = setupSteps.filter((step) => step.done).length
  const hasStarted = routines.length > 0 || goals.length > 0 || habits.length > 0 || focusSessions.length > 0
  const todayWord = dailyWords[now.getDate() % dailyWords.length]
  const coachMessage = hasStarted
    ? 'Keep today simple. Finish one thing, then decide the next.'
    : 'Start with one routine, one habit, and one goal. That is enough for day one.'
  const chartData = weeklyProductivity.map((item) => item.day === dayLabels[now.getDay()] ? { ...item, score: dailyScore, focus: focusMinutes } : item)

  return <div className="space-y-7">
    <section className="overflow-hidden rounded-[30px] border border-rose-100 bg-[#FBE9EE] px-5 py-6 sm:px-8 sm:py-8 lg:px-10">
      <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
        <div>
          <div className="mb-3 flex items-center gap-2 text-rose-500"><Sparkles size={18} /><span className="text-xs font-bold uppercase tracking-[.15em]">{todayLabel}</span></div>
          <h2 className="font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl">{greeting}{userName ? `, ${userName}` : ''}</h2>
          <p className="mt-2 max-w-xl text-sm leading-6 text-[#766A75] sm:text-base">Today is for {todayWord}. You do not need a perfect system. Begin with the next useful step.</p>
        </div>
        <button onClick={() => navigate(routines.length ? '/focus' : '/routines')} className="button-primary w-full justify-center md:w-auto">
          {routines.length ? <Timer size={18} /> : <Plus size={18} />}
          {routines.length ? 'Start focus' : 'Start simple'}
        </button>
      </div>
    </section>

    {stepsDone < setupSteps.length && <section className="grid gap-4 lg:grid-cols-[.72fr_1.28fr]">
      <Card className="bg-[#FFF8E8] dark:bg-[#3A3021]">
        <TinyPill tone="gold">New here</TinyPill>
        <h3 className="mt-4 font-display text-2xl font-semibold text-ink dark:text-white">Set up only what matters first.</h3>
        <p className="mt-2 text-sm leading-6 text-[#817784] dark:text-[#C3BBC5]">{stepsDone} of {setupSteps.length} starter steps done. Keep it light and build from there.</p>
        <ProgressBar value={(stepsDone / setupSteps.length) * 100} color="#EABB63" height={9} />
      </Card>
      <div className="grid gap-4 md:grid-cols-3">
        {setupSteps.map(({ title, copy, to, action, done, icon: Icon, tone }) => <Card key={title} className="flex flex-col">
          <div className="flex items-start justify-between gap-3">
            <StatIcon type={done ? 'circle' : tone === 'gold' ? 'flame' : 'sparkle'} tone={tone} />
            {done && <TinyPill tone="green">Done</TinyPill>}
          </div>
          <h3 className="mt-4 font-display text-lg font-semibold text-ink dark:text-white">{title}</h3>
          <p className="mt-1 flex-1 text-sm leading-6 text-[#817784] dark:text-[#B9B0BD]">{copy}</p>
          <Link to={to} className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-rose-500 hover:text-rose-400"><Icon size={16} /> {done ? 'View' : action}</Link>
        </Card>)}
      </div>
    </section>}

    <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      <Card delay={.03} className="relative overflow-hidden"><div className="flex items-start justify-between"><StatIcon type="circle" tone="rose" /><TinyPill tone={dailyScore > 0 ? 'green' : 'lavender'}>{dailyScore > 0 ? 'In motion' : 'Ready'}</TinyPill></div><p className="mt-5 text-xs font-semibold text-[#918894]">TODAY'S PROGRESS</p><div className="mt-1 flex items-end gap-2"><p className="font-display text-3xl font-semibold text-ink dark:text-white">{dailyScore}%</p>{dailyScore > 0 && <span className="mb-1 flex items-center gap-0.5 text-xs font-semibold text-[#41A688]"><TrendingUp size={13} /> Today</span>}</div><ProgressBar value={dailyScore} color="#DA6089" height={7} /></Card>
      <Card delay={.08}><div className="flex items-start justify-between"><StatIcon type="sparkle" tone="lavender" /><span className="text-xs font-bold text-[#918894]">{routines.length ? 'TODAY' : 'EMPTY'}</span></div><p className="mt-5 text-xs font-semibold text-[#918894]">TASKS COMPLETED</p><p className="mt-1 font-display text-3xl font-semibold text-ink dark:text-white"><span>{completedTasks}</span><span className="text-lg text-[#AAA0AA]"> / {routines.length}</span></p><p className="mt-1 text-xs text-[#847C88]">{routines.length ? `${routines.length - completedTasks} gentle steps left` : 'Add one routine to begin'}</p></Card>
      <Card delay={.13}><div className="flex items-start justify-between"><StatIcon type="flame" tone="gold" /><Flame size={18} className="text-gold-400" /></div><p className="mt-5 text-xs font-semibold text-[#918894]">CURRENT STREAK</p><p className="mt-1 font-display text-3xl font-semibold text-ink dark:text-white">{currentStreak} <span className="text-lg text-[#AAA0AA]">days</span></p><p className="mt-1 text-xs text-[#847C88]">{habits.length ? 'Your habit rhythm so far' : 'Start one habit first'}</p></Card>
      <Card delay={.18}><div className="flex items-start justify-between"><StatIcon type="play" tone="green" /><Timer size={18} className="text-[#388C76]" /></div><p className="mt-5 text-xs font-semibold text-[#918894]">FOCUS TIME</p><p className="mt-1 font-display text-3xl font-semibold text-ink dark:text-white">{focusMinutes} <span className="text-lg text-[#AAA0AA]">min</span></p><p className="mt-1 text-xs text-[#847C88]">{focusTotal ? `${focusTotal} min protected overall` : 'Try a short focus ritual'}</p></Card>
    </section>

    <section className="grid gap-6 xl:grid-cols-[1.15fr_.85fr]">
      <Card className="p-5 sm:p-6"><SectionHeading eyebrow="Your day" title="Today's flow" action={<Link className="inline-flex items-center gap-1 text-xs font-bold text-rose-500 hover:text-rose-400" to="/routines">View timeline <ChevronRight size={15} /></Link>} />
        {routines.length > 0 ? <>
          <div className="mb-5 flex items-center justify-between rounded-2xl bg-lavender-50 p-3 dark:bg-white/5"><div className="flex items-center gap-3"><div className="grid h-9 w-9 place-items-center rounded-xl bg-white text-lavender-500 shadow-sm dark:bg-white/10"><Clock3 size={18} /></div><div><p className="text-xs text-[#8A828E]">Next up</p><p className="text-sm font-semibold text-ink dark:text-white">{next?.title || 'A little breathing room'}</p></div></div><span className="font-display text-lg font-semibold text-lavender-500">{next?.startTime || '-'}</span></div>
          <div className="divide-y divide-[#F1EBE8] dark:divide-white/5">{upcoming.map((routine) => <RoutineItem key={routine.id} routine={routine} onToggle={toggleRoutine} compact />)}</div>
        </> : <EmptyState title="No routine yet" copy="Add one simple time block. You can always make the day richer later." action={<Link className="button-primary" to="/routines"><Plus size={18} /> Create routine</Link>} />}
      </Card>
      <Card className="overflow-hidden p-0"><div className="bg-gradient-to-br from-[#E9E2FF] to-[#F7EAF0] p-5 sm:p-6"><div className="flex items-start justify-between"><div><TinyPill tone="lavender">Your coach</TinyPill><h3 className="mt-3 font-display text-2xl font-semibold text-ink">A calm first step</h3></div><div className="grid h-11 w-11 place-items-center rounded-2xl bg-white/70 text-lavender-500 shadow-sm"><Sparkles size={21} /></div></div><p className="mt-3 max-w-md text-sm leading-6 text-[#625B68]">{coachMessage}</p><button onClick={() => navigate('/focus')} className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-lavender-500 hover:text-lavender-400">Start a focus ritual <ArrowRight size={16} /></button></div>
        <div className="grid grid-cols-2 divide-x divide-[#F2ECEA] dark:divide-white/5"><div className="p-5"><p className="text-xs font-semibold text-[#918894]">HABITS TODAY</p><p className="mt-1 font-display text-2xl font-semibold">{completedHabits}<span className="text-base text-[#AAA0AA]">/{habits.length}</span></p></div><div className="p-5"><p className="text-xs font-semibold text-[#918894]">GOALS IN MOTION</p><p className="mt-1 font-display text-2xl font-semibold">{averageGoal}<span className="text-base text-[#AAA0AA]">%</span></p></div></div>
      </Card>
    </section>

    <section className="grid gap-6 xl:grid-cols-[.88fr_1.12fr]">
      <Card className="p-5 sm:p-6"><SectionHeading eyebrow="Big picture" title="Goals in bloom" action={<Link to="/goals" className="text-xs font-bold text-rose-500">See all</Link>} />
        {goals.length > 0 ? <div className="space-y-5">{goals.map((goal) => { const percent = Math.round(goal.progress / goal.target * 100); return <div key={goal.id}><div className="mb-2 flex items-center justify-between gap-3"><div className="flex min-w-0 items-center gap-2"><span className="h-2 w-2 shrink-0 rounded-full" style={{ backgroundColor: goal.color }} /><p className="truncate text-sm font-semibold">{goal.title}</p></div><p className="text-xs font-semibold text-[#847B88]">{goal.progress}/{goal.target} {goal.unit}</p></div><ProgressBar value={percent} color={goal.color} height={9} /></div>})}</div>
          : <EmptyState title="No goal yet" copy="Choose one direction. A clear target makes the daily steps easier." action={<Link className="button-primary" to="/goals"><Target size={18} /> Create goal</Link>} />}
      </Card>
      <Card className="p-5 sm:p-6"><SectionHeading eyebrow="Your rhythm" title="Weekly glow" action={<Link to="/insights" className="inline-flex items-center gap-1 text-xs font-bold text-rose-500">Full report <ChevronRight size={15} /></Link>} />
        {hasStarted ? <div className="h-[190px] w-full"><ResponsiveContainer width="100%" height="100%"><AreaChart data={chartData} margin={{ top: 15, right: 0, left: -25, bottom: 0 }}><defs><linearGradient id="weeklyArea" x1="0" x2="0" y1="0" y2="1"><stop offset="0%" stopColor="#DA6089" stopOpacity={.25} /><stop offset="100%" stopColor="#DA6089" stopOpacity={0} /></linearGradient></defs><XAxis dataKey="day" axisLine={false} tickLine={false} tick={{ fontSize: 11, fill: '#958C98' }} dy={8} /><Tooltip cursor={{ stroke: '#E9DFE4', strokeWidth: 1 }} contentStyle={{ borderRadius: 12, border: 'none', boxShadow: '0 6px 18px rgba(0,0,0,.08)', fontSize: 12 }} /><Area type="monotone" dataKey="score" stroke="#DA6089" strokeWidth={3} fill="url(#weeklyArea)" /></AreaChart></ResponsiveContainer></div>
          : <EmptyState title="No rhythm yet" copy="Once you add your first routine, habit, or focus session, this space will start to fill in." />}
      </Card>
    </section>
  </div>
}
