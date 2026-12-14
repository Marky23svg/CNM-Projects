import SectionHeading, { Reveal } from '../components/SectionHeading'
const items = ['Functional Design', 'Space Optimization', 'Personalized Solutions', 'Modern Aesthetics', 'Practical Storage']
export default function Philosophy() {
  return (
    <section className="bg-teal py-24 text-white lg:py-32">
      <div className="mx-auto grid max-w-[1440px] gap-14 px-5 lg:grid-cols-12 lg:px-10">
        <SectionHeading light className="lg:col-span-6" label="Design Philosophy" title={'Customize Every Detail.\nMaximize Every Space.'} />
        <ul className="lg:col-span-6">
          {items.map((t, i) => (
            <Reveal key={t} delay={i * 0.06}>
              <li className="group flex items-baseline gap-5 border-t border-white/20 py-5 transition-colors hover:border-orange">
                <span className="label text-orange">0{i + 1}</span>
                <span className="display text-3xl transition-transform duration-300 group-hover:translate-x-2 sm:text-4xl">{t}</span>
              </li>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  )
}
