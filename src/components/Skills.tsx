import { skillGroups } from "../data";

const logos: Record<string,string> = {
  Python:"python.png", "C++":"cplusplus.svg", PyTorch:"pytorch.svg",
  TensorFlow:"tensorflow.png", "Scikit-learn":"scikitlearn.png",
  LangChain:"langchain.png", LlamaIndex:"llamaindex.png", Pinecone:"pinecone.png",
  "OpenAI API":"openai.svg", n8n:"n8n.svg", Docker:"docker.png", MLflow:"mlflow.svg",
  Kubeflow:"kubeflow.svg", "GitHub Actions":"githubactions.svg", Git:"git.svg",
  FastAPI:"fastapi.png", Flask:"flask.svg", React:"react.svg", "Next.js":"nextdotjs.svg",
  Pandas:"pandas.svg", NumPy:"numpy.svg", Matplotlib:"matplotlib.png", Seaborn:"seaborn.svg",
  PostgreSQL:"postgresql.svg", Supabase:"supabase.svg", "Claude Code":"claude.svg",
  Cursor:"cursor.svg", Antigravity:"antigravity.png",
};

function SkillMark({name}:{name:string}) {
  if (logos[name]) return <img src={"/skills/"+logos[name]} width="28" height="28" loading="lazy" alt=""/>;
  if (name==="SQL" || name==="Librosa") return (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="var(--accent)" strokeWidth="1.7" aria-hidden="true">
      {name==="SQL" ? <><ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M3 5v14a9 3 0 0 0 18 0V5M3 12a9 3 0 0 0 18 0"/></> :
      <path d="M2 10v4m4-8v12m4-16v20m4-16v12m4-10v8m4-6v4"/>}
    </svg>
  );
  return null;
}

export function Skills() {
  return (
    <section className="section" id="skills">
      <h2>Skills &amp; tools</h2>
      {skillGroups.map(group=>{
        const tools=group.items.filter(item=>logos[item] || item==="SQL" || item==="Librosa");
        const topics=group.items.filter(item=>!tools.includes(item));
        return <section className="tool-row" key={group.label}>
          <div>
            <h3>{group.label}</h3>
            {topics.length>0 && <p>{topics.join(" · ")}</p>}
          </div>
          <ul>
            {tools.map(item=><li key={item}><SkillMark name={item}/>{item}</li>)}
          </ul>
        </section>;
      })}
    </section>
  );
}
