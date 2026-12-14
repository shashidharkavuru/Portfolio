import { motion, useReducedMotion } from "framer-motion";

/**
 * Reveal: fades + lifts its children into view the first time they
 * scroll on screen (Framer Motion's whileInView uses IntersectionObserver).
 */
export default function Reveal({ as = "div", delay = 0, y = 28, children, ...rest }) {
  const reduce = useReducedMotion();
  const Tag = motion[as] || motion.div;
  return (
    <Tag
      initial={reduce ? false : { opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] }}
      {...rest}
    >
      {children}
    </Tag>
  );
}
