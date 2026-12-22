import type { Shape } from './shapes'
import arundaya from './assets/arundaya.webp'
import selaras from './assets/selaras.webp'
import outland from './assets/outland.webp'
import projectseed from './assets/projectseed.webp'

// Everything on the board is listed here. To add a charm: add it to `charms`,
// then give it a place in each layout in layouts.ts.

export const email = 'dajesrodener8@gmail.com'
const gh = 'https://github.com/InfoSysRodener/'

type Base = { id: string; color: string; tilt?: number; shape?: Shape }
export type Charm = Base & (
  | { kind: 'letter'; text: string }
  | { kind: 'heading'; text: string }
  | { kind: 'icon'; icon: string; label: string; href?: string }
  | { kind: 'toy'; toy: 'heart' | 'face' | 'star' }
  | { kind: 'note'; text: string; touchText?: string; big?: boolean }
  | { kind: 'photo'; title: string; text: string; stack: string; image: string; href?: string }
  | { kind: 'build'; title: string; text: string; stack: string; href: string }
  | { kind: 'job'; title: string; years: string; text: string }
  | { kind: 'mail' }
)

const c = {
  red: '#f2553d', yellow: '#ffd043', white: '#ffffff', pink: '#ffa3c7',
  mint: '#86e0b8', ink: '#18233f', orange: '#ff9a3d', lilac: '#c9b6ff',
}

const letters = (word: string, row: string, colors: string[]): Charm[] =>
  [...word].map((text, i) => ({ id: `${row}${i}`, kind: 'letter', text, color: colors[i % colors.length], tilt: [-3, 2, -1, 3, -2, 1, 3][i] }))

const skill = (icon: string, label: string, color: string, shape: Shape, tilt = 0): Charm =>
  ({ id: icon, kind: 'icon', icon, label, color, shape, tilt })

export const charms: Charm[] = [
  ...letters('Rodener', 'a', [c.white, c.yellow, c.red, c.pink, c.mint, c.white, c.orange]),
  ...letters('Dajes', 'b', [c.pink, c.white, c.yellow, c.mint, c.red]),
  { id: 'intro', kind: 'note', big: true, shape: 'bubble', color: c.white, text: 'Hi! I’m a web developer from Caloocan City, Philippines. I build interfaces and 3D for the browser, and the backends behind them.' },
  { id: 'hint', kind: 'note', shape: 'round', color: c.yellow, tilt: -2, text: 'Pull a charm out and pop it in anywhere.', touchText: 'Press and hold a charm, then drag it.' },
  { id: 'heart', kind: 'toy', toy: 'heart', shape: 'heart', color: c.red, tilt: 8 },
  { id: 'face', kind: 'toy', toy: 'face', shape: 'flower', color: c.yellow, tilt: -6 },

  { id: 'h-skills', kind: 'heading', text: 'Skills', color: c.white },
  skill('threejs', 'Three.js', c.ink, 'hex', -4),
  skill('react', 'React', '#7fe0fb', 'flower', 3),
  skill('typescript', 'TypeScript', '#3178c6', 'round', -3),
  skill('nextjs', 'Next.js', c.white, 'circle', 4),
  skill('glsl', 'GLSL', c.lilac, 'star', -5),
  skill('vue', 'Vue', '#7be0ae', 'hex', 5),
  skill('tailwind', 'Tailwind', '#a5ecf7', 'round', 3),
  skill('javascript', 'JavaScript', '#f7df1e', 'round', -4),
  skill('blender', 'Blender', '#ff9a3d', 'circle', 2),
  skill('nodejs', 'Node.js', '#a8e07a', 'hex', -3),
  skill('gsap', 'GSAP', '#b6f04a', 'flower', 4),
  skill('laravel', 'Laravel', '#ff8577', 'round', -4),
  skill('firebase', 'Firebase', '#ffca28', 'star', 4),
  skill('nuxt', 'Nuxt', '#5fe8b0', 'circle', -3),
  skill('aws', 'AWS', c.ink, 'round', 3),
  skill('vite', 'Vite', '#c9b6ff', 'flower', -4),
  skill('mongodb', 'MongoDB', '#8fdc92', 'circle', 4),
  skill('mysql', 'MySQL', '#a9d0f5', 'round', -2),
  skill('git', 'Git', '#ff9078', 'hex', 4),

  { id: 'h-work', kind: 'heading', text: 'Work', color: c.white },
  { id: 'arundaya', kind: 'photo', title: 'Arundaya', image: arundaya, color: c.pink, href: 'https://www.arundaya.app', text: 'Quizzes, a treasure hunt and avatars for a gallery visit.', stack: 'Next.js, Firebase' },
  { id: 'selaras', kind: 'photo', title: 'Selaras Art Space', image: selaras, color: c.orange, href: 'https://selarasartspace.netlify.app/', text: 'A 3D gallery where you can walk around and buy art.', stack: 'Nuxt, Three.js, AWS' },
  { id: 'outland', kind: 'photo', title: 'Outland Odyssey', image: outland, color: c.yellow, text: 'The site for a blockchain game by Project Seed.', stack: 'Next.js, Three.js' },
  { id: 'projectseed', kind: 'photo', title: 'Project Seed', image: projectseed, color: c.mint, text: 'Home page for a blockchain gaming company, with a 3D model.', stack: 'React, Node.js, Three.js' },
  { id: 'enchantui', kind: 'build', shape: 'cloud', title: 'enchantui', color: c.lilac, href: gh + 'enchantui', text: 'A Claude Code agent that turns a design image into a component.', stack: 'Node.js' },
  { id: 'stack', kind: 'build', shape: 'cloud', title: 'Stack Game', color: c.red, href: gh + 'THREE-JS-STACK-GAME', text: 'Block stacking with real physics and sound.', stack: 'Three.js, Cannon.js' },
  { id: 'ocean', kind: 'build', shape: 'cloud', title: 'Ocean Shaders', color: '#7fe0fb', href: gh + 'THREEJS-OCEAN-SHADERS', text: 'Waves made from Perlin noise.', stack: 'GLSL, Three.js' },
  { id: 'photograph', kind: 'build', shape: 'cloud', title: 'Photograph', color: c.white, href: gh + 'photograph-app', text: 'Albums for a photo booth, front and back.', stack: 'Laravel, React' },
  { id: 'sms', kind: 'build', shape: 'cloud', title: 'SMS Admin', color: c.mint, href: gh + 'SMS-ADMIN', text: 'Send SMS to one person or many, and read the logs.', stack: 'TanStack Start' },

  { id: 'h-jobs', kind: 'heading', text: 'Experience', color: c.white },
  { id: 'job-kaya', kind: 'job', shape: 'ticket', title: 'Indonesia Kaya', years: '2023 to 2024', color: c.yellow, text: 'Freelance. Built Arundaya’s social login, mini game and avatar maker, and kept web and Unity data in sync.' },
  { id: 'job-seed', kind: 'job', shape: 'ticket', title: 'ProjectSEED', years: '2021 to 2023', color: c.mint, text: 'Turned Figma designs into responsive sites with the design and blockchain teams.' },
  { id: 'job-selaras', kind: 'job', shape: 'ticket', title: 'Selaras Art Space', years: '2020 to 2021', color: c.pink, text: 'Freelance. Built the Nuxt app around a Three.js gallery, with sign-in and hosting on AWS.' },
  { id: 'job-fourello', kind: 'job', shape: 'ticket', title: 'Fourello', years: '2018 to 2020', color: c.white, text: 'Built and documented a Laravel REST API, an analytics admin panel and the AWS setup behind them.' },
  { id: 'school', kind: 'job', shape: 'ticket', title: 'BS Information Systems', years: '2014 to 2018', color: c.lilac, text: 'University of Caloocan City' },
  { id: 'star', kind: 'toy', toy: 'star', shape: 'star', color: c.orange, tilt: 10 },

  { id: 'h-contact', kind: 'heading', text: 'Say hello', color: c.white },
  { id: 'mail', kind: 'mail', shape: 'round', color: c.yellow, tilt: -2 },
  { id: 'github', kind: 'icon', icon: 'github', label: 'GitHub', color: c.ink, shape: 'circle', tilt: 5, href: gh },
  { id: 'linkedin', kind: 'icon', icon: 'linkedin', label: 'LinkedIn', color: '#0a66c2', shape: 'round', tilt: -4, href: 'https://www.linkedin.com/in/rodener-dajes-92168b1b2/' },
]
