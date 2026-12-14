import SectionHeading, { Reveal } from '../components/SectionHeading'
import Img from '../components/Img'
export default function About() {
  return (
    <section id="about" className="mx-auto grid max-w-[1440px] gap-12 px-5 py-24 lg:grid-cols-12 lg:items-center lg:px-10 lg:py-36">
      <div className="lg:col-span-5">
        <SectionHeading label="About Us" title={'Spaces Designed\nAround You.'} />
        <Reveal delay={0.1} className="mt-8 max-w-md space-y-4 leading-relaxed text-ink/70">
          <p>At CNM Projects, we believe every space has the potential to become something exceptional.</p>
          <p>We specialize in modular cabinets and customized furniture designed to maximize functionality while maintaining a refined aesthetic.</p>
          <p>From thoughtful storage solutions to complete interior upgrades, we help transform spaces into environments that reflect your lifestyle and needs.</p>
        </Reveal>
      </div>
      <Reveal className="relative lg:col-span-7 lg:col-start-6">
        <Img label="Architectural interior" className="aspect-[4/5] w-full sm:aspect-[5/4]" />
        <Img label="Cabinet detail" i={1} className="absolute -bottom-8 left-4 hidden aspect-square w-1/3 border-8 border-warm sm:block lg:-left-10" />
      </Reveal>
    </section>
  )
}
