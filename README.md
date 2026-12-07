<h1 align="center">🖥️ macOS-Inspired Portfolio</h1>

<p align="center">
  A personal portfolio that looks and feels like a macOS desktop — with a menu bar, a Dock,
  draggable windows and an "About Me" app — built with Next.js, React and Chakra UI.
</p>

<p align="center">
  <img alt="Next.js" src="https://img.shields.io/badge/Next.js-15-black?logo=next.js" />
  <img alt="React" src="https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black" />
  <img alt="Chakra UI" src="https://img.shields.io/badge/Chakra_UI-2-319795?logo=chakraui&logoColor=white" />
  <img alt="TypeScript" src="https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white" />
  <img alt="Framer Motion" src="https://img.shields.io/badge/Framer_Motion-11-0055FF?logo=framer&logoColor=white" />
</p>

<p align="center">
  <img src="docs/screenshots/desktop.webp" alt="Desktop with menu bar, desktop icons and Dock" width="900" />
</p>

---

## 📑 Table of Contents

- [Features](#-features)
- [Screenshots](#-screenshots)
- [Tech Stack](#-tech-stack)
- [Getting Started](#-getting-started)
- [Available Scripts](#-available-scripts)
- [Project Structure](#-project-structure)
- [Customization](#-customization)
- [Performance Notes](#-performance-notes)
- [Deployment](#-deployment)
- [Author](#-author)
- [Credits & Disclaimer](#-credits--disclaimer)

---

## ✨ Features

### Desktop experience
- **Menu bar** with working menus (system, app, *Go* and *View*), a full-screen toggle and a live clock.
- **Dock** with hover magnification (spring animations), tooltips and "open app" indicators. Magnification is disabled on touch screens.
- **Desktop icons** that stay visible on every page, so windows always open on top of the same desktop.

### Windows
- Glass-style windows with **traffic-light buttons**: close, minimize and zoom (green button or double-click on the title bar).
- **Drag & drop** with mouse or touch, constrained to the desktop area so windows never end up under the menu bar or the Dock.
- Smooth **open/close animations**.

### "About Me" app (`/cv`)
- The CV lives inside its own window with a **sidebar** (Profile, Skills, Journey, Now, Contact) that turns into **tabs on mobile**.
- **Skills** shown as a grid of cards (React / React Native, Next.js, TypeScript, Angular, Node.js, Python, .NET and SQL Server), each linking to the technology's official site.
- Animated transitions between sections.
- **Accent color picker** that re-themes the CV in real time.
- Has its own URL, so you can share a direct link to the CV.

### Projects & Notes
- A Finder-like **Projects** window listing repositories, each opening on GitHub in a new tab.
- A **TextEdit** note with information about the site.

### Extras
- Fully **responsive**: desktop, tablet and mobile layouts.
- 🎮 **A hidden easter egg**: try a certain classic cheat code on your keyboard… Press any key or tap to close it.

---

## 📸 Screenshots

| About Me app | Projects window |
| :---: | :---: |
| <img src="docs/screenshots/about-me.webp" alt="About Me window showing the Skills section" width="440" /> | <img src="docs/screenshots/projects.webp" alt="Projects window with repository folders" width="440" /> |

<p align="center">
  <img src="docs/screenshots/mobile.webp" alt="Mobile layout of the About Me app" width="260" />
  <br />
  <em>Mobile layout</em>
</p>

---

## 🧰 Tech Stack

| Area | Technology |
| --- | --- |
| Framework | [Next.js 15](https://nextjs.org/) (App Router) |
| UI library | [React 19](https://react.dev/) |
| Components & styling | [Chakra UI 2](https://v2.chakra-ui.com/) + [Emotion](https://emotion.sh/) (server-rendered via `@chakra-ui/next-js`) |
| Animations | [Framer Motion 11](https://www.framer.com/motion/) |
| Dragging | [react-draggable](https://github.com/react-grid-layout/react-draggable) |
| Icons | [react-icons](https://react-icons.github.io/react-icons/), [lucide-react](https://lucide.dev/) |
| Language | [TypeScript 5](https://www.typescriptlang.org/) |
| Linting | ESLint (`next/core-web-vitals`) |

---

## 🚀 Getting Started

### Prerequisites

- **Node.js 18.18 or newer** (Node 20 LTS or later recommended)
- **npm** (the repository uses `package-lock.json`)

### Installation

```bash
# 1. Clone the repository
git clone https://github.com/thedraxx/MacOs-Profile.git
cd MacOs-Profile

# 2. Install dependencies
npm install

# 3. Start the development server
npm run dev
```

Then open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 📜 Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Starts the development server with hot reload. |
| `npm run build` | Creates an optimized production build. |
| `npm run start` | Serves the production build (run `npm run build` first). |
| `npm run lint` | Runs ESLint with the Next.js rules. |

---

## 🗂️ Project Structure

```text
.
├── docs/screenshots/          # Images used in this README
├── public/                    # Static assets (wallpaper, icons) in WebP
└── src/
    ├── app/
    │   ├── layout.tsx         # Root layout and metadata
    │   ├── page.tsx           # Desktop (home)
    │   └── cv/page.tsx        # "About Me" app window
    ├── components/
    │   ├── MacOS/             # DesktopShell, MenuBar, Dock, MacWindow
    │   ├── Desktop/           # Desktop icons
    │   ├── ShowFolder/        # Projects / TextEdit window
    │   ├── CV/                # CV sections (Profile, Skills, Journey, Now, Contact)
    │   ├── KonamiCode/        # Easter egg overlay
    │   ├── changeColor/       # Accent color picker
    │   ├── context/           # React contexts (open folder, accent color)
    │   └── database/          # Content: projects, folders and links
    ├── hooks/                 # Custom hooks (Konami code)
    ├── providers/             # Chakra + context providers
    └── theme/                 # Chakra theme (fonts, global styles)
```

### How it fits together

- **`DesktopShell`** renders everything that is shared between pages: wallpaper, menu bar, desktop icons, the window area and the Dock. Pages only add their own windows as `children`.
- **`MacWindow`** is the reusable window component (title bar, traffic lights, dragging, zoom and animations). Both the CV and the Projects/TextEdit windows use it.
- Global state is kept in two small React contexts: **which folder window is open** and **the current accent color**.

---

## 🎨 Customization

Most of the content can be changed without touching the UI components:

| What | Where |
| --- | --- |
| Projects shown in the Projects window | `src/components/database/Proyects.ts` |
| TextEdit note, GitHub / LinkedIn / source links | `src/components/database/Folders.ts` |
| CV sections and texts | `src/components/CV/Pages/` |
| Skills cards (icon, name, link) | `TECHNOLOGIES` in `src/components/CV/Pages/1/Page1.tsx` |
| Order and names of the CV tabs | `SECTIONS` in `src/app/cv/page.tsx` |
| Accent colors | `COLORS` in `src/components/changeColor/ChangeColor.tsx` |
| Dock apps | `items` in `src/components/MacOS/Dock.tsx` |
| Menu bar menus | `menus` in `src/components/MacOS/MenuBar.tsx` |
| Wallpaper | Replace `public/wallpaper.webp` |
| Fonts and global styles | `src/theme/Theme.tsx` |

**Adding a project** is a single entry:

```ts
// src/components/database/Proyects.ts
export const Proyects: Proyect[] = [
  { name: "My New App", url: "https://github.com/your-user/my-new-app" },
  // ...
];
```

> **Tip:** keep the wallpaper large (2560 px wide or more) and in WebP. `next/image` automatically serves smaller AVIF/WebP versions to each device.

---

## ⚡ Performance Notes

- All images are **WebP**, resized to the size they are displayed at; `next/image` serves **AVIF** when supported.
- The wallpaper is loaded with `priority` to speed up the Largest Contentful Paint.
- Chakra/Emotion styles are **rendered on the server**, so there is no unstyled flash on first load.
- React contexts are memoized to avoid unnecessary re-renders, and the easter egg lives in an isolated component.

---

## ☁️ Deployment

The easiest way to deploy is [Vercel](https://vercel.com/new): import the repository and keep the default Next.js settings. Every pull request gets its own preview URL.

Any platform that supports Next.js works too:

```bash
npm run build
npm run start
```

---

## 👤 Author

**Francisco Cerrano** — FullStack Developer

- GitHub: [@thedraxx](https://github.com/thedraxx)
- LinkedIn: [Francisco Isaac Cerrano](https://www.linkedin.com/in/iscodev/)
- Twitter / X: [@ThedraxxWorld](https://twitter.com/ThedraxxWorld)
- Email: cerrano.francisco22@gmail.com

---

## 🙏 Credits & Disclaimer

- Credits to **Gonzalo Pozzo** for the original idea.
- This is a personal, non-commercial project **inspired by** the macOS interface. It is not affiliated with, endorsed by or sponsored by Apple Inc. macOS is a trademark of Apple Inc.
- Wallpapers, app icons and the easter egg GIF belong to their respective owners.
