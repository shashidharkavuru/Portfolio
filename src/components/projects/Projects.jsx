import { useCallback, useState } from "react";
import { AnimatePresence } from "framer-motion";
import { projects } from "../../data/portfolio";
import Reveal from "../ui/Reveal";
import ProjectCard3D from "./ProjectCard3D";
import ProjectModal from "./ProjectModal";
import "./Projects.css";

export default function Projects() {
  const [open, setOpen] = useState(null); // the project shown in the modal
  const close = useCallback(() => setOpen(null), []);

  return (
    <section id="projects" className="section projects">
      <div className="container">
        <Reveal className="section-head">
          <p className="kicker">Projects</p>
          <h2 className="section-title">Selected work</h2>
          <p className="section-sub">Practical applications I've built or am building. Open any card for the full details.</p>
        </Reveal>

        <div className="pgrid">
          {projects.map((p, i) => (
            <Reveal key={p.id} delay={0.08 * i} className={`pgrid-item pgrid-${i}`}>
              <ProjectCard3D project={p} onOpen={setOpen} />
            </Reveal>
          ))}
        </div>
      </div>

      <AnimatePresence>{open && <ProjectModal key={open.id} project={open} onClose={close} />}</AnimatePresence>
    </section>
  );
}
