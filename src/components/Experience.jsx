import { Award, Briefcase, Trophy, ArrowUpRight, BadgeCheck } from "lucide-react";
import { experience, achievements } from "../data/portfolio";
import Reveal from "./ui/Reveal";
import TiltCard from "./ui/TiltCard";
import "./Experience.css";

const typeIcon = { Internship: Briefcase, "Job simulation": Briefcase, Certification: Award };

/** Certificate image if provided, otherwise a designed placeholder seal. */
function CertVisual({ item }) {
  if (item.image) return <img src={item.image} alt={`${item.title} certificate`} loading="lazy" />;
  return (
    <div className="cert-placeholder" aria-hidden="true">
      <BadgeCheck />
      <span>{item.org}</span>
      {import.meta.env.DEV && <small>Add image in portfolio.js</small>}
    </div>
  );
}

export default function Experience() {
  return (
    <section id="experience" className="section experience">
      <div className="container">
        <Reveal className="section-head">
          <p className="kicker">Experience &amp; certifications</p>
          <h2 className="section-title">Learning by doing</h2>
          <p className="section-sub">Internships, job simulations and certifications that pushed me beyond the classroom.</p>
        </Reveal>

        <div className="exp-layout">
          <ol className="exp-timeline">
            {experience.map((e, i) => {
              const Icon = typeIcon[e.type] || Award;
              return (
                <Reveal as="li" key={e.title} delay={0.08 * i} className="exp-item">
                  <span className="exp-node" aria-hidden="true"><Icon /></span>
                  <TiltCard className="exp-card" max={5}>
                    <div className="exp-text">
                      <span className="exp-type">{e.type}{e.date && ` · ${e.date}`}</span>
                      <h3>{e.title}</h3>
                      <p className="exp-org">{e.org}</p>
                      <p className="exp-desc">{e.text}</p>
                      {e.link && (
                        <a href={e.link} target="_blank" rel="noopener noreferrer" className="exp-link">
                          View credential <ArrowUpRight />
                        </a>
                      )}
                    </div>
                    <div className="exp-cert"><CertVisual item={e} /></div>
                  </TiltCard>
                </Reveal>
              );
            })}
          </ol>

          <div className="exp-side">
            {achievements.map((a) => (
              <Reveal key={a.title} delay={0.15}>
                <TiltCard className="achv-card" max={8}>
                  <span className="achv-trophy" aria-hidden="true"><Trophy /></span>
                  <span className="exp-type">Achievement</span>
                  <p className="achv-rank">{a.result}</p>
                  <h3>{a.title}</h3>
                  <p className="exp-desc">{a.text}</p>
                  {a.link && (
                    <a href={a.link} target="_blank" rel="noopener noreferrer" className="exp-link">
                      View result <ArrowUpRight />
                    </a>
                  )}
                </TiltCard>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
