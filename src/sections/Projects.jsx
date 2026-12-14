import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { X } from 'lucide-react'
import { projects, projectCategories } from '../data/projects'
import SectionHeading from '../components/SectionHeading'
import ProjectCard from '../components/ProjectCard'
import Img from '../components/Img'
export default function Projects() {
  const [cat, setCat] = useState('All'), [sel, setSel] = useState(null)
  const list = cat === 'All' ? projects : projects.filter((p) => p.category === cat)
  return (
    <section id="projects" className="mx-auto max-w-[1440px] px-5 py-24 lg:px-10 lg:py-32">
      <SectionHeading label="Portfolio" title="Selected Projects.">Sample imagery shown. Real project photographs will replace these.</SectionHeading>
      <div className="mt-10 flex flex-wrap gap-2">
        {['All', ...projectCategories].map((c) => <button key={c} onClick={() => setCat(c)} className={`border px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.16em] transition-colors ${cat === c ? 'border-teal bg-teal text-white' : 'border-ink/20 hover:border-teal hover:text-teal'}`}>{c}</button>)}
      </div>
      <motion.div layout className="mt-10 grid gap-4 md:grid-cols-12">
        <AnimatePresence mode="popLayout">{list.map((p, i) => <ProjectCard key={p.title} p={p} i={i} onOpen={setSel} />)}</AnimatePresence>
      </motion.div>
      <AnimatePresence>
        {sel && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setSel(null)} className="fixed inset-0 z-[60] flex items-center justify-center bg-ink/95 p-5" role="dialog" aria-label={sel.title}>
            <button className="absolute right-5 top-5 text-white" aria-label="Close"><X /></button>
            <motion.div initial={{ scale: 0.94 }} animate={{ scale: 1 }} exit={{ scale: 0.94 }} onClick={(e) => e.stopPropagation()} className="w-full max-w-4xl">
              <Img src={sel.img} label={sel.title} sample={sel.sample} className="aspect-[16/10] w-full" />
              <p className="label mt-4 text-orange">{sel.category}</p><p className="font-serif text-2xl text-white">{sel.title}</p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
