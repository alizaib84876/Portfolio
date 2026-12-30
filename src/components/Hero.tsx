import { profile } from "../data";
import { Icon } from "./Icon";
import { ProjectPreview } from "./ProjectPreview";

const facts = [
  ["pin", profile.location, "Location"],
  ["nodes", "AI / ML", "Engineering Focus"],
  ["degree", "BSc Data Science", "FAST-NUCES"],
  ["available", "Available", "Open to Opportunities"],
] as const;

export function Hero() {
  return <section className="hero" id="top">
    <div className="intro">
      <div className="intro-copy">
      <div className="status">AI / ML Engineer</div>
      <h1>Muhammad<br/>Ali Zaib<span>.</span></h1>
      <p>Interested in machine learning, reliable AI systems and the software that puts them to work.</p>
      <div className="actions">
        <a className="btn primary" href="#projects">View Projects <Icon name="arrow"/></a>
        <a className="btn" href={profile.resume} download>Resume <Icon name="download"/></a>
        <div className="social">
          <a href={profile.github} aria-label="GitHub"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 0a12 12 0 0 0-3.8 23.4c.6.1.8-.26.8-.58v-2.23c-3.34.73-4.04-1.42-4.04-1.42-.55-1.39-1.34-1.76-1.34-1.76-1.09-.75.09-.73.09-.73 1.2.08 1.84 1.24 1.84 1.24 1.07 1.84 2.81 1.31 3.49 1 .11-.78.42-1.31.76-1.61-2.67-.3-5.47-1.33-5.47-5.93 0-1.31.47-2.38 1.24-3.22-.13-.31-.54-1.52.12-3.18 0 0 1.01-.32 3.3 1.23a11.5 11.5 0 0 1 6.02 0c2.29-1.55 3.3-1.23 3.3-1.23.66 1.66.25 2.87.12 3.18.77.84 1.24 1.91 1.24 3.22 0 4.61-2.81 5.62-5.49 5.92.43.37.82 1.11.82 2.24v3.28c0 .32.22.69.82.57A12 12 0 0 0 12 0Z"/></svg></a>
          <a href={profile.linkedin} aria-label="LinkedIn"><b>in</b></a>
        </div>
      </div>
      </div>
      <ProjectPreview/>
    </div>
    <dl className="facts">{facts.map(([icon,value,label]) =>
      <div key={icon}><Icon name={icon}/><dt>{label}</dt><dd>{value}</dd></div>
    )}</dl>
  </section>;
}
