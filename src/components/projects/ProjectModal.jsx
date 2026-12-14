import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { X, ArrowUpRight, CircleCheck, ChevronLeft, ChevronRight } from "lucide-react";
import { GithubIcon } from "../ui/BrandIcons";
import ProjectMock from "./ProjectMock";

/**
 * ProjectModal: accessible details dialog.
 * - role="dialog" + aria-modal, labelled by the title
 * - focus moves to the close button on open and returns on close
 * - Escape closes, Tab is kept inside the dialog, page scroll is locked
 * - screenshot gallery with previous/next when several images exist
 */
export default function ProjectModal({ project, onClose }) {
  const closeRef = useRef(null);
  const dialogRef = useRef(null);
  const [index, setIndex] = useState(0);
  const shots = project.screenshots;

  useEffect(() => {
    const previous = document.activeElement;
    closeRef.current?.focus();
    document.body.style.overflow = "hidden";

    const onKey = (e) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight" && shots.length > 1) setIndex((i) => (i + 1) % shots.length);
      if (e.key === "ArrowLeft" && shots.length > 1) setIndex((i) => (i - 1 + shots.length) % shots.length);
      if (e.key === "Tab") {
        // simple focus trap
        const f = dialogRef.current.querySelectorAll("a[href], button:not([disabled])");
        const first = f[0], last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
      previous?.focus?.({ preventScroll: true });
    };
  }, [onClose, shots.length]);

  return (
    <motion.div
      className="pmodal-overlay"
      onClick={onClose}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
    >
      <motion.div
        ref={dialogRef}
        className={`pmodal theme-${project.theme}`}
        role="dialog"
        aria-modal="true"
        aria-labelledby="pmodal-title"
        onClick={(e) => e.stopPropagation()}
        initial={{ opacity: 0, y: 40, scale: 0.96, rotateX: 8 }}
        animate={{ opacity: 1, y: 0, scale: 1, rotateX: 0 }}
        exit={{ opacity: 0, y: 30, scale: 0.97 }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      >
        <button ref={closeRef} className="pmodal-close" onClick={onClose} aria-label="Close project details">
          <X />
        </button>

        <div className="pmodal-visual">
          {shots.length ? (
            <>
              <img key={shots[index]} src={shots[index]} alt={`${project.title} screenshot ${index + 1} of ${shots.length}`} />
              {shots.length > 1 && (
                <div className="pmodal-nav">
                  <button onClick={() => setIndex((i) => (i - 1 + shots.length) % shots.length)} aria-label="Previous screenshot"><ChevronLeft /></button>
                  <span>{index + 1} / {shots.length}</span>
                  <button onClick={() => setIndex((i) => (i + 1) % shots.length)} aria-label="Next screenshot"><ChevronRight /></button>
                </div>
              )}
            </>
          ) : (
            <>
              <div className="pmodal-mock"><ProjectMock theme={project.theme} title={project.title} /></div>
              <span className="pmodal-note">Illustrative preview · screenshots coming soon</span>
            </>
          )}
        </div>

        <div className="pmodal-body">
          <div className="pmodal-meta">
            <span className="pmodal-num">{project.number}</span>
            <span className={`pcard-status ${project.status === "Live" ? "is-live" : ""}`}>{project.status}</span>
          </div>
          <p className="pcard-kicker">{project.kicker}</p>
          <h3 id="pmodal-title" className="pmodal-title">{project.title}</h3>
          <p className="pmodal-desc">{project.description}</p>

          <h4 className="pmodal-h">Key features</h4>
          <ul className="pmodal-features">
            {project.features.map((f) => (
              <li key={f}><CircleCheck /> {f}</li>
            ))}
          </ul>

          <h4 className="pmodal-h">Technologies</h4>
          <ul className="pcard-stack">
            {project.stack.map((t) => <li key={t}>{t}</li>)}
          </ul>

          <div className="pmodal-actions">
            {project.live && (
              <a className="btn btn-primary" href={project.live} target="_blank" rel="noopener noreferrer">
                Visit live site <ArrowUpRight />
              </a>
            )}
            {project.code && (
              <a className="btn btn-ghost" href={project.code} target="_blank" rel="noopener noreferrer">
                <GithubIcon /> View code
              </a>
            )}
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
