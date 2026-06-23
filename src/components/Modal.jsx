import { AnimatePresence, motion } from 'framer-motion'
import { X } from 'lucide-react'

export default function Modal({ isOpen, onClose, title, children }) {
  return <AnimatePresence>{isOpen && <div className="fixed inset-0 z-[80] grid place-items-center p-4"><motion.div className="absolute inset-0 bg-ink/30 backdrop-blur-sm" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose} />
    <motion.div className="relative z-10 max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-[28px] bg-[#FFFCF8] p-5 shadow-float dark:bg-[#28222F] sm:p-7" initial={{ opacity: 0, scale: .95, y: 14 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: .95, y: 14 }}>
      <div className="mb-5 flex items-center justify-between"><h2 className="font-display text-2xl font-semibold text-ink dark:text-white">{title}</h2><button onClick={onClose} className="icon-button"><X size={19} /></button></div>{children}
    </motion.div></div>}</AnimatePresence>
}
