# Portfollio

The portfolio of Rodener Dajes, built as one big sheet of foam full of holes. Every letter, skill, project and job is a rubber charm you can pull out, drag and pop into other holes.

## Run it

```bash
npm install
npm run dev
```

`npm run build` writes the finished site to `dist/`. It is a static site, so any host works. On Vercel, import the repo and keep the default Vite settings.

## Change it

| To change | Edit |
| :-- | :-- |
| Text, links, colours, projects and skills | `src/content.ts` |
| Where charms start on desktop, tablet and phone | `src/layouts.ts` |
| Charm outlines | `src/shapes.ts` |
| Foam colours | `foams` in `src/App.tsx` |

A new charm needs an entry in `content.ts` and a place in all three layouts.

## How it works

- Charms snap to the nearest free holes, so they never overlap.
- Your arrangement is saved in the browser. "Put back" restores the original.
- On a touch screen, press and hold a charm to pick it up. Swiping still scrolls.
- With a keyboard, tab to a charm and press the arrow keys.

Built with React, TypeScript and Vite. Skill icons are from [Simple Icons](https://simpleicons.org).
