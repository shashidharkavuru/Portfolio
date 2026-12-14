import { GraduationCap, School } from "lucide-react";
import { education } from "../data/portfolio";
import Reveal from "./ui/Reveal";
import TiltCard from "./ui/TiltCard";
import "./Education.css";

export default function Education() {
  return (
    <section id="education" className="section education">
      <div className="container">
        <Reveal className="section-head">
          <p className="kicker">Education</p>
          <h2 className="section-title">Strong fundamentals</h2>
        </Reveal>

        <div className="edu-grid">
          {education.map((e, i) => {
            const Icon = i === 0 ? GraduationCap : School;
            return (
              <Reveal key={e.degree} delay={0.1 * i}>
                <TiltCard className="edu-card" data-color={e.color} max={7}>
                  <div className="edu-top">
                    <span className="edu-icon" aria-hidden="true"><Icon /></span>
                    <span className="edu-period">{e.period}</span>
                  </div>
                  <h3>{e.degree}</h3>
                  <p className="edu-school">{e.school}{e.place && `, ${e.place}`}</p>
                  <div className="edu-score">
                    <strong>{e.score}</strong>
                    <span>{e.scoreUnit}</span>
                  </div>
                </TiltCard>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
