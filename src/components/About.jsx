import { BookOpen, Hammer, RefreshCw } from "lucide-react";
import { about } from "../data/portfolio";
import Reveal from "./ui/Reveal";
import TiltCard from "./ui/TiltCard";
import "./About.css";

const icons = { Learn: BookOpen, Build: Hammer, Improve: RefreshCw };

export default function About() {
  return (
    <section id="about" className="section about">
      {/* Decorative CSS objects (no WebGL) */}
      <span className="orb about-orb" data-color="lavender" aria-hidden="true" />
      <span className="ring3d about-ring" data-color="coral" aria-hidden="true" />

      <div className="container">
        <div className="about-grid">
          <Reveal className="about-head">
            <p className="kicker">About me</p>
            <h2 className="section-title about-title">{about.heading}</h2>
          </Reveal>

          <div className="about-body">
            {about.paragraphs.map((p, i) => (
              <Reveal as="p" key={i} delay={0.08 * i} className={i === 0 ? "about-lead" : "about-text"}>
                {p}
              </Reveal>
            ))}
            <Reveal as="ul" delay={0.2} className="about-interests" aria-label="Interests">
              {about.interests.map((it) => (
                <li key={it} className="chip">{it}</li>
              ))}
            </Reveal>
          </div>
        </div>

        <div className="pillars">
          {about.pillars.map((p, i) => {
            const Icon = icons[p.word];
            return (
              <Reveal key={p.word} delay={0.1 * i}>
                <TiltCard className="pillar" data-color={p.color} max={9} tabIndex={0}>
                  <div className="pillar-object" aria-hidden="true">
                    <span className="pillar-cube"><Icon /></span>
                  </div>
                  <span className="pillar-num">0{i + 1}</span>
                  <h3 className="pillar-word">{p.word}</h3>
                  <p>{p.text}</p>
                  <span className="pillar-glare" aria-hidden="true" />
                </TiltCard>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
