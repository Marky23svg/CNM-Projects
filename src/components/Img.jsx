import { useState } from 'react'
const tones = ['#315F61', '#2A5052', '#3C6E70', '#243F41']
export default function Img({ src, label, i = 0, sample, className = '' }) {
  const [bad, setBad] = useState(false)
  return (
    <div className={`relative overflow-hidden ${className}`} style={{ background: `linear-gradient(135deg, ${tones[i % 4]}, #202322)` }}>
      {src && !bad ? (
        <img src={src} alt={label} loading="lazy" onError={() => setBad(true)} className="absolute inset-0 h-full w-full object-cover transition-transform duration-[900ms] group-hover:scale-105" />
      ) : (
        <div className="absolute inset-0 flex items-end p-4 transition-transform duration-[900ms] group-hover:scale-105"><span className="label text-[10px] text-white/50">{label}{sample ? ' · sample image' : ' · photo'}</span></div>
      )}
    </div>
  )
}
