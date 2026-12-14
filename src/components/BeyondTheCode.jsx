import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Compass, BookOpen, Hammer, RefreshCw } from "lucide-react";
import { journey } from "../data/portfolio";
import Reveal from "./ui/Reveal";
import "./BeyondTheCode.css";

const icons = [Compass, BookOpen, Hammer, RefreshCw];
const shapes = ["sphere", "cube", "torus", "gem"];

/**
 * Beyond the Code: an interactive journey.
 * Four floating CSS-3D objects connected by an animated path.
 * Click, hover or use arrow keys to select a stage; the detail panel
 * below updates. Implemented as an ARIA tablist so it is keyboard and
 * screen-reader friendly.
 */
export default function BeyondTheCode() {
  const [active, setActive] = useState(0);
  const stage = journey[active];
  const Icon = icons[active];

  const onKey = (e) => {
    if (e.key === "ArrowRight") setActive((a) => (a + 1) % journey.length);
    if (e.key === "ArrowLeft") setActive((a) => (a - 1 + journey.length) % journey.length);
  };

  return (
    <section id="beyond" className="section beyond" aria-labelledby="beyond-title">
      <div className="container">
        <Reveal className="section-head beyond-head">
          <p className="kicker beyond-kicker">Beyond the code</p>
          <h2 className="section-title" id="beyond-title">How I grow as an engineer</h2>
          <p className="section-sub">A loop I keep repeating. Select a stage to explore it.</p>
        </Reveal>

        <div className="journey">
          {/* connecting path */}
          <svg className="journey-path" viewBox="0 0 1000 120" preserveAspectRatio="none" aria-hidden="true">
            <path d="M60 80 C 220 -10, 330 150, 500 60 S 800 -10, 940 70" />
          </svg>

          <div className="journey-stages" role="tablist" aria-label="Journey stages" onKeyDown={onKey}>
            {journey.map((s, i) => (
              <button
                key={s.title}
                role="tab"
                id={`stage-tab-${i}`}
                aria-selected={active === i}
                aria-controls="stage-panel"
                tabIndex={active === i ? 0 : -1}
                className={`stage ${active === i ? "is-active" : ""}`}
                data-color={s.color}
                style={{ "--d": `${i * -1.2}s` }}
                onClick={() => setActive(i)}
                onMouseEnter={() => setActive(i)}
              >
                <span className={`stage-obj obj-${shapes[i]}`} aria-hidden="true" />
                <span className="stage-num">{s.step}</span>
                <span className="stage-title">{s.title}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="stage-panel" id="stage-panel" role="tabpanel" aria-labelledby={`stage-tab-${active}`} data-color={stage.color}>
          <AnimatePresence mode="wait">
            <motion.div
              key={stage.title}
              className="stage-panel-in"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            >
              <span className="stage-panel-icon" aria-hidden="true"><Icon /></span>
              <div>
                <p className="stage-panel-step">Stage {stage.step}</p>
                <h3>{stage.title}</h3>
                <p className="stage-panel-text">{stage.text}</p>
                <p className="stage-panel-example">{stage.example}</p>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
