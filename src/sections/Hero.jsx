import { motion } from 'framer-motion'
import { config } from '../data/config'
import Button from '../components/Button'
import Img from '../components/Img'
const ease = [0.22, 1, 0.36, 1]
const up = (d) => ({ initial: { y: '110%' }, animate: { y: 0 }, transition: { duration: 1.1, delay: d, ease } })
export default function Hero() {
  return (
    <section id="home" className="relative flex min-h-screen items-end overflow-hidden text-white">
      <motion.div initial={{ scale: 1.1 }} animate={{ scale: 1 }} transition={{ duration: 2, ease }} className="absolute inset-0"><Img src={config.heroImage} label="Luxury modern kitchen, dark cabinetry" className="h-full w-full" /></motion.div>
      <div className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/30 to-ink/40" aria-hidden />
      <div className="relative mx-auto w-full max-w-[1440px] px-5 pb-16 pt-32 lg:px-10 lg:pb-24">
        <p className="label mb-6 text-orange">Customize &amp; Maximize.</p>
        <h1 className="display text-[clamp(3rem,9.5vw,8.5rem)]">
          <span className="block overflow-hidden pb-2"><motion.span className="block" {...up(0.2)}>Custom Built.</motion.span></span>
          <span className="block overflow-hidden pb-2"><motion.span className="block italic" {...up(0.35)}>Made to Last.</motion.span></span>
        </h1>
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1 }} className="mt-8 flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <p className="max-w-md text-lg leading-relaxed text-white/80">Transform your space with custom modular cabinets and interior fit-out solutions.</p>
          <div className="flex flex-wrap gap-3"><Button href="#projects" variant="ghost">Explore Our Projects</Button><Button href="#contact" variant="orange">Start a Project</Button></div>
        </motion.div>
      </div>
    </section>
  )
}
