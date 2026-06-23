import { motion } from 'framer-motion'
import { Check, Circle, Clock3, Flame, Play, Sparkles } from 'lucide-react'

export function Card({ children, className = '', delay = 0, onClick }) {
  return <motion.div onClick={onClick} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .35, delay }} className={`rounded-[24px] border border-white bg-white p-4 shadow-soft dark:border-white/5 dark:bg-[#28222F] sm:p-5 ${onClick ? 'cursor-pointer' : ''} ${className}`}>{children}</motion.div>
}

export function TinyPill({ children, tone = 'lavender' }) {
  const tones = { lavender: 'bg-lavender-100 text-lavender-500 dark:bg-lavender-500/15 dark:text-lavender-200', rose: 'bg-rose-100 text-rose-500 dark:bg-rose-500/15 dark:text-rose-200', gold: 'bg-gold-100 text-gold-400 dark:bg-gold-400/15 dark:text-gold-100', green: 'bg-[#E0F4ED] text-[#388C76] dark:bg-[#388C76]/20 dark:text-[#A5E2D1]' }
  return <span className={`inline-flex rounded-full px-2.5 py-1 text-[10px] font-bold uppercase tracking-[.08em] ${tones[tone]}`}>{children}</span>
}

export function ProgressBar({ value, color = '#8877BC', height = 8 }) {
  return <div className="overflow-hidden rounded-full bg-[#F1EEF1] dark:bg-white/10" style={{ height }}><motion.div className="h-full rounded-full" initial={{ width: 0 }} animate={{ width: `${Math.min(100, value)}%` }} transition={{ type: 'spring', stiffness: 80, damping: 17 }} style={{ backgroundColor: color }} /></div>
}

export function ProgressRing({ value, size = 102, stroke = 9, color = '#DA6089', children }) {
  const radius = (size - stroke) / 2
  const circumference = 2 * Math.PI * radius
  const dash = circumference - (value / 100) * circumference
  return <div className="relative shrink-0" style={{ height: size, width: size }}><svg width={size} height={size} className="-rotate-90"><circle cx={size / 2} cy={size / 2} r={radius} fill="none" stroke="currentColor" strokeWidth={stroke} className="text-rose-100 dark:text-white/10" /><motion.circle cx={size / 2} cy={size / 2} r={radius} fill="none" stroke={color} strokeWidth={stroke} strokeLinecap="round" strokeDasharray={circumference} initial={{ strokeDashoffset: circumference }} animate={{ strokeDashoffset: dash }} transition={{ duration: 1.1, ease: 'easeOut' }} /></svg><div className="absolute inset-0 grid place-items-center">{children}</div></div>
}

export function StatusDot({ status }) {
  const style = { completed: 'bg-[#58B69A]', active: 'bg-rose-400 animate-pulse', missed: 'bg-[#D37076]', upcoming: 'bg-lavender-400' }[status] || 'bg-lavender-400'
  return <span className={`h-2.5 w-2.5 rounded-full ${style}`} />
}

export function RoutineItem({ routine, onToggle, compact = false }) {
  const time = new Date(`2000-01-01T${routine.startTime}`).toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' })
  const done = routine.status === 'completed'
  return <div className={`group flex items-center gap-3 ${compact ? 'py-2.5' : 'rounded-2xl border border-[#F1EBE8] p-3.5 dark:border-white/5'}`}>
    <button onClick={() => onToggle?.(routine.id)} className={`grid h-6 w-6 shrink-0 place-items-center rounded-full border-2 transition ${done ? 'border-transparent bg-[#59B69A] text-white' : 'border-[#D7CED7] text-transparent hover:border-rose-300 dark:border-white/20'}`} aria-label={`Toggle ${routine.title}`}><Check size={14} strokeWidth={3} /></button>
    <div className="min-w-0 flex-1"><div className="flex items-center gap-2"><p className={`truncate text-sm font-semibold ${done ? 'text-[#98909B] line-through dark:text-[#8E8692]' : 'text-ink dark:text-white'}`}>{routine.title}</p>{routine.status === 'active' && <TinyPill tone="rose">Now</TinyPill>}</div><p className="mt-0.5 truncate text-xs text-[#928B97] dark:text-[#B2AAB5]">{routine.description || routine.category}</p></div>
    <div className="text-right"><p className="text-xs font-semibold text-ink dark:text-white">{time}</p><p className="mt-1 flex items-center justify-end gap-1 text-[10px] text-[#968E99]"><Clock3 size={11} />{routine.endTime}</p></div>
  </div>
}

export function EmptyState({ title, copy, action }) {
  return <div className="flex flex-col items-center justify-center rounded-3xl border border-dashed border-lavender-200 bg-lavender-50/40 p-9 text-center dark:border-white/10 dark:bg-white/5"><div className="mb-3 grid h-11 w-11 place-items-center rounded-2xl bg-lavender-100 text-lavender-500"><Sparkles size={20} /></div><h3 className="font-display text-lg font-semibold text-ink dark:text-white">{title}</h3><p className="mt-1 max-w-xs text-sm leading-6 text-[#837B88] dark:text-[#B3ABB6]">{copy}</p>{action && <div className="mt-4">{action}</div>}</div>
}

export function StatIcon({ type = 'sparkle', tone = 'rose' }) {
  const Icon = type === 'flame' ? Flame : type === 'clock' ? Clock3 : type === 'play' ? Play : type === 'circle' ? Circle : Sparkles
  const tones = { rose: 'bg-rose-100 text-rose-500', lavender: 'bg-lavender-100 text-lavender-500', gold: 'bg-gold-100 text-gold-400', green: 'bg-[#E0F4ED] text-[#388C76]' }
  return <div className={`grid h-10 w-10 place-items-center rounded-2xl ${tones[tone]}`}><Icon size={19} /></div>
}
