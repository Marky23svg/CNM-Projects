import { useEffect, useState } from 'react'
import { config } from '../data/config'
import { projectCategories } from '../data/projects'
import SectionHeading, { Reveal } from '../components/SectionHeading'
import Button from '../components/Button'
const base = 'w-full border-b bg-transparent py-3 outline-none transition-colors placeholder:text-ink/40 focus:border-orange'
const empty = { name: '', email: '', phone: '', type: '', location: '', message: '' }
export default function Contact() {
  const [f, setF] = useState(empty), [err, setErr] = useState({}), [sent, setSent] = useState(false)
  useEffect(() => { const h = (e) => setF((s) => ({ ...s, type: projectCategories.includes(e.detail) ? e.detail : s.type })); window.addEventListener('inquire', h); return () => window.removeEventListener('inquire', h) }, [])
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value })
  const validate = () => {
    const e = {}
    if (f.name.trim().length < 2) e.name = 'Please enter your full name.'
    if (!/^\S+@\S+\.\S+$/.test(f.email)) e.email = 'Please enter a valid email.'
    if (f.phone.replace(/\D/g, '').length < 7) e.phone = 'Please enter a valid contact number.'
    if (!f.type) e.type = 'Please choose a project type.'
    if (f.message.trim().length < 10) e.message = 'Please share a few project details.'
    return e
  }
  const submit = (ev) => {
    ev.preventDefault(); const e = validate(); setErr(e); if (Object.keys(e).length) return
    const body = Object.entries({ Name: f.name, Email: f.email, Contact: f.phone, 'Project type': f.type, Location: f.location }).map(([k, v]) => `${k}: ${v}`).join('\n') + `\n\n${f.message}`
    window.location.href = `mailto:${config.email}?subject=${encodeURIComponent('Consultation request: ' + f.type)}&body=${encodeURIComponent(body)}`
    setSent(true)
  }
  const fld = (k, ph, extra = {}) => (<div><input {...extra} className={`${base} ${err[k] ? 'border-red-600' : 'border-ink/25'}`} placeholder={ph} value={f[k]} onChange={set(k)} />{err[k] && <p className="mt-1 text-xs text-red-700">{err[k]}</p>}</div>)
  return (
    <section id="contact" className="bg-soft py-24 lg:py-32">
      <div className="mx-auto grid max-w-[1440px] gap-14 px-5 lg:grid-cols-12 lg:px-10">
        <div className="lg:col-span-5">
          <SectionHeading label="Contact" title={'Let’s Transform\nYour Space.'}>Have a space in mind? Let’s discuss your ideas and explore how we can make the most of your space.</SectionHeading>
          <Reveal delay={0.1} className="mt-10 space-y-2 text-sm">
            <a className="block hover:text-orange" href={`mailto:${config.email}`}>{config.email}</a>
            <a className="block hover:text-orange" href={`tel:${config.phone.replace(/[^+\d]/g, '')}`}>{config.phone}</a>
            <p>{config.address}</p>
            {config.messenger && <div className="pt-3"><Button href={config.messenger} target="_blank" rel="noreferrer" variant="line">Message on Messenger</Button></div>}
          </Reveal>
        </div>
        <Reveal className="lg:col-span-7">
          <form onSubmit={submit} noValidate className="space-y-6">
            {fld('name', 'Full Name', { autoComplete: 'name' })}
            <div className="grid gap-6 sm:grid-cols-2">{fld('email', 'Email Address', { type: 'email' })}{fld('phone', 'Contact Number', { type: 'tel' })}</div>
            <div className="grid gap-6 sm:grid-cols-2">
              <div><select className={`${base} ${err.type ? 'border-red-600' : 'border-ink/25'}`} value={f.type} onChange={set('type')}><option value="">Type of Project</option>{projectCategories.map((c) => <option key={c}>{c}</option>)}</select>{err.type && <p className="mt-1 text-xs text-red-700">{err.type}</p>}</div>
              {fld('location', 'Project Location')}
            </div>
            <div><textarea rows={4} className={`${base} ${err.message ? 'border-red-600' : 'border-ink/25'}`} placeholder="Message / Project Details" value={f.message} onChange={set('message')} />{err.message && <p className="mt-1 text-xs text-red-700">{err.message}</p>}</div>
            <Button type="submit" variant="teal">Request a Consultation</Button>
            {sent && <p className="text-sm text-teal" role="status">Your email app should open with your details. Send it to complete the request.</p>}
          </form>
        </Reveal>
      </div>
    </section>
  )
}
