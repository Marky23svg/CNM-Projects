import { services } from '../data/services'
import SectionHeading, { Reveal } from '../components/SectionHeading'
import Img from '../components/Img'
import Button from '../components/Button'
export default function Services() {
  const inquire = (type) => window.dispatchEvent(new CustomEvent('inquire', { detail: type }))
  return (
    <section id="services" className="bg-soft py-24 lg:py-32">
      <div className="mx-auto max-w-[1440px] px-5 lg:px-10">
        <SectionHeading label="Services" title={'Designed With Purpose.\nBuilt With Precision.'} />
        <div className="mt-16 space-y-20 lg:space-y-28">
          {services.map((s, i) => (
            <Reveal key={s.title}>
              <article className={`group grid items-center gap-8 lg:grid-cols-12 ${i % 2 ? 'lg:[&>*:first-child]:order-2' : ''}`}>
                <Img src={s.img} label={s.title} i={i} className={`aspect-[4/3] lg:col-span-7 ${i % 2 ? 'lg:col-start-6' : ''}`} />
                <div className="lg:col-span-4 lg:col-start-9 lg:[&:nth-child(2)]:col-start-2">
                  <p className="label text-orange">0{i + 1}</p>
                  <h3 className="display mt-3 text-3xl sm:text-4xl">{s.title}</h3>
                  <p className="mb-7 mt-4 max-w-sm leading-relaxed text-ink/65">{s.desc}</p>
                  <Button href="#contact" variant="line" onClick={() => inquire(s.type)}>Inquire</Button>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
