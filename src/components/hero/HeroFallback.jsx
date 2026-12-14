/**
 * Static CSS version of the 3D composition.
 * Shown while the 3D scene loads, when WebGL is unavailable,
 * and for visitors who prefer reduced motion. Costs no JavaScript.
 */
export default function HeroFallback() {
  return (
    <div className="hero-fallback" aria-hidden="true">
      <span className="orb fb-sphere" data-color="blue" />
      <span className="ring3d fb-torus" data-color="lavender" />
      <span className="fb-cube" />
      <span className="orb fb-dot" data-color="yellow" />
      <span className="fb-shadow" />
    </div>
  );
}
