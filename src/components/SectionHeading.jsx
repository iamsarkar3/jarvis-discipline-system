export default function SectionHeading({ eyebrow, title, action, children }) {
  return <div className="mb-4 flex items-end justify-between gap-4"><div>{eyebrow && <p className="mb-1 text-[11px] font-bold uppercase tracking-[0.15em] text-rose-500">{eyebrow}</p>}<h2 className="font-display text-xl font-semibold text-ink dark:text-white sm:text-2xl">{title}</h2>{children}</div>{action}</div>
}
