import { Terminal, Layout, Server, Database, Wrench, Brain } from "lucide-react";
import { skills } from "../data/portfolio";
import Reveal from "./ui/Reveal";
import TiltCard from "./ui/TiltCard";
import "./Skills.css";

const icons = { Terminal, Layout, Server, Database, Wrench, Brain };

/** Skills grouped into dimensional cards. Each skill is marked honestly as
    "comfortable" (used in projects) or "learning" (currently learning).
    No percentages or invented proficiency bars. */
export default function Skills() {
  return (
    <section id="skills" className="section skills">
      <div className="container">
        <Reveal className="section-head skills-head">
          <p className="kicker">Skills</p>
          <h2 className="section-title">The toolkit I build with</h2>
          <p className="section-sub">What I use in my projects today, and what I'm actively learning next.</p>
          <ul className="skills-legend" aria-label="Legend">
            <li><span className="lg lg-solid" /> Comfortable: used in my projects</li>
            <li><span className="lg lg-dash" /> Currently learning</li>
          </ul>
        </Reveal>

        <div className="skills-grid">
          {skills.map((g, i) => {
            const Icon = icons[g.icon];
            return (
              <Reveal key={g.group} delay={0.06 * i}>
                <TiltCard className="skill-card" data-color={g.color} max={7}>
                  <div className="skill-top">
                    <span className="skill-icon" aria-hidden="true"><Icon /></span>
                    <h3>{g.group}</h3>
                  </div>
                  <ul className="skill-items">
                    {g.items.map((s) => (
                      <li key={s.name} className={`skill-pill ${s.level}`}>
                        {s.name}
                        {s.level === "learning" && <span className="skill-learning">Learning</span>}
                      </li>
                    ))}
                  </ul>
                </TiltCard>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
