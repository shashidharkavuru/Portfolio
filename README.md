# KS · Kavuru Shashidhar: 3D Developer Portfolio

An interactive 3D portfolio built with **React 19 + Vite**, **Three.js** via **React Three Fiber + Drei**, **Framer Motion** and **Lucide** icons.

- One real WebGL scene in the hero, lazy-loaded.
- Lightweight CSS 3D (perspective + transforms) for every other section.
- All content lives in `src/data/portfolio.js`.

---

## 1. Folder structure

```
ks-portfolio-3d/
├── index.html                 # HTML shell + SEO meta tags + fonts
├── vite.config.js             # Vite config (relative base, chunk limit)
├── package.json
├── .env.example               # VITE_FORMSPREE_ID for the contact form
├── public/                    # copied as-is to the build
│   ├── favicon.svg
│   ├── projects/              # ← put project screenshots here
│   └── certificates/          # ← put certificate images here
├── docs/
│   └── INTERVIEW.md           # interview questions & answers about this project
└── src/
    ├── main.jsx               # entry: loads design system, mounts <App/>
    ├── App.jsx                # page composition (section order)
    ├── data/portfolio.js      # ★ ALL CONTENT: edit this file
    ├── styles/
    │   ├── tokens.css         # design tokens: colours, type, spacing, shadows
    │   └── global.css         # reset, buttons, chips, section headings, helpers
    ├── lib/hooks.js           # useMediaQuery, useActiveSection, canUseWebGL
    └── components/
        ├── Navbar.jsx/.css
        ├── hero/
        │   ├── Hero.jsx/.css       # text + stage, pointer tracking, lazy 3D
        │   ├── Hero3DScene.jsx     # the WebGL scene (React Three Fiber)
        │   └── HeroFallback.jsx    # static CSS composition (no WebGL)
        ├── About.jsx/.css
        ├── Skills.jsx/.css
        ├── projects/
        │   ├── Projects.jsx/.css   # gallery + modal state
        │   ├── ProjectCard3D.jsx   # tilting, layered project card
        │   ├── ProjectModal.jsx    # accessible details dialog
        │   └── ProjectMock.jsx     # illustrated preview until screenshots exist
        ├── Experience.jsx/.css
        ├── Education.jsx/.css
        ├── BeyondTheCode.jsx/.css
        ├── Contact.jsx/.css
        ├── Footer.jsx/.css
        └── ui/
            ├── TiltCard.jsx        # reusable CSS-3D tilt card (Framer Motion springs)
            ├── Reveal.jsx          # fade-up on scroll
            └── BrandIcons.jsx      # GitHub / LinkedIn SVG logos
```

## 2. Install and run

You need Node.js 20 or newer (`node -v` to check).

```bash
npm install        # install dependencies (first time only)
npm run dev        # start the dev server → http://localhost:5173
npm run build      # production build into dist/
npm run preview    # serve the production build locally → http://localhost:4173
```

## 3. Personalise it (edit `src/data/portfolio.js`)

### Profile photo
1. Save a clear, well-lit photo as `public/profile.jpg`. A portrait (4:5) of about 800×1000 px works best; compress it at squoosh.app to under 200 KB.
2. In `portfolio.js` set `photo: "/profile.jpg"`.

The arched frame crops it automatically (`object-fit: cover`). Until you add a photo, a KS monogram is shown. Running `npm run dev` also shows a reminder; this reminder never appears in the deployed site.

### Résumé
1. Save your résumé as `public/resume.pdf`.
2. Set `resume: "/resume.pdf"`. The **Download Resume** button appears automatically. It stays hidden while this is empty, so visitors never hit a broken link.

### Email
Set `email: "you@example.com"`. It then appears in the Contact section.

### Project screenshots
1. Take screenshots at 1440×900 or similar, and save them as PNG or WebP in `public/projects/`, e.g. `kanna-1.png`.
2. Add the paths to the project: `screenshots: ["/projects/kanna-1.png", "/projects/kanna-2.png"]`.

The first image shows on the card. All of them show in the details view, with previous/next buttons. While the list is empty, a designed illustration labelled "Illustrative preview" is shown instead.

### Certificates
Put images in `public/certificates/`, then set `image: "/certificates/ibm.png"` and optionally `link:` to the credential URL. Add `date:` values too.

### Things to verify before publishing
- Kanna Gym OS `stack` currently says "Stack to be verified".
- Each project's `code` link points to your GitHub profile. Change it to each repo.
- Skill `level`s are marked "comfortable" or "learning"; adjust them honestly.
- The Intermediate `period` says "Completed 2024"; confirm it.

### Contact form (real submissions)
The form posts to **Formspree**, a free hosted form backend:
1. Sign up at formspree.io → **New form** → copy its ID (e.g. `xyzabcd` from `https://formspree.io/f/xyzabcd`).
2. Local: copy `.env.example` to `.env` and set `VITE_FORMSPREE_ID=xyzabcd`.
3. Vercel: **Project → Settings → Environment Variables**. Add `VITE_FORMSPREE_ID` and redeploy.

Until then, the form shows "not connected yet" and the send button is disabled. It never fakes a success. Once connected, it validates the fields and shows success only on a 2xx response; otherwise it shows an error.

## 4. 3D architecture

| Layer | Technique | Where |
|---|---|---|
| Hero scene | Real WebGL via React Three Fiber | `Hero3DScene.jsx` |
| Cards, about pillars, skills, education, experience | CSS `perspective` + `rotateX/Y` driven by Framer Motion springs | `ui/TiltCard.jsx` |
| Parallax layers inside cards | `transform-style: preserve-3d` + `translateZ` on children | `Projects.css`, `About.css` |
| Decorative spheres / rings | CSS radial gradients + inset shadows | `.orb`, `.ring3d` in `global.css` |
| Journey objects | CSS shapes with float keyframes | `BeyondTheCode.css` |

**How the hero scene is built**
- `Canvas` (R3F) creates the WebGL renderer, camera and render loop. Every 3D object is a React component, e.g. `<mesh><sphereGeometry/><meshPhysicalMaterial/></mesh>`.
- **Materials:** `meshPhysicalMaterial` with `clearcoat` gives the glossy, premium-plastic look.
- **Lighting:** one ambient light, one directional light, and an `<Environment>` built from four `<Lightformer>` panels. The environment is rendered once (`frames={1}`), so reflections cost nothing per frame and no HDR file is downloaded.
- **Shadows:** `<ContactShadows>`, a soft blurred shadow plane, which is cheaper than real shadow maps.
- **Motion:** Drei `<Float>` handles gentle bobbing. The `Orbiters` group rotates in `useFrame`, and `PointerRig` eases the whole group toward the mouse with exponential smoothing, `rotation += (target − rotation) · k`.
- **Pointer:** `Hero.jsx` listens to `pointermove` on the window and writes into a `useRef` object. Reading a ref in `useFrame` avoids React re-renders 60 times a second.

**Performance safeguards**
- **Lazy loading:** `React.lazy(() => import("./Hero3DScene"))` puts three.js (~265 KB gzipped) in a separate chunk. The text appears first while a static CSS fallback holds the space.
- **Pausing:** an `IntersectionObserver` sets `frameloop="never"` when the hero is off screen, so there's no GPU work while you read other sections.
- **Lighter scene below 900px:** fewer objects, DPR capped at 1.5, and ContactShadows rendered once.
- **No-WebGL fallback:** `canUseWebGL()` checks support; if WebGL isn't available, the CSS composition is shown instead.
- **Reduced motion:** with `prefers-reduced-motion`, the 3D scene is not mounted at all, Framer Motion animations are disabled (`MotionConfig reducedMotion="user"`) and CSS animations stop.
- **Low-poly geometry:** 48-segment spheres, 24×64 torus, and 7 meshes in total.

## 5. React components

| Component | Responsibility |
|---|---|
| `App` | Section order; wraps everything in `MotionConfig` for reduced-motion support |
| `Navbar` | Floating glass bar. `useActiveSection` (IntersectionObserver) finds the visible section; a `layoutId` pill animates between links; mobile sheet with Escape to close |
| `Hero` | Copy, CTAs, pointer tracking, lazy 3D, pause-when-hidden, photo or monogram |
| `Hero3DScene` | WebGL composition (sphere, torus, rounded cube, gem, capsule, orbiters) |
| `HeroFallback` | Same composition in pure CSS |
| `About` | Editorial intro plus Learn / Build / Improve tilt cards with pointer-following glare |
| `Skills` | Grouped skill cards; "comfortable" vs "learning" shown with solid vs dashed pills and a legend; no fake percentages |
| `Projects` | Holds the `open` project in state; renders cards and `AnimatePresence` for the modal |
| `ProjectCard3D` | Tilt card with depth layers (screenshot at `translateZ(40→70px)`), glow, actions. Links use `stopPropagation` so they don't also open the modal |
| `ProjectModal` | `role="dialog"`, focus moved in and restored, focus trap, Escape, scroll lock, screenshot gallery with arrow keys |
| `Experience` | Gradient timeline, certificate thumbnails or placeholders, achievement card |
| `Education` | Two dimensional cards with large scores |
| `BeyondTheCode` | ARIA tablist of four floating objects; click, hover or arrow keys select a stage; the panel animates with `AnimatePresence mode="wait"` |
| `Contact` | Controlled form, validation, Formspree `fetch`, honest status messages |
| `TiltCard` | Reusable: pointer position → motion values → springs → `rotateX/rotateY` |
| `Reveal` | Reusable fade-up using `whileInView` |

## 6. Upload to GitHub

1. Create an empty repo at github.com/new, for example `portfolio`, with no README.
2. In this folder, run:

```bash
git init
git add .
git commit -m "3D portfolio: React, Three.js, Framer Motion"
git branch -M main
git remote add origin https://github.com/dharshashi641-web/portfolio.git
git push -u origin main
```

`node_modules`, `dist` and `.env` are excluded by `.gitignore`.

To update it later, run `git add . && git commit -m "Update projects" && git push`.

## 7. Deploy on Vercel

1. At vercel.com, click **Add New → Project** and import the GitHub repo.
2. Vercel detects **Vite** automatically: the build command is `npm run build` and the output directory is `dist`.
3. Optional: add `VITE_FORMSPREE_ID` under Environment Variables.
4. Click **Deploy**. Every `git push` redeploys automatically.
5. Put the final URL in `index.html` (`og:url`) and on your résumé and LinkedIn.

## 8. Testing checklist (already run on the production build)

- Every navbar and mobile-menu link scrolls to its section (offset for the floating bar).
- The project **View details** button opens the dialog; focus moves to Close, and Escape closes it.
- Live demo and GitHub links open in a new tab and don't trigger the modal.
- Contact:
  - Validation messages work.
  - With an endpoint, a 2xx response shows success and a 5xx response shows an error.
  - With no endpoint, the button is disabled with a notice.
- Reduced motion: no WebGL canvas, and the static fallback shows.
- On a 390px phone there's no horizontal overflow, and the menu opens and closes.
- Browser console: no app errors.
- The Résumé button appears once `resume` is set.
