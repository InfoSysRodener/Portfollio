// Where each charm starts, counted in holes: [column, row, width, height].
export type Box = [x: number, y: number, w: number, h: number]
export type Layout = { cols: number; rows: number; places: Record<string, Box> }

const row = (id: string, count: number, x: number, y: number, w: number, h: number) =>
  Object.fromEntries(Array.from({ length: count }, (_, i) => [`${id}${i}`, [x + i * w, y, w, h] as Box]))

const skillIds = ['threejs', 'react', 'typescript', 'nextjs', 'glsl', 'vue', 'tailwind', 'javascript', 'blender', 'nodejs', 'gsap', 'laravel', 'firebase', 'nuxt', 'aws', 'vite', 'mongodb', 'mysql', 'git']

/** Scatter the skills over the given spots, in order. */
const skills = (spots: [number, number][]) =>
  Object.fromEntries(skillIds.map((id, i) => [id, [...spots[i], 2, 2] as Box]))

const wide: Layout = {
  cols: 24, rows: 64,
  places: {
    ...row('a', 7, 1, 1, 3, 3), ...row('b', 5, 1, 5, 3, 3),
    heart: [22, 2, 1, 1], intro: [17, 5, 6, 5], hint: [2, 9, 6, 2], face: [11, 9, 2, 2],
    'h-skills': [1, 13, 6, 2],
    ...skills([[9, 13], [12, 14], [15, 13], [18, 14], [21, 13], [1, 16], [4, 17], [7, 16], [10, 17], [13, 16], [16, 17], [19, 16], [2, 20], [5, 19], [8, 20], [11, 19], [14, 20], [17, 19], [20, 20]]),
    'h-work': [1, 24, 5, 2],
    arundaya: [7, 24, 8, 7], selaras: [16, 25, 7, 6], enchantui: [1, 27, 5, 4],
    outland: [1, 32, 7, 6], projectseed: [9, 33, 7, 6], stack: [17, 32, 5, 4],
    ocean: [2, 39, 5, 4], photograph: [10, 40, 5, 4], sms: [18, 38, 5, 4],
    'h-jobs': [1, 45, 9, 2],
    'job-kaya': [12, 45, 11, 3], 'job-seed': [1, 48, 10, 3], 'job-selaras': [12, 50, 11, 3], 'job-fourello': [1, 52, 11, 3], school: [13, 54, 10, 2], star: [22, 48, 1, 1],
    'h-contact': [1, 57, 8, 2], mail: [10, 57, 8, 4], github: [19, 57, 3, 3], linkedin: [5, 60, 3, 3],
  },
}

const medium: Layout = {
  cols: 14, rows: 88,
  places: {
    ...row('a', 7, 0, 1, 2, 2), ...row('b', 5, 0, 4, 2, 2),
    heart: [12, 4, 1, 1], intro: [6, 7, 7, 5], hint: [1, 7, 4, 2], face: [2, 10, 2, 2],
    'h-skills': [1, 14, 6, 2],
    ...skills([[8, 14], [11, 15], [1, 17], [4, 18], [7, 17], [10, 18], [1, 20], [4, 21], [7, 20], [10, 21], [2, 23], [5, 24], [8, 23], [11, 24], [0, 26], [3, 27], [6, 26], [9, 27], [12, 27]]),
    'h-work': [1, 31, 5, 2],
    arundaya: [1, 34, 7, 6], enchantui: [9, 32, 5, 4], selaras: [6, 41, 7, 6], stack: [0, 41, 5, 4], ocean: [9, 37, 5, 4],
    outland: [0, 48, 7, 6], photograph: [8, 48, 5, 4], projectseed: [6, 55, 7, 6], sms: [0, 55, 5, 4],
    'h-jobs': [1, 63, 9, 2],
    'job-kaya': [1, 66, 11, 3], 'job-seed': [2, 69, 11, 3], 'job-selaras': [1, 72, 11, 3], 'job-fourello': [2, 75, 11, 3], school: [1, 78, 10, 2], star: [12, 64, 1, 1],
    'h-contact': [1, 81, 8, 2], mail: [1, 84, 7, 3], github: [9, 84, 2, 2], linkedin: [11, 81, 2, 2],
  },
}

const narrow: Layout = {
  cols: 8, rows: 116,
  places: {
    ...row('a', 7, 0, 1, 1, 2), ...row('b', 5, 0, 3, 1, 2),
    heart: [6, 3, 1, 1], intro: [0, 6, 8, 5], hint: [0, 12, 5, 2], face: [6, 12, 2, 2],
    'h-skills': [0, 15, 5, 2],
    ...skills([[6, 15], [0, 18], [3, 17], [6, 18], [1, 20], [3, 20], [6, 21], [0, 23], [2, 23], [5, 23], [0, 26], [3, 25], [6, 26], [1, 28], [4, 28], [6, 29], [0, 31], [3, 30], [6, 32]]),
    'h-work': [0, 35, 5, 2],
    arundaya: [0, 38, 8, 7], enchantui: [1, 45, 6, 4], selaras: [0, 50, 8, 7], stack: [0, 57, 6, 4],
    outland: [0, 62, 8, 7], ocean: [2, 69, 6, 4], projectseed: [0, 74, 8, 7], photograph: [0, 81, 6, 4], sms: [2, 85, 6, 4],
    'h-jobs': [0, 90, 7, 2], star: [7, 90, 1, 1],
    'job-kaya': [0, 92, 8, 4], 'job-seed': [0, 96, 8, 3], 'job-selaras': [0, 99, 8, 4], 'job-fourello': [0, 103, 8, 3], school: [0, 106, 8, 3],
    'h-contact': [0, 110, 6, 2], mail: [0, 113, 5, 3], github: [6, 110, 2, 2], linkedin: [6, 113, 2, 2],
  },
}

export function layoutFor(width: number): Layout & { name: string } {
  if (width < 640) return { name: 'narrow', ...narrow }
  if (width < 1100) return { name: 'medium', ...medium }
  return { name: 'wide', ...wide }
}
