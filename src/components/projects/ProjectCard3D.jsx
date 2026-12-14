import { ArrowUpRight, Maximize2 } from "lucide-react";
import { GithubIcon } from "../ui/BrandIcons";
import TiltCard from "../ui/TiltCard";
import ProjectMock from "./ProjectMock";

/**
 * ProjectCard3D: dimensional project card.
 * Layers sit at different translateZ depths inside a preserve-3d TiltCard,
 * so when the card rotates the screenshot, title and buttons move at
 * different speeds (real parallax, done by the browser's 3D compositor).
 */
export default function ProjectCard3D({ project, onOpen }) {
  const shot = project.screenshots[0];
  const stop = (e) => e.stopPropagation(); // links shouldn't also open the modal

  return (
    <TiltCard
      as="article"
      className={`pcard theme-${project.theme}`}
      max={8}
      onClick={() => onOpen(project)}
      aria-labelledby={`p-${project.id}`}
    >
      <span className="pcard-glow" aria-hidden="true" />

      <div className="pcard-visual">
        <div className="pcard-shot">
          {shot ? <img src={shot} alt={`${project.title} screenshot`} loading="lazy" /> : <ProjectMock theme={project.theme} title={project.title} />}
        </div>
        <span className={`pcard-status ${project.status === "Live" ? "is-live" : ""}`}>{project.status}</span>
      </div>

      <div className="pcard-body">
        <span className="pcard-num">{project.number}</span>
        <p className="pcard-kicker">{project.kicker}</p>
        <h3 className="pcard-title" id={`p-${project.id}`}>{project.title}</h3>
        <p className="pcard-summary">{project.summary}</p>
        <ul className="pcard-stack" aria-label="Technologies">
          {project.stack.map((t) => <li key={t}>{t}</li>)}
        </ul>
        <div className="pcard-actions">
          <button type="button" className="btn btn-dark pcard-more" onClick={(e) => { stop(e); onOpen(project); }}>
            <Maximize2 /> View details
          </button>
          {project.live && (
            <a className="btn btn-ghost" href={project.live} target="_blank" rel="noopener noreferrer" onClick={stop}>
              Live demo <ArrowUpRight />
            </a>
          )}
          {project.code && (
            <a className="pcard-icon" href={project.code} target="_blank" rel="noopener noreferrer" onClick={stop} aria-label={`${project.title} on GitHub`}>
              <GithubIcon />
            </a>
          )}
        </div>
      </div>
    </TiltCard>
  );
}
