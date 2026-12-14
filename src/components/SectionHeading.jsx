import { motion } from 'framer-motion'
export function Reveal({ children, delay = 0, className = '' }) {
  return <motion.div className={className} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-60px' }} transition={{ duration: 0.9, delay, ease: [0.22, 1, 0.36, 1] }}>{children}</motion.div>
}
export default function SectionHeading({ label, title, light, children, className = '' }) {
  return (
    <Reveal className={className}>
      <p className={`label mb-5 ${light ? 'text-orange' : 'text-teal'}`}>{label}</p>
      <h2 className={`display whitespace-pre-line text-4xl sm:text-6xl lg:text-7xl ${light ? 'text-white' : ''}`}>{title}</h2>
      {children && <p className={`mt-6 max-w-md leading-relaxed ${light ? 'text-white/70' : 'text-ink/65'}`}>{children}</p>}
    </Reveal>
  )
}
