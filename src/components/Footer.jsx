import { config, navLinks } from '../data/config'
import { services } from '../data/services'
export default function Footer() {
  const tel = config.phone.replace(/[^+\d]/g, '')
  return (
    <footer className="overflow-hidden bg-ink text-white">
      <div className="mx-auto grid max-w-[1440px] gap-10 px-5 pt-16 sm:grid-cols-2 lg:grid-cols-4 lg:px-10">
        <div><p className="font-serif text-xl font-bold tracking-[0.12em]">CNM PROJECTS</p><p className="mt-3 font-serif italic text-white/60">Customize &amp; Maximize.</p></div>
        <ul className="space-y-2 text-sm text-white/65">{navLinks.map(([l, id]) => <li key={id}><a className="hover:text-orange" href={`#${id}`}>{l}</a></li>)}</ul>
        <ul className="space-y-2 text-sm text-white/65">{services.map((s) => <li key={s.title}>{s.title}</li>)}</ul>
        <div className="space-y-2 text-sm text-white/65">
          <a className="block hover:text-orange" href={`mailto:${config.email}`}>{config.email}</a>
          <a className="block hover:text-orange" href={`tel:${tel}`}>{config.phone}</a><p>{config.address}</p>
          {config.messenger && <a className="block hover:text-orange" href={config.messenger} target="_blank" rel="noreferrer">Messenger</a>}
          {config.facebook && <a className="block hover:text-orange" href={config.facebook} target="_blank" rel="noreferrer">Facebook</a>}
        </div>
      </div>
      <p className="mx-auto max-w-[1440px] px-5 pt-12 text-xs text-white/40 lg:px-10">© {new Date().getFullYear()} CNM Projects. All rights reserved.</p>
      <p className="display select-none whitespace-nowrap pt-2 text-center text-[15vw] leading-none text-white/[0.07]">CNM Projects</p>
    </footer>
  )
}
