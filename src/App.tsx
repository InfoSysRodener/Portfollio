import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState, type KeyboardEvent, type PointerEvent } from 'react'
import { charms } from './content'
import { layoutFor, type Box } from './layouts'
import { CharmView, nameOf } from './Charm'

type Spot = [x: number, y: number]
type Spots = Record<string, Spot>

const foams = [
  { name: 'Black', color: '#222327' },
  { name: 'Pool', color: '#2f7de1' },
  { name: 'Guava', color: '#ef5f78' },
  { name: 'Fern', color: '#2f9a68' },
  { name: 'Grape', color: '#7756cf' },
]
const sections = [['Skills', 'h-skills'], ['Work', 'h-work'], ['Experience', 'h-jobs'], ['Contact', 'h-contact']]
const MAX_PITCH = 78

const read = (key: string) => { try { return JSON.parse(localStorage.getItem(key) ?? 'null') } catch { return null } }
const write = (key: string, v: unknown) => { try { localStorage.setItem(key, JSON.stringify(v)) } catch { /* private window */ } }
const still = () => matchMedia('(prefers-reduced-motion: reduce)').matches

function useWidth() {
  const get = () => document.documentElement.clientWidth
  const [width, set] = useState(get)
  useLayoutEffect(() => {
    const ro = new ResizeObserver(() => set(get()))
    ro.observe(document.documentElement)
    return () => ro.disconnect()
  }, [])
  return width
}

export default function App() {
  const width = useWidth()
  const layout = useMemo(() => layoutFor(width), [width])
  // On very wide screens the foam gets extra columns rather than giant holes.
  const extra = Math.max(0, Math.ceil(width / MAX_PITCH) - layout.cols)
  const cols = layout.cols + (layout.name === 'wide' ? extra + (extra % 2) : 0)
  const pitch = width / cols
  const left = (cols - layout.cols) / 2

  const home = useMemo<Spots>(() =>
    Object.fromEntries(Object.entries(layout.places).map(([id, b]) => [id, [b[0], b[1]]])), [layout.name])
  const [spots, setSpots] = useState<Spots>(home)
  const [foam, setFoam] = useState<number>(() => (read('foam-colour') ?? 0) % foams.length)
  const [held, setHeld] = useState<string | null>(null)
  const [said, say] = useState('')
  const order = useRef(10)

  useLayoutEffect(() => { setSpots({ ...home, ...read(`places-${layout.name}`) }) }, [home, layout.name])
  useEffect(() => { write('foam-colour', foam) }, [foam])

  const size = useCallback((id: string): Box => layout.places[id], [layout])

  /** The free place nearest to where the charm was let go. */
  const settle = useCallback((id: string, x: number, y: number, all: Spots): Spot => {
    const [, , w, h] = size(id)
    const others = charms.filter(c => c.id !== id).map(c => [...all[c.id], size(c.id)[2], size(c.id)[3]] as Box)
    let best: Spot = home[id]
    let bestD = Infinity
    for (let cy = 0; cy <= layout.rows - h; cy++) {
      for (let cx = -left; cx <= cols - left - w; cx++) {
        const d = (cx - x) ** 2 + (cy - y) ** 2
        if (d >= bestD) continue
        if (others.some(([ox, oy, ow, oh]) => cx < ox + ow && ox < cx + w && cy < oy + oh && oy < cy + h)) continue
        best = [cx, cy]
        bestD = d
      }
    }
    return best
  }, [size, home, layout, left, cols])

  const place = useCallback((id: string, spot: Spot) => {
    setSpots(prev => {
      const next = { ...prev, [id]: spot }
      write(`places-${layout.name}`, next)
      return next
    })
  }, [layout.name])

  // ---- Dragging -----------------------------------------------------------
  const ghost = useRef<HTMLDivElement>(null)
  const drag = useRef<null | {
    id: string; el: HTMLElement; pointer: number; touch: boolean; live: boolean; timer: number; frame: number
    startX: number; startY: number; scroll: number; x: number; y: number; vx: number; tilt: number; spot: Spot
  }>(null)
  const justDragged = useRef(false)
  const spotsNow = useRef(spots)
  spotsNow.current = spots

  const tick = useCallback(() => {
    const d = drag.current
    if (!d?.live) return
    const edge = 70
    const up = edge - d.y
    const down = d.y - (innerHeight - edge)
    if (up > 0) scrollBy(0, -up / 5)
    else if (down > 0) scrollBy(0, down / 5)

    const dx = d.x - d.startX
    const dy = d.y - d.startY + scrollY - d.scroll
    d.tilt += (Math.max(-14, Math.min(14, d.vx * 0.9)) - d.tilt) * 0.18
    d.vx *= 0.82
    const [sx, sy] = spotsNow.current[d.id]
    d.el.style.transform = `translate(${(sx + left) * pitch + dx}px, ${sy * pitch + dy}px) rotate(${still() ? 0 : d.tilt}deg)`

    const next = settle(d.id, sx + dx / pitch, sy + dy / pitch, spotsNow.current)
    d.spot = next
    const g = ghost.current
    if (g) {
      const [, , w, h] = size(d.id)
      g.style.transform = `translate(${(next[0] + left) * pitch}px, ${next[1] * pitch}px)`
      g.style.width = `${w * pitch}px`
      g.style.height = `${h * pitch}px`
    }
    d.frame = requestAnimationFrame(tick)
  }, [left, pitch, settle, size])

  const lift = useCallback(() => {
    const d = drag.current
    if (!d || d.live) return
    d.live = true
    d.scroll = scrollY
    d.startX = d.x
    d.startY = d.y
    d.el.style.zIndex = String(++order.current)
    if (!d.touch) d.el.setPointerCapture(d.pointer)
    else navigator.vibrate?.(8)
    setHeld(d.id)
    d.frame = requestAnimationFrame(tick)
  }, [tick])

  const release = useCallback(() => {
    const d = drag.current
    if (!d) return
    clearTimeout(d.timer)
    cancelAnimationFrame(d.frame)
    drag.current = null
    if (!d.live) return
    justDragged.current = true
    setTimeout(() => { justDragged.current = false }, 60)
    setHeld(null)
    const [x, y] = d.spot
    d.el.classList.remove('popped')
    void d.el.offsetWidth
    d.el.classList.add('popped')
    d.el.style.transform = `translate(${(x + left) * pitch}px, ${y * pitch}px)`
    place(d.id, d.spot)
  }, [left, pitch, place])

  const onDown = (id: string) => (e: PointerEvent<HTMLElement>) => {
    if (e.button !== 0 || drag.current) return
    const touch = e.pointerType === 'touch'
    drag.current = {
      id, el: e.currentTarget, pointer: e.pointerId, touch, live: false, frame: 0,
      startX: e.clientX, startY: e.clientY, x: e.clientX, y: e.clientY, scroll: scrollY, vx: 0, tilt: 0,
      spot: spots[id],
      // A finger has to rest for a moment first, so that swiping still scrolls.
      timer: touch ? window.setTimeout(lift, 170) : 0,
    }
  }

  useEffect(() => {
    const move = (e: globalThis.PointerEvent) => {
      const d = drag.current
      if (!d || e.pointerId !== d.pointer) return
      d.vx = d.vx * 0.6 + (e.clientX - d.x) * 0.4
      d.x = e.clientX
      d.y = e.clientY
      if (d.live) return
      const far = Math.hypot(d.x - d.startX, d.y - d.startY)
      if (d.touch && far > 9) release()
      else if (!d.touch && far > 4) lift()
    }
    const end = (e: globalThis.PointerEvent) => { if (e.pointerId === drag.current?.pointer) release() }
    const hold = (e: TouchEvent) => { if (drag.current?.live) e.preventDefault() }
    const menu = (e: Event) => { if (drag.current?.touch) e.preventDefault() }
    const click = (e: Event) => { if (justDragged.current) { e.preventDefault(); e.stopPropagation() } }
    addEventListener('pointermove', move)
    addEventListener('pointerup', end)
    addEventListener('pointercancel', end)
    addEventListener('touchmove', hold, { passive: false })
    addEventListener('contextmenu', menu)
    addEventListener('click', click, true)
    return () => {
      removeEventListener('pointermove', move)
      removeEventListener('pointerup', end)
      removeEventListener('pointercancel', end)
      removeEventListener('touchmove', hold)
      removeEventListener('contextmenu', menu)
      removeEventListener('click', click, true)
    }
  }, [lift, release])

  /** Arrow keys move a focused charm to the next free place that way. */
  const onKey = (id: string) => (e: KeyboardEvent<HTMLElement>) => {
    const step = ({ ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] } as Record<string, Spot>)[e.key]
    if (!step || e.target !== e.currentTarget) return
    e.preventDefault()
    const [, , w, h] = size(id)
    let [x, y] = spots[id]
    for (;;) {
      x += step[0]
      y += step[1]
      if (x < -left || y < 0 || x > cols - left - w || y > layout.rows - h) return
      const free = settle(id, x, y, spots)
      if (free[0] === x && free[1] === y) break
    }
    place(id, [x, y])
    say(`Column ${x + left + 1}, row ${y + 1}`)
  }

  const reset = () => {
    setSpots(home)
    try { localStorage.removeItem(`places-${layout.name}`) } catch { /* private window */ }
    say('Every charm is back where it started')
  }
  const go = (id: string) => {
    const y = Math.max(0, (layout.places[id][1] - 0.6) * pitch)
    scrollTo({ top: y, behavior: still() ? 'auto' : 'smooth' })
  }
  const moved = charms.some(c => spots[c.id][0] !== home[c.id][0] || spots[c.id][1] !== home[c.id][1])

  return (
    <div className={`app ${layout.name} ${held ? 'holding' : ''}`} style={{ ['--foam' as string]: foams[foam].color, ['--p' as string]: `${pitch}px` }}>
      <main className="board" style={{ height: (layout.rows + (layout.name === 'narrow' ? 2 : 1.500)) * pitch }}>
        <h1 className="sr">Rodener Dajes, web developer</h1>
        <p className="sr" id="how">Movable. Press an arrow key to move it.</p>
        <div ref={ghost} className="ghost" />
        {charms.map((c, i) => {
          const [x, y] = spots[c.id]
          const [, , w, h] = size(c.id)
          return (
            <div
              key={c.id}
              className={`charm ${held === c.id ? 'held' : ''}`}
              tabIndex={0}
              role="group"
              aria-label={nameOf(c)}
              aria-describedby="how"
              onPointerDown={onDown(c.id)}
              onKeyDown={onKey(c.id)}
              style={{
                width: w * pitch, height: h * pitch,
                transform: held === c.id ? undefined : `translate(${(x + left) * pitch}px, ${y * pitch}px)`,
                ['--tilt' as string]: `${c.tilt ?? 0}deg`,
                ['--i' as string]: Math.min(i, 24),
              }}
            >
              <CharmView charm={c} w={w} h={h} p={pitch} />
            </div>
          )
        })}
      </main>
      <nav className="strap" aria-label="Page">
        {sections.map(([label, id]) => <button key={id} onClick={() => go(id)}>{label}</button>)}
        <button className="foam" onClick={() => setFoam((foam + 1) % foams.length)} aria-label={`Foam colour: ${foams[foam].name}. Change it`} title="Change the foam colour">
          <i style={{ background: foams[(foam + 1) % foams.length].color }} />
        </button>
        {moved && <button className="reset" onClick={reset}>Put back</button>}
      </nav>
      <div className="sr" aria-live="polite">{said}</div>
    </div>
  )
}
