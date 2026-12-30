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
  const root=useRef<HTMLElement>(null);
  const controls=useRef<HTMLDivElement>(null);
  const current=ordered[active];
  const [pinned,setPinned]=useState(false);
  const swipe=useRef(0);

  function go(index:number) {
    const section=root.current;
    if(!section || !controls.current) return;
    const target=(index+ordered.length)%ordered.length;
    const top=window.scrollY+section.getBoundingClientRect().top;
    if(section.classList.contains("pinned")) {
      const distance=section.offsetHeight-section.firstElementChild!.clientHeight;
      window.scrollTo({top:top-70+target*distance/(ordered.length-1),behavior:"instant"});
    } else {
      const card=section.querySelectorAll(".spread")[target];
      window.scrollTo({top:window.scrollY+card.getBoundingClientRect().top-70-controls.current.offsetHeight,behavior:"instant"});
    }
  }

  useLayoutEffect(()=>{
    const media=matchMedia("(min-width:851px) and (min-height:720px) and (prefers-reduced-motion:no-preference)");
    const change=()=>setPinned(media.matches);
    change();
    media.addEventListener("change",change);
    return ()=>media.removeEventListener("change",change);
  },[]);

  useLayoutEffect(()=>{
    const section=root.current!;
    const cards=section.querySelectorAll(".spread");
    function update(){
      const offset=70-section.getBoundingClientRect().top;
      if(pinned){
        const distance=section.offsetHeight-section.firstElementChild!.clientHeight;
        setActive(Math.max(0,Math.min(ordered.length-1,Math.round(offset/distance*(ordered.length-1)))));
      } else {
        const threshold=controls.current!.offsetHeight+70+innerHeight*.22;
        setActive(Math.max(0,Array.from(cards).filter(card=>card.getBoundingClientRect().top<=threshold).length-1));
      }
    }
    update();
    window.addEventListener("scroll",update,{passive:true});
    window.addEventListener("resize",update);
    const slug=new URLSearchParams(location.search).get("project");
    const index=ordered.findIndex(p=>p.caseStudy.slug===slug);
    const frame=requestAnimationFrame(()=>{
      if(index>=0 && location.hash==="#projects") {
        go(index);
        history.replaceState(null,"",location.pathname+"#projects");
      }
    });
    return ()=>{
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll",update);
      window.removeEventListener("resize",update);
    };
  },[pinned]);

  return <section ref={root} id="projects" className={"section showcase"+(pinned?" pinned":"")} aria-label="Projects"
    style={pinned?{height:`calc(100vh - 70px + ${(ordered.length-1)*78}vh)`}:undefined}
    onKeyDown={e=>{
      if(e.target instanceof HTMLSelectElement) return;
      if(e.key==="ArrowLeft" || e.key==="ArrowRight"){
        e.preventDefault();
        go(active+(e.key==="ArrowRight"?1:-1));
      }
    }}>
    <div className="work-stage">
    <div className="work-controls" ref={controls}>
      <h2>Projects</h2>
      <select aria-label="Choose a project" value={active} onChange={e=>go(Number(e.target.value))}>
        {ordered.map((p,i)=><option key={p.title} value={i}>{number(i+1)} — {p.title}</option>)}
      </select>
      <div className="work-arrows">
        <button onClick={()=>go(active-1)} aria-label="Previous project"><Icon name="arrow"/></button>
        <button onClick={()=>go(active+1)} aria-label="Next project"><Icon name="arrow"/></button>
      </div>
    </div>
    <div className="work-track" tabIndex={0} aria-label="Scroll or use left and right arrow keys to browse projects"
      onTouchStart={e=>{swipe.current=e.touches[0].clientX}}
      onTouchEnd={e=>{
        const delta=swipe.current-e.changedTouches[0].clientX;
        if(Math.abs(delta)>70) go(active+Math.sign(delta));
      }}>
      {ordered.map((p,i)=><article className="spread" key={p.title} inert={pinned && i!==active} style={pinned?{transform:`translateX(-${active*100}%)`}:undefined}>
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
        <details className="work-details">
          <summary>Project details</summary>
          <ul className="points">{p.points.map(point=><li key={point}>{point}</li>)}</ul>
        </details>
      </article>)}
    </div>
    <div aria-live="polite" className="sr-only">{current.title}, {active+1} of {ordered.length}</div>
    </div>
  </section>;
}
