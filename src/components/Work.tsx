import { useLayoutEffect, useRef, useState } from "react";
import { projects } from "../data";
import { ProjectDiagram } from "./ProjectDiagram";
import { Icon } from "./Icon";

const priority = ["DyslexAI", "Capability-Aware Verification", "FlockOps"];
function rank(title:string) {
  const i = priority.indexOf(title);
  return i < 0 ? priority.length : i;
}
export const ordered = [...projects].sort((a,b)=>rank(a.title)-rank(b.title));
const number = (n:number) => String(n).padStart(2,"0");

export function Work() {
  const [active,setActive]=useState(0);
  const track=useRef<HTMLDivElement>(null);
  const current=ordered[active];
  useLayoutEffect(() => {
    const slug = new URLSearchParams(location.search).get("project");
    const index = ordered.findIndex(p=>p.caseStudy.slug===slug);
    if (track.current && index >= 0) {
      track.current.scrollTo({left:index * track.current.clientWidth, behavior:"instant"});
      setActive(index);
    }
  }, []);

  function go(index:number) {
    const el=track.current;
    if(!el) return;
    const target=(index+ordered.length)%ordered.length;
    el.scrollTo({left:target*el.clientWidth});
  }

  return <section id="projects" className="section showcase" aria-label="Projects" aria-roledescription="carousel"
    onKeyDown={e=>{
      if(e.target instanceof HTMLSelectElement) return;
      if(e.key==="ArrowLeft" || e.key==="ArrowRight"){
        e.preventDefault();
        go(active+(e.key==="ArrowRight"?1:-1));
      }
    }}>
    <div className="work-controls">
      <h2>Projects</h2>
      <select aria-label="Choose a project" value={active} onChange={e=>go(Number(e.target.value))}>
        {ordered.map((p,i)=><option key={p.title} value={i}>{number(i+1)} — {p.title}</option>)}
      </select>
      <div className="work-arrows">
        <button onClick={()=>go(active-1)} aria-label="Previous project"><Icon name="arrow"/></button>
        <button onClick={()=>go(active+1)} aria-label="Next project"><Icon name="arrow"/></button>
      </div>
    </div>
    <div className="work-track" ref={track} tabIndex={0} aria-label="Browse projects with left and right arrow keys"
      onScroll={e=>{
        const el=e.currentTarget;
        if(el.clientWidth) setActive(Math.max(0,Math.min(ordered.length-1,Math.round(el.scrollLeft/el.clientWidth))));
      }}>
      {ordered.map((p,i)=><article className="spread" key={p.title} inert={i!==active}>
        <div className="work-copy">
          <small>{number(i+1)} / {number(ordered.length)} &nbsp; · &nbsp; {p.context}</small>
          <h3>{p.title}</h3>
          <p>{p.summary}</p>
          <ul className="tags">{p.tags.map(tag=><li key={tag}>{tag}</li>)}</ul>
          <div className="project-links">
            {p.caseStudy && <a href={'/'+p.caseStudy.slug}>Case study →</a>}
            {p.demo && <a href={p.demo}>Live demo ↗</a>}
            {p.video && <a href={p.video}>Video demo ↗</a>}
            {p.manuscript && <a href={p.manuscript}>Unpublished manuscript ↗</a>}
            <a href={p.href}>GitHub ↗</a>
          </div>
        </div>
        <figure className="work-visual">
          {p.image ? <a className={p.caseStudy.slug==="flockops" ? "farm-dashboard" : undefined} href={p.image} target="_blank" rel="noreferrer" aria-label={`Open full-size ${p.title} screenshot`}>
              <img src={p.image} alt={p.title==="FlockOps"?"FlockOps daily overview and shed reporting status":p.title==="ArtSight"?"ArtSight input and stylized output":"DyslexAI learner dashboard"} draggable="false"/>
            </a> : <ProjectDiagram title={p.title}/>}
        </figure>
      </article>)}
    </div>
    <div aria-live="polite" className="sr-only">{current.title}, {active+1} of {ordered.length}</div>
    <details key={current.title} className="work-details">
      <summary>Project details</summary>
      <ul className="points">{current.points.map(point=><li key={point}>{point}</li>)}</ul>
    </details>
  </section>;
}
