import { useId, type ReactNode } from 'react'
import type { Charm } from './content'
import { email } from './content'
import { icons } from './icons'
import { outline } from './shapes'

const isDark = (hex: string) => {
  const [r, g, b] = [1, 3, 5].map(i => parseInt(hex.slice(i, i + 2), 16))
  return r * 0.299 + g * 0.587 + b * 0.114 < 125
}

/** The moulded rubber body: a thick side, a face, and a raised rim. */
function Body({ charm, w, h, p }: { charm: Charm; w: number; h: number; p: number }) {
  const id = useId()
  const d = outline(charm.shape ?? 'round', w, h, p)
  const depth = p * 0.13
  return (
    <svg className="body" width={w} height={h + depth} aria-hidden="true">
      <clipPath id={id}><path d={d} /></clipPath>
      <g className="side">
        {[1, 0.75, 0.5, 0.25].map(k => <path key={k} d={d} transform={`translate(0 ${depth * k})`} />)}
      </g>
      <path className="face" d={d} />
      <g clipPath={`url(#${id})`}>
        <path className="groove" d={d} strokeWidth={p * 0.27} />
        <path className="rim" d={d} strokeWidth={p * 0.2} />
        <path className="shine" d={d} strokeWidth={p * 0.06} />
      </g>
    </svg>
  )
}

function Title({ href, children }: { href?: string; children: ReactNode }) {
  return <h3>{href ? <a href={href} target="_blank" rel="noreferrer" draggable={false}>{children}</a> : children}</h3>
}

function Inside({ charm }: { charm: Charm }) {
  switch (charm.kind) {
    case 'letter':
      return <span className="glyph" aria-hidden="true">{charm.text}</span>
    case 'heading':
      return <h2 className="glyph">{charm.text}</h2>
    case 'icon': {
      const art = <><svg viewBox="0 0 24 24" aria-hidden="true"><path d={icons[charm.icon]} /></svg><span>{charm.label}</span></>
      return charm.href
        ? <a className="icon" href={charm.href} target="_blank" rel="noreferrer" draggable={false}>{art}</a>
        : <div className="icon">{art}</div>
    }
    case 'note':
      return <p className={charm.big ? 'words big' : 'words'}>{charm.touchText && matchMedia('(pointer: coarse)').matches ? charm.touchText : charm.text}</p>
    case 'photo':
      return (
        <div className="photo-in">
          <img src={charm.image} alt="" draggable={false} />
          <Title href={charm.href}>{charm.title}</Title>
          <p>{charm.text}</p>
          <p className="stack">{charm.stack}</p>
        </div>
      )
    case 'build':
      return (
        <div className="build-in">
          <Title href={charm.href}>{charm.title}</Title>
          <p>{charm.text}</p>
          <p className="stack">{charm.stack}</p>
        </div>
      )
    case 'job':
      return (
        <div className="job-in">
          <header><h3>{charm.title}</h3><span>{charm.years}</span></header>
          <p>{charm.text}</p>
        </div>
      )
    case 'mail':
      return (
        <a className="mail-in" href={`mailto:${email}`} draggable={false}>
          <svg viewBox="0 0 100 50" preserveAspectRatio="none" aria-hidden="true"><path d="M3 4L46 35Q50 38 54 35L97 4" /></svg>
          <span>{email}</span>
        </a>
      )
    case 'toy':
      return charm.toy === 'face'
        ? <svg className="doodle" viewBox="0 0 40 40" aria-hidden="true"><circle cx="14" cy="17" r="2.6" /><circle cx="26" cy="17" r="2.6" /><path d="M12.500 23.500Q20 31 27.500 23.500" /></svg>
        : null
  }
}

export const nameOf = (c: Charm) =>
  'title' in c ? c.title : 'label' in c ? c.label : c.kind === 'letter' ? `Letter ${c.text}`
    : c.kind === 'toy' ? c.toy : c.kind === 'mail' ? 'Email' : c.kind === 'note' ? 'Note' : c.text

export function CharmView({ charm, w, h, p }: { charm: Charm; w: number; h: number; p: number }) {
  const moulded = charm.kind !== 'letter' && charm.kind !== 'heading'
  const inset = p * 0.09
  return (
    <div
      className={`skin ${charm.kind} ${charm.shape ?? ''} ${isDark(charm.color) ? 'dark' : ''}`}
      style={{ inset, ['--c' as string]: charm.color, ['--w' as string]: w }}
    >
      {moulded && <Body charm={charm} w={w * p - inset * 2} h={h * p - inset * 2 - p * 0.1} p={p} />}
      <Inside charm={charm} />
    </div>
  )
}
