<p align="center">
  <img src="https://capsule-render.vercel.app/api?type=waving&color=gradient&customColorList=0,2,3,5,6&height=220&section=header&text=MIRA%20VALE&fontSize=58&fontColor=F3F0E8&fontAlignY=38&desc=ART%20DIRECTION%20%E2%80%A2%20VISUAL%20IDENTITY%20%E2%80%A2%20IMAGE&descAlignY=60&descSize=13&animation=fadeIn" alt="Mira Vale animated portfolio banner" width="100%" />
</p>

<p align="center">
  <img src="https://readme-typing-svg.demolab.com?font=DM+Sans&weight=400&size=18&pause=1300&color=E8E1D7&center=true&vCenter=true&width=760&lines=A+considered+portfolio%2C+made+to+move.;Next.js+%2B+Three.js+%2B+GSAP+%2B+Lenis.;A+small+room+for+good+work." alt="Animated project description" />
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Next.js-16.4-111111?style=flat-square&logo=nextdotjs&logoColor=white" alt="Next.js" />
  <img src="https://img.shields.io/badge/Three.js-3D%20mark-111111?style=flat-square&logo=threedotjs&logoColor=white" alt="Three.js" />
  <img src="https://img.shields.io/badge/GSAP-motion-111111?style=flat-square&logo=greensock&logoColor=88CE02" alt="GSAP" />
  <img src="https://img.shields.io/badge/Lenis-smooth%20scroll-111111?style=flat-square" alt="Lenis" />
  <img src="https://img.shields.io/badge/GitHub%20Pages-ready-111111?style=flat-square&logo=github&logoColor=white" alt="GitHub Pages ready" />
</p>

<p align="center">
  <img src="https://capsule-render.vercel.app/api?type=rect&color=gradient&customColorList=0,1,2,3,4,5,6&height=4&section=header" alt="Animated rainbow divider" width="100%" />
</p>

> A dark, image-led portfolio template for an independent creative practice. The example identity and case studies are fictional; replace them with your own story before publishing.

<p align="center"><a href="#preview">Preview</a> &nbsp;·&nbsp; <a href="#what-is-included">What’s included</a> &nbsp;·&nbsp; <a href="#make-it-yours">Make it yours</a> &nbsp;·&nbsp; <a href="#publish">Publish</a></p>

## The short version

A minimal portfolio with a little movement in the right places: a slowly turning Three.js sculpture, an elastic project index, a paper-coloured menu, scroll-timed case studies and a responsive layout that still feels deliberate on a phone.

The visual study began with a black-and-white art-direction portfolio. This is a new implementation: original page copy, a different fictional identity, fresh project names, and separately sourced demo photography. It is not an export or a copy of the reference site's source code.

## Preview

### Run it on your computer

You’ll need **Node.js 20 or newer**.

```bash
npm install
npm run dev
```

Open **http://localhost:3000**. Stop the local server with `Ctrl + C` in the terminal.

### See it on GitHub Pages

After the first successful Actions deployment, open the URL shown in **Settings → Pages** or on the **Actions** run. A typical project-repository URL looks like:

```text
https://YOUR-GITHUB-NAME.github.io/mira-vale-portfolio-template/
```

The included workflow builds a static export and automatically adds the repository path for GitHub Pages. Use the local-only file `PRIVATE_PUBLISH_GUIDE.md` for the full drag-and-drop publishing walkthrough. That personal guide is intentionally ignored by Git and should not be uploaded.

## What’s included

| Route            | What it does                                                                                                        |
| ---------------- | ------------------------------------------------------------------------------------------------------------------- |
| `/`              | A one-screen index with a custom Three.js mark and pinned folio line                                                |
| `/work/`         | Seven-project carousel: drag, swipe, click, use the arrow controls, or press ← / →                                  |
| `/work/[slug]/`  | Seven complete case-study pages with image sequences, services, stats, production notes and next-project navigation |
| `/about/`        | Rotating text orbit, portrait, practice notes, scope and selected work                                              |
| `/inquire/`      | Direct email and social links with a compact availability note                                                      |
| Any unknown path | A designed 404 with working routes back into the portfolio                                                          |

## Details that matter

- **Responsive by construction:** six-column editorial grids become clean two-column layouts on smaller screens; the project gallery supports touch and mouse input.
- **Motion with a reason:** GSAP handles entrances, the menu and scroll reveals. Lenis and ScrollTrigger share one animation ticker. The Three.js mark follows pointer movement without blocking the page.
- **Small interactions:** custom cursor labels, a clipped menu reveal, hover states, project counter, keyboard controls and clear focus styles.
- **Reduced-motion support:** prefers-reduced-motion turns off the smooth-scroll driver and most decorative motion.
- **Self-contained presentation:** fonts and portfolio photographs are local, so the website does not depend on a remote image CDN at runtime.
- **Static export:** no server, database or API keys are needed to publish on GitHub Pages.

## Make it yours

### 1. Change the name, contact details and case studies

Start in [`lib/site-data.ts`](lib/site-data.ts). The `site` object controls the name, role, email, availability and social links. The `projects` array holds each case study’s title, description, location, services, stats, notes, image paths and alt text.

Each project needs a unique `slug`. Keep the matching image folder under `public/images/projects/<slug>/`, or update the paths in the data file when you rename it.

### 2. Replace the photographs

Project and portrait assets live in `public/images/`. Keep the file names if you want the simplest swap: replace the existing image file with a new one at the same path. Update the corresponding `alt` text in `lib/site-data.ts` and `app/about/page.tsx`.

The included photos are demo content from Pexels. Their source links and license notes are in [`ASSET_CREDITS.md`](ASSET_CREDITS.md). Do not present the fictional projects, metrics or biography as your own real client history.

### 3. Adjust the look

- Global palette, spacing, responsive layout and hover styles: [`app/globals.css`](app/globals.css)
- Homepage 3D sculpture: [`components/ThreeMark.tsx`](components/ThreeMark.tsx)
- Carousel behaviour: [`components/ProjectsCarousel.tsx`](components/ProjectsCarousel.tsx)
- Menu, cursor, loader, smooth scrolling and footer: [`components/SiteChrome.tsx`](components/SiteChrome.tsx)
- Page structure: `app/`

The two bundled font files are **DM Sans** and **Instrument Serif**, loaded locally through `next/font/local`.

## Project structure

```text
app/                         App Router pages and global CSS
components/                  Three.js mark, carousel and site interactions
lib/site-data.ts             All editable sample content
public/images/               Local demo photography
public/fonts/                Local WOFF2 font files
.github/workflows/deploy.yml GitHub Pages build and deploy workflow
ASSET_CREDITS.md             Photo and font source notes
```

## License notes

The portfolio source is provided as a template. Demo photographs and font files retain their own licenses; check [`ASSET_CREDITS.md`](ASSET_CREDITS.md) before reusing them. The Pexels license permits website use, but do not imply that a pictured person or brand endorses your work or sell the photos as standalone files.

<p align="center">
  <img src="https://capsule-render.vercel.app/api?type=waving&color=gradient&customColorList=0,2,3,5,6&height=120&section=footer" alt="Animated closing color wave" width="100%" />
</p>
