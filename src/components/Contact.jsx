import { useState } from "react";
import { Send, LoaderCircle, CircleCheck, CircleAlert, Mail, ArrowUpRight, Info } from "lucide-react";
import { profile, contactForm } from "../data/portfolio";
import { GithubIcon, LinkedinIcon } from "./ui/BrandIcons";
import Reveal from "./ui/Reveal";
import "./Contact.css";

const endpoint = contactForm.formspreeId ? `https://formspree.io/f/${contactForm.formspreeId}` : "";
const emailOk = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);

/**
 * Contact form.
 * Sends to Formspree (a hosted form backend) with fetch().
 * - Success is shown ONLY when the server answers 2xx.
 * - Until a Formspree ID is configured, the form says so and the send
 *   button is disabled; it never pretends a message was sent.
 */
export default function Contact() {
  const [values, setValues] = useState({ name: "", email: "", message: "" });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle"); // idle | sending | sent | error

  const onChange = (e) => {
    setValues((v) => ({ ...v, [e.target.name]: e.target.value }));
    setErrors((er) => ({ ...er, [e.target.name]: undefined }));
  };

  const validate = () => {
    const er = {};
    if (!values.name.trim()) er.name = "Please enter your name.";
    if (!emailOk(values.email.trim())) er.email = "Please enter a valid email address.";
    if (values.message.trim().length < 10) er.message = "Please write a message of at least 10 characters.";
    setErrors(er);
    return Object.keys(er).length === 0;
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    if (!endpoint || !validate()) return;
    setStatus("sending");
    try {
      const res = await fetch(endpoint, {
        method: "POST",
        headers: { Accept: "application/json", "Content-Type": "application/json" },
        body: JSON.stringify(values)
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      setStatus("sent");
      setValues({ name: "", email: "", message: "" });
    } catch {
      setStatus("error");
    }
  };

  const field = (name, label, props = {}) => {
    const Tag = props.as || "input";
    const { as, ...rest } = props;
    return (
      <div className={`field ${errors[name] ? "has-error" : ""}`}>
        <label htmlFor={`cf-${name}`}>{label}</label>
        <Tag
          id={`cf-${name}`}
          name={name}
          value={values[name]}
          onChange={onChange}
          aria-invalid={!!errors[name]}
          aria-describedby={errors[name] ? `cf-${name}-err` : undefined}
          {...rest}
        />
        {errors[name] && <p className="field-err" id={`cf-${name}-err`}>{errors[name]}</p>}
      </div>
    );
  };

  return (
    <section id="contact" className="section contact">
      <span className="orb c-orb-1" data-color="blue" aria-hidden="true" />
      <span className="orb c-orb-2" data-color="coral" aria-hidden="true" />
      <span className="ring3d c-ring" data-color="lavender" aria-hidden="true" />
      <span className="orb c-orb-3" data-color="yellow" aria-hidden="true" />

      <div className="container contact-grid">
        <Reveal className="contact-copy">
          <p className="kicker">Contact</p>
          <h2 className="contact-title">Let's create something meaningful.</h2>
          <p className="section-sub">I'm looking for software development internships. If you have an opportunity, a question or a project idea, I'd love to hear from you.</p>

          <ul className="contact-links">
            {profile.email && (
              <li>
                <a href={`mailto:${profile.email}`}>
                  <span className="cl-icon"><Mail /></span>
                  <span><small>Email</small>{profile.email}</span>
                </a>
              </li>
            )}
            <li>
              <a href={profile.links.linkedin} target="_blank" rel="noopener noreferrer">
                <span className="cl-icon"><LinkedinIcon /></span>
                <span><small>LinkedIn</small>kavuru-shashidhar</span>
                <ArrowUpRight className="cl-arrow" />
              </a>
            </li>
            <li>
              <a href={profile.links.github} target="_blank" rel="noopener noreferrer">
                <span className="cl-icon"><GithubIcon /></span>
                <span><small>GitHub</small>dharshashi641-web</span>
                <ArrowUpRight className="cl-arrow" />
              </a>
            </li>
          </ul>
        </Reveal>

        <Reveal delay={0.1}>
          <form className="contact-form" onSubmit={onSubmit} noValidate>
            {field("name", "Name", { type: "text", autoComplete: "name", placeholder: "Your name" })}
            {field("email", "Email", { type: "email", autoComplete: "email", placeholder: "you@company.com" })}
            {field("message", "Message", { as: "textarea", rows: 5, placeholder: "Tell me about the opportunity or idea…" })}

            {!endpoint && (
              <p className="form-note" role="note">
                <Info /> The contact form isn't connected yet. Please reach me on LinkedIn for now.
              </p>
            )}

            <button type="submit" className="btn btn-primary form-submit" disabled={!endpoint || status === "sending"}>
              {status === "sending" ? <><LoaderCircle className="spin" /> Sending…</> : <><Send /> Send message</>}
            </button>

            <div className="form-status" role="status" aria-live="polite">
              {status === "sent" && <p className="ok"><CircleCheck /> Thank you, your message was sent. I'll reply soon.</p>}
              {status === "error" && <p className="err"><CircleAlert /> Sorry, the message couldn't be sent. Please try again or contact me on LinkedIn.</p>}
            </div>
          </form>
        </Reveal>
      </div>
    </section>
  );
}
