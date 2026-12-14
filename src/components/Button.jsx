import { ArrowUpRight } from 'lucide-react'
export default function Button({ href, children, variant = 'teal', className = '', ...p }) {
  const v = { teal: 'bg-teal text-white hover:bg-ink', orange: 'bg-orange text-white hover:bg-white hover:text-ink', ghost: 'border border-white/50 text-white hover:bg-white hover:text-ink', line: 'border border-ink/25 hover:bg-ink hover:text-white' }[variant]
  const C = href ? 'a' : 'button'
  return (
    <C href={href} {...p} className={`group inline-flex items-center gap-2 px-6 py-3.5 text-[11px] font-bold uppercase tracking-[0.2em] transition-colors duration-300 ${v} ${className}`}>
      {children}<ArrowUpRight size={14} className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
    </C>
  )
}
