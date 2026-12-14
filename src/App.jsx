import Navbar from "./components/Navbar";
import Hero from "./components/hero/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Projects from "./components/projects/Projects";
import Experience from "./components/Experience";
import Education from "./components/Education";
import BeyondTheCode from "./components/BeyondTheCode";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import { MotionConfig } from "framer-motion";

/**
 * App: page composition. Each section is a self-contained component
 * that reads its content from src/data/portfolio.js.
 * MotionConfig reducedMotion="user" makes every Framer Motion animation
 * respect the visitor's "reduce motion" OS setting.
 */
export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <a className="skip-link" href="#main">Skip to content</a>
      <Navbar />
      <main id="main">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Education />
        <BeyondTheCode />
        <Contact />
      </main>
      <Footer />
    </MotionConfig>
  );
}
