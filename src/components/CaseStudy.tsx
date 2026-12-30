import { useEffect } from "react";
import { type Project } from "../data";
import { ordered } from "./Work";
import { ProjectDiagram } from "./ProjectDiagram";

function Workflow({project}: {project: Project}) {
  const {slug} = project.caseStudy;
  if (slug === "dyslexai") return <figure className="flow">
    <figcaption>Student exercise</figcaption>
    <div className="branches inputs">
      <div>Handwriting<small>docTR · order regions<br/>↓<br/>TrOCR · read lines<br/>↓<br/>LLM · correct text</small></div>
      <div>Typing<small>Typed answer</small></div>
      <div>Tracing<small>Traced response</small></div>
    </div>
    <strong>Evaluate the response</strong>
    <span>Analyze mistakes and track performance</span>
    <strong>Personalize the next exercise</strong>
    <div className="branches"><div>Student dashboard</div><div>Teacher dashboard</div></div>
    <small>↺ Return to practice with a targeted exercise</small>
  </figure>;
  if (slug === "flockops") return <figure>
    <a className="farm-dashboard" href={project.image} target="_blank" rel="noreferrer">
      <img src={project.image} alt="FlockOps daily overview showing bird counts, feed and water use, and report status by shed"/>
    </a>
    <figcaption className="farm-caption">Two sheds have reported. The third is marked pending so missing data stays distinct from zero consumption.</figcaption>
  </figure>;
  if (slug === "artsight") return <figure className="flow">
    <figcaption>Uploaded image</figcaption>
    <div className="branches"><div>Classification<small>MobileNetV2<br/>↓<br/>Style label</small></div>
    <div>Style transfer<small>Image + reference<br/>↓<br/>Stylized image</small></div></div>
    <img src={project.image} alt="ArtSight comparison of an original image and its stylized version"/>
  </figure>;
  return <div className="study-chart"><ProjectDiagram title={project.title}/></div>;
}

export function CaseStudy({project}: {project: Project}) {
  const study = project.caseStudy;
  const index = ordered.indexOf(project);
  const next = ordered[(index+1)%ordered.length];
  useEffect(() => {
    const previous = document.title;
    document.title = project.title + " — Muhammad Ali Zaib";
    return () => { document.title = previous; };
  }, [project.title]);

  return <article className="case">
    <div className="study-nav"><a href={"/?project="+study.slug+"#projects"}>← Projects</a>
      <small>Case study &nbsp; {index+1} / {ordered.length}</small></div>
    <div className="study-intro">
      <div>
        <small>{project.context}</small>
        <h1>{project.title}</h1>
        <p>{project.summary}</p>
        <ul className="tags">{project.tags.map(tag=><li key={tag}>{tag}</li>)}</ul>
        <div className="project-links">
          {project.demo && <a href={project.demo}>Live demo ↗</a>}
          {project.video && <a href={project.video}>Video demo ↗</a>}
          {project.manuscript && <a href={project.manuscript}>Unpublished manuscript ↗</a>}
          <a href={project.href}>GitHub ↗</a>
        </div>
      </div>
      <Workflow project={project}/>
    </div>
    <div className="study-band">
      <h2>{study.question}</h2>
      <dl>{study.metrics.map(([value,label])=><div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>
    </div>
    <div className="study-body">
      <aside><small>Workflow</small>
        <ol>{study.pipeline.map(step=><li key={step}>{step}</li>)}</ol>
        {study.slug==="dyslexai" && <a href={project.image}><img src={project.image} alt="Open DyslexAI learner dashboard screenshot"/></a>}
      </aside>
      <div>{study.sections.map(([title,text])=><section key={title}><h2>{title}</h2><p>{text}</p></section>)}</div>
    </div>
    <div className="study-nav"><small>Next case study</small><a href={"/"+next.caseStudy.slug}>{next.title} →</a></div>
  </article>;
}
