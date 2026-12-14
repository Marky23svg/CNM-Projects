import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import { navLinks } from '../data/config'
import Button from './Button'
export default function Navbar() {
  const [solid, setSolid] = useState(false), [open, setOpen] = useState(false)
  useEffect(() => { const f = () => setSolid(window.scrollY > 60); f(); window.addEventListener('scroll', f, { passive: true }); return () => window.removeEventListener('scroll', f) }, [])
  const light = !solid && !open
  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition-colors duration-500 ${light ? 'bg-transparent text-white' : 'border-b border-ink/10 bg-warm/95 text-ink backdrop-blur'}`}>
      <nav className="mx-auto flex h-16 max-w-[1440px] items-center justify-between px-5 lg:px-10">
        <a href="#home" className="font-serif text-lg font-bold tracking-[0.12em]">CNM <span className={light ? 'text-white' : 'text-teal'}>PROJECTS</span></a>
        <ul className="hidden gap-8 lg:flex">
          {navLinks.slice(0, 5).map(([l, id]) => <li key={id}><a href={`#${id}`} className="group relative text-xs font-semibold uppercase tracking-[0.18em]">{l}<span className="absolute -bottom-1 left-0 h-px w-0 bg-orange transition-all duration-300 group-hover:w-full" /></a></li>)}
        </ul>
        <div className="hidden items-center gap-6 lg:flex">
          <a href="#contact" className="text-xs font-semibold uppercase tracking-[0.18em] hover:text-orange">Contact</a>
          <Button href="#contact" variant="orange" className="!py-2.5">Start a Project</Button>
        </div>
        <button className="lg:hidden" aria-label="Menu" onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button>
      </nav>
      <AnimatePresence>
        {open && (
          <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden lg:hidden">
            <ul className="flex flex-col gap-4 px-5 pb-8 pt-2">
              {navLinks.map(([l, id]) => <li key={id}><a onClick={() => setOpen(false)} href={`#${id}`} className="display text-4xl">{l}</a></li>)}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
