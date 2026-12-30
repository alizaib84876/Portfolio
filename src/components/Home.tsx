import { profile } from "../data";
import { Background } from "./Background";
import { Experience } from "./Experience";
import { Hero } from "./Hero";
import { Skills } from "./Skills";
import { Work } from "./Work";

export function Home() {
  return <>
    <Hero/>
    <Work/>
    <Experience/>
    <section className="section about" id="about">
      <figure>
        <img src="/portrait.jpeg" alt="Muhammad Ali Zaib in the mountains" loading="lazy"/>
        <figcaption>{profile.name}</figcaption>
      </figure>
      <div>
        <h2>About me</h2>
        <p>I’m a Data Science graduate from FAST-NUCES with a strong interest in artificial intelligence and software engineering. I’m particularly interested in building AI systems that are reliable, scale well and help people in their day-to-day work.</p>
        <p>I enjoy tackling challenging problems, trying different approaches and learning new tools along the way. In my next role, I’d like to work on AI systems from the first experiments through deployment and keep improving them based on how people use them.</p>
        <div className="project-links">
          <a href={profile.resume}>Resume ↗</a>
        </div>
      </div>
    </section>
    <Background/>
    <Skills/>
    <section className="section" id="contact">
      <h2>Get in touch</h2>
      <p>Available for on-site, hybrid and remote AI and machine learning engineering roles.</p>
      <div className="actions">
        <a className="btn primary" href={'mailto:'+profile.email}>{profile.email}</a>
        <a href={profile.phoneHref}>{profile.phone}</a>
        <a href={profile.linkedin}>LinkedIn ↗</a>
        <a href={profile.github}>GitHub ↗</a>
        <a href={profile.resume}>Resume ↗</a>
      </div>
    </section>
    <footer>© {new Date().getFullYear()} {profile.name}<a href="#top">Back to top ↑</a></footer>
  </>;
}
