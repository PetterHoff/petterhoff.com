# petterhoff.com

My personal site: one page, with a small solar system where each planet is a part of my career. Built with
[Astro](https://astro.build), which turns the files in `src/` into plain HTML, CSS and
JavaScript.

## Commands

| Command           | What it does                                    |
| :---------------- | :---------------------------------------------- |
| `npm install`     | Installs what the project needs. Run this first |
| `npm run dev`     | Shows the site at `localhost:4321`              |
| `npm run build`   | Makes the finished site in `dist/`              |
| `npm run preview` | Shows the finished site before you publish it   |

## Where to change things

| I want to change                             | File                               |
| :------------------------------------------- | :--------------------------------- |
| Jobs, education, dates                       | `src/data/career.ts`               |
| Facts at the top, tech stack, links          | `src/data/profile.ts`              |
| Name and introduction                        | `src/components/Hero.astro`        |
| Colours and fonts for the whole site         | `src/styles/global.css`            |
| Where the planets are, and their size        | `src/solar-system/planets.ts`      |
| How the solar system looks                   | `src/components/SolarSystem.astro` |
| How the solar system behaves                 | `src/solar-system/main.ts`         |
| Title in the browser tab, search description | `src/layouts/Layout.astro`         |

## How it fits together

```text
src/
├── pages/index.astro          the page, start reading here
├── layouts/Layout.astro       the frame around the page
├── styles/global.css          colours, fonts and basic text styles
├── data/
│   ├── career.ts              categories and roles
│   └── profile.ts             facts, skills and links
├── components/
│   ├── Hero.astro             the first screen
│   ├── SolarSystem.astro      draws the solar system
│   ├── PlanetMenu.astro       shown instead of the solar system on mobile
│   ├── Planet.astro           draws one planet
│   ├── RoleEntry.astro        one job or degree
│   ├── TechStack.astro        languages and tools
│   └── Entry.astro            a row with a label, used by the two above
└── solar-system/
    ├── planets.ts             where the planets are and how they look
    ├── main.ts                clicks, dragging, scrolling
    ├── rocket.ts              moves and turns the rocket
    ├── opening.ts             the animation when the page opens
    └── stars.ts               draws the stars
```

## Reading an `.astro` file

```astro
---
const name = "Petter"; // runs when the site is built, not in the browser
---

<h1>{name}</h1>          <!-- HTML. Curly brackets insert values from above -->

<style>
    h1 { color: white; } /* only applies to this file */
</style>

<script>
    // Runs in the visitor's browser.
</script>
```
