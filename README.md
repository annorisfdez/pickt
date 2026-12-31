<div align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="./logo/pickt-light.svg" />
    <img src="./logo/pickt-dark.svg" alt="PICKT Logo" width="200" />
  </picture>

  <h1>PICKT — Make Your Call</h1>

  <p>
    <strong>A playful, mobile-first WebGL prediction card experience for The Game Awards 2026 featuring Three.js + Draco 3D assets, expressive animal mascots, animated sticker packs, and zero sign-up required.</strong>
  </p>

  <p>
    <a href="https://annorisfdez.github.io/pickt/">
      <img src="https://img.shields.io/badge/Live%20Demo-annorisfdez.github.io%2Fpickt-7C3AED?style=for-the-badge&labelColor=0D0B14" alt="Live Demo" />
    </a>
    &nbsp;
    <a href="https://github.com/annorisfdez/pickt">
      <img src="https://img.shields.io/badge/GitHub-annorisfdez%2Fpickt-F1EEF6?style=for-the-badge&labelColor=0D0B14" alt="GitHub Repository" />
    </a>
  </p>

  <p>
    <img src="https://img.shields.io/badge/Three.js-WebGL%20%2B%20Draco-0D0B14?style=for-the-badge&logo=threedotjs&logoColor=F1EEF6" alt="Three.js & Draco" />
    <img src="https://img.shields.io/badge/Vite-Static%20Bundle-7C3AED?style=for-the-badge&logo=vite&logoColor=FFFFFF" alt="Vite" />
    <img src="https://img.shields.io/badge/Assets-Mascots%20%26%20Stickers-0D0B14?style=for-the-badge&labelColor=1F1B2E" alt="Mascots and Stickers" />
    <img src="https://img.shields.io/badge/Node.js-Static%20Server-0D0B14?style=for-the-badge&logo=nodedotjs&logoColor=68A063" alt="Node.js" />
  </p>
</div>

---

<div align="center">
  <a href="https://annorisfdez.github.io/pickt/">
    <img src="./pickt-demo.gif" alt="PICKT animated walkthrough preview" width="100%" />
  </a>
  <br />
  <sub><em>Live preview recorded from the interactive card experience — <a href="https://annorisfdez.github.io/pickt/">open the live demo</a>.</em></sub>
</div>

---

## What It Does

**PICKT** invites players to *"call the winners of The Game Awards 2026 before the jury — six categories, one signed card, no sign-up."* It pairs a tactile **Three.js + WebGL** card stage (accelerated with local **Draco** WASM geometry compression) with charming animal mascots (`cat`, `duck`, `fox`, `frog`, `octopus`, `owl`, `panda`, `rabbit`), status stamp overlays (`played`, `watched`, `dropped`, `notplayed`, `lock`), and crisp mobile-first typography.

---

## What Problem It Solves

Community prediction tools for awards shows and gaming events are usually locked behind account walls, cluttered forms, or bland spreadsheet checklists. **PICKT** replaces friction with instant personality: open the page, make six picks on a visual card decorated with custom mascots and stickers, and get a signed card feel with zero sign-up.

---

## Who It's For

- **Gaming communities and awards-show fans** who want a fun, shareable ballot card without creating another account.
- **Consumer product teams** studying playful mascot branding, sticker visual languages, and thumb-friendly mobile UI.
- **Frontend &amp; WebGL builders** exploring **Draco WASM mesh decoding** and dark/light SVG branding inside a lightweight static bundle.

---

## Key Features

- **Six-Category Prediction Card Flow:** Clean, playful ballot experience built around calling winners before the jury with no login barrier.
- **Three.js + Draco WebGL Stage:** Uses local `draco_decoder.wasm` and `draco_wasm_wrapper.js` to decode compressed 3D assets directly in the browser.
- **Expressive Mascot &amp; Sticker Library:** Includes 8 character mascots (`cat`, `duck`, `fox`, `frog`, `octopus`, `owl`, `panda`, `rabbit`) plus dotted, light, and standard sticker variants.
- **Tactile Status Stamps:** Dedicated status badges (`played`, `watched`, `dropped`, `notplayed`, `lock-en`) reinforce card personality at a glance.
- **Adaptive Dark/Light Wordmarks:** Pairs `pickt-dark.svg` and `pickt-light.svg` so the brand stays legible across light and dark surfaces.
- **Built-In Local Server &amp; Check Script:** Ships `server.mjs` (port `5184`) with proper `.wasm`, `.glb`, `.woff2`, and `.avif` MIME headers plus `check.mjs`.

---

## Tech Stack

| Layer | Technology |
| :--- | :--- |
| **3D & WebGL** | Three.js, local Draco WASM decoder (`draco_decoder.wasm`) |
| **Frontend Bundle** | Vite-built static HTML5, CSS3, JS (`assets/`, `custom.js`, `custom.css`) |
| **Visual System** | WebP mascots (`mascots/cine/`), sticker variants (`card/stickers/`), status stamps |
| **Brand Assets** | Adaptive SVG logos (`pickt-dark.svg`, `pickt-light.svg`), custom fonts |
| **Local Server & QA** | Node.js ESM (`server.mjs`, port `5184`, `npm run check`) |
| **Hosting** | GitHub Pages (`main` branch static deployment) |

---

## Live Demo

Explore the live interactive experience here: **[https://annorisfdez.github.io/pickt/](https://annorisfdez.github.io/pickt/)**

**What to try:**
1. Move your pointer over the **opening hero card** to watch the WebGL depth, mascots, and stickers respond smoothly.
2. Scroll through the **six prediction categories** and notice how the dark violet aesthetic frames cover art and stamp badges.
3. Resize to a mobile width (or open on your phone) to experience the **thumb-friendly card rhythm** and custom `PICKT` header bar.

---

## How to Install & Run Locally

Clone the repository and run the included Node.js static server (`server.mjs`):

```bash
git clone https://github.com/annorisfdez/pickt.git
cd pickt
node server.mjs
```

Or use the npm scripts from `package.json`:

```bash
npm start
# Run the built-in check script
npm run check
```

Open **`http://127.0.0.1:5184`** in your browser. Override the port with `PORT=8080 node server.mjs`.

---

## Key Screenshots

### Live Website Walkthrough

| Desktop Hero (`1440×900`) | Prediction Card Experience |
| :---: | :---: |
| <img src="./assets/showcase/01-hero.png" alt="PICKT Hero" width="420" /> | <img src="./assets/showcase/02-mid-top.png" alt="PICKT Core Experience" width="420" /> |

| Mascots &amp; Interactive Details | Footer &amp; Finale |
| :---: | :---: |
| <img src="./assets/showcase/03-mid-bottom.png" alt="PICKT Interactive Showcase" width="420" /> | <img src="./assets/showcase/04-footer.png" alt="PICKT Footer" width="420" /> |

<div align="center">
  <p><strong>Mobile Responsive View (<code>390×844</code>)</strong></p>
  <img src="./assets/showcase/05-mobile.png" alt="PICKT Mobile View" width="260" />
</div>

### Mascot &amp; Sticker Artwork (WebP)

| Cat Mascot | Duck Mascot | Fox Mascot | Frog Mascot |
| :---: | :---: | :---: | :---: |
| <img src="./mascots/cine/cat.webp" alt="PICKT Cat Mascot" width="160" /> | <img src="./mascots/cine/duck.webp" alt="PICKT Duck Mascot" width="160" /> | <img src="./mascots/cine/fox.webp" alt="PICKT Fox Mascot" width="160" /> | <img src="./mascots/cine/frog.webp" alt="PICKT Frog Mascot" width="160" /> |

---

## What I Learned Building It

- **Serving WASM cleanly:** Configuring `application/wasm` MIME headers inside `server.mjs` so Draco geometry decoding executes swiftly without fallback slowdowns.
- **Playful UI without visual chaos:** Organizing multiple sticker variants, mascot illustrations, and status stamps around strict dark-violet contrast and crisp typography.
- **Zero-account UX clarity:** Designing an entire product flow around a single signed ballot card so first-time visitors immediately understand what to do.
- **Adaptive brand marks:** Keeping light and dark SVG wordmarks crisp across both README themes and in-app surfaces.

---

## Project Status & Future Improvements

**Current status:** Live, responsive, and deployed on GitHub Pages with verified WebGL/Draco assets and local Node.js server.

**Planned improvements:**
- Add **URL-encoded pick sharing** so friends can compare ballots without any backend database.
- Build a **PNG export generator** for downloading a signed high-resolution card directly from the canvas.
- Add **custom sticker drag-and-drop placement** with snap rotation angles.
- Support **keyboard navigation** across categories and nominee tiles.
