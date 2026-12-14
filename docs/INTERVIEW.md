# Interview Q&A: my 3D portfolio

Practise answering these in your own words. Each answer points to the file where the idea lives, so you can open it and explain the code.

---

### 1. Walk me through the architecture of your portfolio.
It's a single-page React app built with Vite.
- `App.jsx` composes the sections in order. Each section is its own component that reads its content from one data file, `src/data/portfolio.js`. Content is separate from presentation, so updating a project means editing data, not JSX.
- Styling uses plain CSS with design tokens: CSS variables in `tokens.css` for colours, spacing, shadows and type. Each component has its own stylesheet.

### 2. Why Vite instead of Create React App?
- Vite serves source files as native ES modules during development, so the dev server starts instantly and hot reload is fast.
- For production it bundles with Rollup/Rolldown and supports code-splitting out of the box.
- Create React App is no longer maintained.

### 3. How does the 3D hero work?
- I use React Three Fiber, a React renderer for Three.js.
- `<Canvas>` sets up the WebGL renderer, camera and render loop. Meshes are declared as JSX: a geometry plus a material.
- The glossy look comes from `meshPhysicalMaterial` with clearcoat. Reflections come from Drei's `<Environment>` built from `<Lightformer>` panels.
- Animation happens in `useFrame`, which runs every frame.
- File: `Hero3DScene.jsx`.

### 4. What did you do to keep the 3D fast?
- **Lazy loading:** `React.lazy` + `Suspense` puts three.js in its own chunk, so it loads after the page content.
- **Pausing off screen:** an IntersectionObserver sets `frameloop="never"` when the hero scrolls away.
- **A light scene:**
  - Few, low-poly meshes.
  - One directional light.
  - An environment rendered once (`frames={1}`) instead of every frame.
  - Contact shadows instead of shadow maps.
  - DPR capped at 2, or 1.5 on mobile.
- **Lite mode** on small screens.
- Everything else uses CSS 3D transforms, which the browser composites on the GPU cheaply.

### 5. Why store the mouse position in a `useRef` instead of `useState`?
The pointer changes dozens of times a second. With `useState`, every move would re-render the component tree. A ref is a mutable box that doesn't trigger renders, and `useFrame` reads it on each frame.

### 6. How does the mouse-follow smoothing work?
Each frame I move a fraction of the remaining distance:

```
rotation += (target - rotation) * k
```

This is linear interpolation, or exponential smoothing. I compute `k` from `delta`, the frame time, so the motion feels the same at 60 Hz and 120 Hz.

### 7. How do the tilting cards work without WebGL?
`TiltCard`:
1. Reads the pointer position over the card as 0..1.
2. Maps it to rotation angles with Framer Motion's `useTransform`.
3. Smooths the angles with `useSpring`.
4. Applies them as `rotateX` / `rotateY` with a perspective.

Children are pushed forward with `translateZ` under `transform-style: preserve-3d`, so the screenshot, title and buttons move at different depths: real parallax. The glare uses CSS variables `--mx` / `--my` in a radial gradient.

### 8. How does the navbar know which section is active?
`useActiveSection` creates an IntersectionObserver with `rootMargin: "-45% 0px -50% 0px"`. That makes a thin line across the middle of the viewport, and whichever section crosses it is active. The highlight pill uses Framer Motion's `layoutId`, so it animates smoothly from one link to the next.

### 9. How did you make the project modal accessible?
- `role="dialog"` with `aria-modal` and `aria-labelledby`.
- Focus moves to the Close button when it opens and returns to the previous element when it closes.
- Tab is trapped inside the dialog, and Escape closes it.
- Body scroll is locked while it's open.
- Clicking the backdrop closes it, but clicks inside call `stopPropagation`.

### 10. Why are the links on project cards calling `stopPropagation`?
The whole card opens the modal on click. Without `stopPropagation`, clicking "Live demo" would open the new tab and also open the modal behind it.

### 11. How does the contact form work, and how do you avoid fake success?
- It's a controlled form: values live in React state. It validates name, email (regex) and message length.
- It POSTs JSON to Formspree with `fetch`. I show success only if `res.ok`, a 2xx status; anything else, including network failures, goes to the error state.
- If no Formspree ID is configured, the submit button is disabled and a notice says the form isn't connected.
- The ID comes from an environment variable, `VITE_FORMSPREE_ID`, so it isn't hard-coded.

### 12. What happens on devices that can't run WebGL, or for users who prefer less motion?
- `canUseWebGL()` tries to create a WebGL context. If that fails, or if the user has `prefers-reduced-motion` turned on, the hero shows `HeroFallback`, a pure-CSS version of the composition.
- `MotionConfig reducedMotion="user"` turns off Framer Motion animations, and a CSS media query stops keyframe animations.

### 13. What is code-splitting, and where did you use it?
Code-splitting breaks the bundle into chunks loaded on demand. `lazy(() => import("./Hero3DScene"))` creates a separate chunk for the 3D scene and three.js: about 265 KB gzipped, compared with about 137 KB for the main bundle. The browser shows the page first, then fetches the 3D chunk.

### 14. Why plain CSS instead of Tailwind?
- With a small design system (tokens in CSS variables), plain CSS keeps the 3D-specific rules readable: `transform-style`, `translateZ`, `color-mix`, custom properties set from JavaScript.
- There's no build-time CSS dependency.
- Each component's styles sit next to it.

### 15. How is the colour system applied consistently?
- Tokens live in `tokens.css`. Components set `data-color="blue" | "lavender" | …`, and one CSS rule maps that attribute to `--c` (strong colour), `--t` (tint) and `--ci` (text-safe ink).
- Every card then uses `var(--c)` / `var(--t)`, so adding a new colour means changing one place.

### 16. How did you test it?
I built for production and ran it in a headless browser (Playwright). I checked:
- Console errors.
- Nav links.
- The modal: open, focus, Escape.
- Form validation and success/error responses, by mocking the API.
- Reduced-motion fallback.
- Mobile menu and horizontal overflow.

I also checked screenshots at desktop and phone sizes.

### 17. What would you improve next?
- Add real screenshots and a résumé.
- Generate an Open Graph preview image.
- Add a dark theme.
- Run Lighthouse in CI.
- Use Draco/GLTF models if the scene grows.
- Add a small analytics tool to see which projects recruiters open.

### 18. What was the hardest bug?
Example to adapt: three.js was being preloaded on first paint even though the scene was lazy. A manual chunk rule in the Vite config grouped modules in a way that made the main bundle import the three.js chunk. Removing that rule let `React.lazy` create a truly separate chunk. I confirmed it by checking that `index.html` no longer had a `modulepreload` for three.js.
