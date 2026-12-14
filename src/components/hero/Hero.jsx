import { lazy, Suspense, useEffect, useMemo, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Download, Mail, MapPin, GraduationCap, Code2, Braces, Database, Brain } from "lucide-react";
import { profile } from "../../data/portfolio";
import { canUseWebGL, useMediaQuery } from "../../lib/hooks";
import { GithubIcon, LinkedinIcon } from "../ui/BrandIcons";
import HeroFallback from "./HeroFallback";
import "./Hero.css";

// three.js + the scene are code-split and only fetched when needed
const Hero3DScene = lazy(() => import("./Hero3DScene"));

const chips = [
  { label: "C++", icon: Code2, cls: "chip-a" },
  { label: "React", icon: Braces, cls: "chip-b" },
  { label: "MongoDB", icon: Database, cls: "chip-c" },
  { label: "DSA", icon: Brain, cls: "chip-d" }
];

const fade = (delay) => ({
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.9, delay, ease: [0.22, 1, 0.36, 1] }
});

export default function Hero() {
  const reduce = useReducedMotion();
  const lite = useMediaQuery("(max-width: 900px)");
  const stageRef = useRef(null);
  const sectionRef = useRef(null);
  const pointer = useRef({ x: 0, y: 0 }); // shared with the 3D scene, -1..1
  const [visible, setVisible] = useState(true);
  const [webgl, setWebgl] = useState(false);

  // Decide once on the client whether to mount WebGL at all
  useEffect(() => setWebgl(canUseWebGL()), []);
  const use3D = webgl && !reduce;

  // Pause rendering when the hero scrolls out of view
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.01 });
    io.observe(sectionRef.current);
    return () => io.disconnect();
  }, []);

  // Track the pointer across the whole window (normalised to -1..1).
  // The 3D rig reads pointer.current; CSS chips read --px / --py.
  useEffect(() => {
    if (reduce) return;
    let raf = 0;
    const onMove = (e) => {
      pointer.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.current.y = (e.clientY / window.innerHeight) * 2 - 1;
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        stageRef.current?.style.setProperty("--px", pointer.current.x.toFixed(3));
        stageRef.current?.style.setProperty("--py", pointer.current.y.toFixed(3));
      });
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      window.removeEventListener("pointermove", onMove);
      cancelAnimationFrame(raf);
    };
  }, [reduce]);

  const initials = useMemo(() => profile.brand, []);

  return (
    <section id="home" className="hero" ref={sectionRef}>
      <div className="container hero-grid">
        {/* ---------- Left: text ---------- */}
        <div className="hero-copy">
          <motion.p className="hero-badge" {...fade(0.05)}>
            <span className="hero-badge-dot" />
            {profile.availability}
          </motion.p>

          <motion.h1 className="hero-title" {...fade(0.12)}>
            Hello, I'm <span className="hero-name">{profile.firstName}</span>.
          </motion.h1>

          <motion.p className="hero-sub" {...fade(0.2)}>{profile.subheading}</motion.p>
          <motion.p className="hero-desc" {...fade(0.28)}>{profile.description}</motion.p>

          <motion.div className="hero-actions" {...fade(0.36)}>
            <a href="#projects" className="btn btn-primary">
              Explore My Work <ArrowRight />
            </a>
            {profile.resume && (
              <a href={profile.resume} className="btn btn-ghost" download>
                <Download /> Download Resume
              </a>
            )}
            <a href="#contact" className="btn btn-ghost">
              <Mail /> Contact Me
            </a>
          </motion.div>

          <motion.ul className="hero-meta" {...fade(0.44)}>
            <li><MapPin /> {profile.location}</li>
            <li><GraduationCap /> B.Tech CSE · Class of 2028</li>
            <li className="hero-social">
              <a href={profile.links.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub"><GithubIcon /></a>
              <a href={profile.links.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"><LinkedinIcon /></a>
            </li>
          </motion.ul>
        </div>

        {/* ---------- Right: portrait + 3D composition ---------- */}
        <motion.div
          className="hero-stage"
          ref={stageRef}
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="hero-3d">
            {use3D ? (
              <Suspense fallback={<HeroFallback />}>
                <Hero3DScene pointer={pointer} paused={!visible} lite={lite} />
              </Suspense>
            ) : (
              <HeroFallback />
            )}
          </div>

          <figure className="portrait">
            <div className="portrait-frame">
              {profile.photo ? (
                <img src={profile.photo} alt={`Portrait of ${profile.name}`} width="480" height="600" fetchpriority="high" />
              ) : (
                <div className="portrait-placeholder" role="img" aria-label={`${profile.name} monogram`}>
                  <span>{initials}</span>
                  {import.meta.env.DEV && <small>Add your photo: set profile.photo in src/data/portfolio.js</small>}
                </div>
              )}
            </div>
            <figcaption className="portrait-tag">
              <strong>{profile.name}</strong>
              <span>Aspiring SDE · Hyderabad</span>
            </figcaption>
          </figure>

          {chips.map(({ label, icon: Icon, cls }) => (
            <span key={label} className={`float-chip ${cls}`} aria-hidden="true">
              <Icon /> {label}
            </span>
          ))}
        </motion.div>
      </div>

      <a href="#about" className="hero-scroll" aria-label="Scroll to About">
        <span />
      </a>
    </section>
  );
}
