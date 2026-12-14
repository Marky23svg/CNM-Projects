import { MotionConfig } from 'framer-motion'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Hero from './sections/Hero'
import About from './sections/About'
import Services from './sections/Services'
import Projects from './sections/Projects'
import Philosophy from './sections/Philosophy'
import Process from './sections/Process'
import Contact from './sections/Contact'
export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <Navbar />
      <main><Hero /><About /><Services /><Projects /><Philosophy /><Process /><Contact /></main>
      <Footer />
    </MotionConfig>
  )
}
