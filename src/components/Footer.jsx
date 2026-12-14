import { ArrowUp } from "lucide-react";
import { profile, navLinks } from "../data/portfolio";
import { GithubIcon, LinkedinIcon } from "./ui/BrandIcons";
import "./Footer.css";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-in">
        <div className="footer-brand">
          <span className="footer-mark">{profile.brand}</span>
          <div>
            <strong>{profile.name}</strong>
            <p>{profile.tagline}</p>
          </div>
        </div>

        <nav aria-label="Footer">
          <ul className="footer-links">
            {navLinks.map((l) => <li key={l.id}><a href={`#${l.id}`}>{l.label}</a></li>)}
          </ul>
        </nav>

        <div className="footer-social">
          <a href={profile.links.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub"><GithubIcon /></a>
          <a href={profile.links.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"><LinkedinIcon /></a>
          <a href="#home" aria-label="Back to top"><ArrowUp /></a>
        </div>
      </div>
      <div className="container footer-base">
        <span>© {new Date().getFullYear()} {profile.name}</span>
        <span>Built with React, Three.js &amp; Framer Motion</span>
      </div>
    </footer>
  );
}
