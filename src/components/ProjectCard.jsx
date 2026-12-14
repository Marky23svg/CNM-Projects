import { motion } from 'framer-motion'
import Img from './Img'
export default function ProjectCard({ p, i, onOpen }) {
  return (
    <motion.button layout initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => onOpen(p)} className={`group relative overflow-hidden text-left ${p.span}`}>
      <Img src={p.img} label={p.title} sample={p.sample} i={i} className={`w-full ${p.ratio}`} />
      <div className="absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-ink/80 via-transparent p-5 opacity-0 transition-opacity duration-500 group-hover:opacity-100 focus-visible:opacity-100">
        <p className="label text-orange">{p.category}</p><p className="font-serif text-2xl text-white">{p.title}</p>
      </div>
    </motion.button>
  )
}
