// Outlines for the charms. Each takes a size in pixels and returns an SVG path.
export type Shape = 'round' | 'circle' | 'flower' | 'cloud' | 'hex' | 'bubble' | 'ticket' | 'heart' | 'star'

const n = (v: number) => v.toFixed(1)

function round(w: number, h: number, r: number) {
  r = Math.min(r, w / 2, h / 2)
  return `M${n(r)} 0H${n(w - r)}Q${n(w)} 0 ${n(w)} ${n(r)}V${n(h - r)}Q${n(w)} ${n(h)} ${n(w - r)} ${n(h)}H${n(r)}Q0 ${n(h)} 0 ${n(h - r)}V${n(r)}Q0 0 ${n(r)} 0Z`
}

/** A closed smooth line through a radius that changes with the angle. */
function polar(w: number, h: number, radius: (a: number) => number) {
  const pts: string[] = []
  for (let i = 0; i < 120; i++) {
    const a = (i / 120) * Math.PI * 2 - Math.PI / 2
    const r = radius(a + Math.PI / 2)
    pts.push(`${n(w / 2 + (Math.cos(a) * r * w) / 2)} ${n(h / 2 + (Math.sin(a) * r * h) / 2)}`)
  }
  return `M${pts.join('L')}Z`
}

/** A rectangle with bumps all the way round. */
function cloud(w: number, h: number, p: number) {
  const b = p * 0.24
  const nx = Math.round((w - 2 * b) / (p * 0.62))
  const ny = Math.round((h - 2 * b) / (p * 0.62))
  const sx = (w - 2 * b) / nx
  const sy = (h - 2 * b) / ny
  let d = `M${n(b)} ${n(b)}`
  const arc = (s: number, x: number, y: number) => `a${n(s * 0.52)} ${n(s * 0.52)} 0 0 1 ${n(x)} ${n(y)}`
  for (let i = 0; i < nx; i++) d += arc(sx, sx, 0)
  for (let i = 0; i < ny; i++) d += arc(sy, 0, sy)
  for (let i = 0; i < nx; i++) d += arc(sx, -sx, 0)
  for (let i = 0; i < ny; i++) d += arc(sy, 0, -sy)
  return d + 'Z'
}

export function outline(shape: Shape, w: number, h: number, p: number): string {
  switch (shape) {
    case 'circle': return polar(w, h, () => 1)
    case 'flower': return polar(w, h, a => 0.91 + 0.09 * Math.cos(a * 8))
    case 'hex': return polar(w, h, a => {
      const s = Math.PI / 3
      const t = ((a % s) + s) % s - s / 2
      return Math.min(1, 0.9 / Math.cos(t) - 0.02)
    })
    case 'star': return polar(w, h, a => 0.8 + 0.2 * Math.cos(a * 5))
    case 'heart': return `M${n(w / 2)} ${n(h * 0.97)}C${n(w * 0.36)} ${n(h * 0.86)} 0 ${n(h * 0.62)} 0 ${n(h * 0.33)}C0 ${n(h * 0.02)} ${n(w * 0.38)} ${n(-h * 0.06)} ${n(w / 2)} ${n(h * 0.2)}C${n(w * 0.62)} ${n(-h * 0.06)} ${n(w)} ${n(h * 0.02)} ${n(w)} ${n(h * 0.33)}C${n(w)} ${n(h * 0.62)} ${n(w * 0.64)} ${n(h * 0.86)} ${n(w / 2)} ${n(h * 0.97)}Z`
    case 'cloud': return cloud(w, h, p)
    case 'bubble': {
      const b = h - p * 0.42
      const r = p * 0.6
      return `M${n(r)} 0H${n(w - r)}Q${n(w)} 0 ${n(w)} ${n(r)}V${n(b - r)}Q${n(w)} ${n(b)} ${n(w - r)} ${n(b)}H${n(p * 1.7)}Q${n(p * 1.3)} ${n(h)} ${n(p * 0.55)} ${n(h)}Q${n(p * 0.95)} ${n(h - p * 0.2)} ${n(p * 0.8)} ${n(b)}H${n(r)}Q0 ${n(b)} 0 ${n(b - r)}V${n(r)}Q0 0 ${n(r)} 0Z`
    }
    case 'ticket': {
      const r = p * 0.34
      const k = p * 0.3
      const m = h / 2
      return `M${n(r)} 0H${n(w - r)}Q${n(w)} 0 ${n(w)} ${n(r)}V${n(m - k)}A${n(k)} ${n(k)} 0 0 0 ${n(w)} ${n(m + k)}V${n(h - r)}Q${n(w)} ${n(h)} ${n(w - r)} ${n(h)}H${n(r)}Q0 ${n(h)} 0 ${n(h - r)}V${n(m + k)}A${n(k)} ${n(k)} 0 0 0 0 ${n(m - k)}V${n(r)}Q0 0 ${n(r)} 0Z`
    }
    default: return round(w, h, p * 0.42)
  }
}
