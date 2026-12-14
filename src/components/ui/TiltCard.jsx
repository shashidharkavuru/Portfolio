import { useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform, useReducedMotion } from "framer-motion";

/**
 * TiltCard: reusable CSS-3D card.
 * Tracks the pointer over the card and rotates it in 3D (rotateX / rotateY),
 * with spring physics for smoothness. Children can use the CSS variables
 * --mx / --my (pointer position 0..1) for glare or parallax layers.
 *
 * Only pointer devices get the tilt; touch and reduced-motion users get a
 * normal card. No WebGL is used, so it is cheap.
 */
export default function TiltCard({ as = "div", max = 10, className = "", children, style, ...rest }) {
  const ref = useRef(null);
  const reduce = useReducedMotion();

  // Pointer position relative to the card, 0..1 (0.5 = centre)
  const px = useMotionValue(0.5);
  const py = useMotionValue(0.5);
  const spring = { stiffness: 180, damping: 18, mass: 0.6 };
  const rotateY = useSpring(useTransform(px, [0, 1], [-max, max]), spring);
  const rotateX = useSpring(useTransform(py, [0, 1], [max, -max]), spring);

  const onMove = (e) => {
    if (reduce || e.pointerType === "touch") return;
    const r = ref.current.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width;
    const y = (e.clientY - r.top) / r.height;
    px.set(x);
    py.set(y);
    ref.current.style.setProperty("--mx", x.toFixed(3));
    ref.current.style.setProperty("--my", y.toFixed(3));
  };
  const onLeave = () => {
    px.set(0.5);
    py.set(0.5);
  };

  const Tag = motion[as] || motion.div;
  return (
    <Tag
      ref={ref}
      className={`tilt ${className}`}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      style={{ rotateX, rotateY, transformPerspective: 1000, transformStyle: "preserve-3d", ...style }}
      {...rest}
    >
      {children}
    </Tag>
  );
}
