import SectionHeading, { Reveal } from '../components/SectionHeading'
const steps = [['Consultation', 'Understand the client’s space, needs, and preferences.'], ['Planning & Design', 'Develop a customized design and proposed layout.'], ['Customization', 'Finalize materials, dimensions, and specifications.'], ['Project Execution', 'Proceed with the agreed fabrication and installation scope.']]
export default function Process() {
  return (
    <section id="process" className="mx-auto max-w-[1440px] px-5 py-24 lg:px-10 lg:py-32">
      <SectionHeading label="Our Process" title="From Concept to Completion." />
      <ol className="relative mt-14 grid gap-10 border-l border-ink/20 pl-6 lg:grid-cols-4 lg:gap-8 lg:border-l-0 lg:border-t lg:pl-0 lg:pt-8">
        {steps.map(([t, d], i) => (
          <Reveal key={t} delay={i * 0.1}>
            <li className="relative"><span className="absolute -left-[31px] top-2 h-2.5 w-2.5 rounded-full bg-orange lg:-top-[37px] lg:left-0" />
              <p className="display text-6xl text-teal/25">0{i + 1}</p><h3 className="display mt-2 text-2xl">{t}</h3><p className="mt-2 max-w-[16rem] leading-relaxed text-ink/65">{d}</p></li>
          </Reveal>
        ))}
      </ol>
    </section>
  )
}
