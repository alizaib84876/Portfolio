import { useEffect, useRef, useState } from "react";
import { projects } from "../data";

const duration = 8500;
const still = 7300;
const clamp = (n:number) => Math.min(1,Math.max(0,n));
const accent = "var(--accent)";
const muted = "var(--muted)";
const line = "var(--line-2)";

// Pen strokes use a shared baseline. Vary each occurrence without frame-to-frame jitter.
const inkPaths: Record<string,string> = {
  T:"M-2 -16Q5 -18 14 -16M7 -17L4 1",
  W:"M0 -17Q-1 8 4 -1L9 -13Q6 9 12 -2L19 -18",
  a:"M10 -9C4 -14 -4 -1 2 0Q6 1 10 -10Q6 3 12 -1",
  b:"M1 0Q10 -22 5 -18Q1 -16 1 -1C3 -13 14 -13 8 -3Q5 2 2 -1L11 -3",
  c:"M9 -8C9 -16 -5 -2 2 0Q5 2 11 -3",
  e:"M0 -4C10 -6 10 -13 4 -10C-4 -4 0 6 11 -3",
  g:"M10 -9C4 -14 -4 -1 2 0Q6 0 10 -11C8 -1 6 12 1 7Q-2 4 11 -2",
  h:"M0 0Q10 -23 5 -18Q1 -17 0 0C5 -14 11 -12 8 -4Q6 2 12 -1",
  i:"M4 -10Q-1 3 6 -2M5 -15l.4 -.5",
  k:"M6 -17L0 1M10 -12L2 -5Q5 1 11 0",
  l:"M0 -4C10 -16 6 -23 3 -15Q-2 4 6 -2",
  n:"M2 -10L0 0Q10 -18 9 -6Q6 3 12 -2",
  o:"M7 -10C2 -12 -4 1 3 0C10 0 12 -13 6 -9Q6 -6 12 -7",
  r:"M2 -10L0 0Q5 -14 9 -9",
  s:"M9 -10Q4 -12 2 -8C1 -6 12 -4 6 -1Q3 1 0 -1",
  t:"M6 -16Q-2 6 9 -2M-1 -9L10 -10",
  u:"M3 -10C-4 6 5 1 10 -11Q6 2 12 -1",
  w:"M2 -10Q-1 9 7 -8Q6 7 14 -10",
  ".":"M1 0l1 -1",
};

function Ink({sentence,row}:{sentence:string;row:number}) {
  let x=0;
  return <g fill="none" stroke="#22283b" strokeLinecap="round" strokeLinejoin="round">
    {[...sentence].map((letter,i)=>{
      const n=i+row*17;
      const left=x;
      x+=("ilt .".includes(letter)?7:letter==="W"?19:letter==="w"?15:12)+Math.sin(n*7)*1.7;
      return <path key={i} d={inkPaths[letter]} strokeWidth={1.65+.35*Math.cos(n)}
        transform={`translate(${left} ${2.3*Math.sin(n*2)+1.4*Math.cos(n*.6)}) rotate(${14*Math.sin(n*5)}) skewX(${-8+12*Math.cos(n*2)}) scale(1 ${1+.2*Math.sin(n*4)})`}/>;
    })}
  </g>;
}

function Handwriting({t}:{t:number}) {
  const lines = ["The sun is out.", "We walk to school.", "The bell rings."];
  const stage = t<2250?0:t<4800?1:2;
  return <>
    <rect x="4" y="23" width="255" height="178" fill="#fffaf0"/>
    <rect x="92" y="14" width="80" height="18" fill="#dfceab" transform="rotate(-3 132 23)"/>
    <path d="M36 23v178" stroke="#9DBDFF"/>
    {lines.map((s,i)=>{
      const y=76+i*49;

      return <g key={s}>
        <path d={'M4 '+(y+6)+'h255'} stroke="#D6CDC1"/>
        <g transform={`translate(45 ${y})`}><Ink sentence={s} row={i}/></g>
        {t>550+i*510 && <>
          <text x="15" y={y-4} fill="#234E9C">{i+1}</text>
          <rect x="40" y={y-25} width={i===1?202:175} height="33" stroke="#234E9C" fill="none"/>
        </>}
      </g>;
    })}
    {t<2100 && <path d={`M5 ${35+t*.077}h253`} stroke="#234E9C" strokeWidth="2"/>}
    <text x="372" y="53" textAnchor="middle" fill={stage===0?accent:muted}>DocTR</text>
    <rect x="307" y="81" width="130" height="44" rx="3" fill="none" stroke={stage===1?accent:line}/>
    <text x="372" y="109" textAnchor="middle">TrOCR</text>
    <text x="372" y="151" textAnchor="middle">↓</text>
    <text x="372" y="184" textAnchor="middle" fill={stage===2?accent:muted}>LLM correction</text>
    {lines.map((s,i)=>{
      const y=76+i*49;
      const progress=clamp((t-2250-i*720)/660);
      return progress>0 && progress<1 && <g key={s} transform={`translate(${146+progress*218} ${y+(106-y)*progress})`}>
        <rect x="-76" y="-19" width="152" height="26" fill="#F5F6F8" stroke="#234E9C"/>
        <g transform="translate(-68 0) scale(.7)"><Ink sentence={s} row={i}/></g>
      </g>;
    })}
    <text y="235" fill={accent}>{["Detect lines in reading order","Read each line with TrOCR","Corrected transcription"][stage]}</text>
    <text y="263">{t<2910?"":t<4800?"The sun is 0ut.":"The sun is out."}{t>=3630?" We walk to school.":""}</text>
    <text y="286">{t>=4350?"The bell rings.":""}</text>
  </>;
}

function Verification({t}:{t:number}) {
  if(t<3000) return <>
    <text y="28" fill={muted}>Four signals determine each model’s weight.</text>
    {["Accuracy","Calibration error","Confidence gap","Paraphrase consistency"].map((label,i)=>{
      const y=78+i*51;
      const path=`M238 ${y} C300 ${y} 292 154 354 154`;
      return <g key={label}>
        <text y={y+6}>{label}</text>
        <path d={path} stroke={accent} fill="none" strokeWidth="2" pathLength="1"
          strokeDasharray="1" strokeDashoffset={1-clamp((t-300*i)/950)}/>
      </g>;
    })}
    <circle cx="410" cy="154" r="56" fill={accent}/>
    <text x="410" y="159" textAnchor="middle" fill="var(--bg)">Weight</text>
  </>;
  const rows:[string,number,number,boolean][]=[
    ["Majority vote",89.25,88.92,false],["CAV",90,89.08,true],
    ["Calibration only",84,0,false],["Consistency only",83.5,0,false],["Both signals",91.5,0,true]
  ];
  return <>
    <text y="27" fill={muted}>Accuracy</text>
    <text x="330" y="27" textAnchor="end" fontSize="15">MMLU · HS math</text>
    <text x="470" y="27" textAnchor="end">Mean¹</text>
    <text y="117" fill={muted} fontSize="15">¹ GSM8K · MMLU · TruthfulQA</text>
    <path d="M0 135H480" stroke={line}/>
    <text y="163" fill={muted}>Separate MMLU ablation</text>
    {rows.map(([name,value,avg,highlight],i)=>{
      const p=clamp((t-3000-i*410)/740);
      const x=avg?210:205;
      return <g key={name} transform={`translate(0 ${[59,89,197,226,255][i]})`}>
        <text fill={highlight?accent:"currentColor"}>{name}</text>
        <rect x={x} y="-13" width={(avg?42:179)*value*p/100} height="12" fill={highlight?accent:muted}/>
        <text x={avg?330:470} textAnchor="end" opacity={p}>{value.toFixed(2)}%</text>
        {avg>0 && <text x="470" textAnchor="end" opacity={p}>{avg.toFixed(2)}%</text>}
      </g>;
    })}
    <text y="287" fontSize="14" fill={muted}>MMLU high school math · +0.75 points over two seeds</text>
  </>;
}

// Viewports isolate the input and output in the original ArtSight screenshot.
function ArtSight({t}:{t:number}) {
  const wipe=clamp((t-1300)/3200)-.5*clamp((t-5800)/1000);
  return <>
    <defs>
      <clipPath id="art-window"><rect x="4" y="22" width="245" height="245"/></clipPath>
      <clipPath id="art-wipe"><rect x="4" y="22" width={245*wipe} height="245"/></clipPath>
    </defs>
    <g clipPath="url(#art-window)">
      {[181,309].map((left,i)=><g key={left} clipPath={i?"url(#art-wipe)":undefined}>
        <image href="/projects/artsight.png" width="550" height="329" preserveAspectRatio="none"
          transform={`translate(4 22) scale(3.14) translate(${-left} -201)`}/>
      </g>)}
    </g>
    <rect x={4+245*wipe} y="22" width="2" height="245" fill={accent}/>
    <text x="270" y="57" fill={muted}>Classification</text>
    <text x="270" y="85">MobileNetV2</text>
    <text x="270" y="112" fill={accent} opacity={clamp(t/900)}>Pop Art</text>
    <text x="270" y="166" fill={muted}>Transfer style</text>
    <g opacity={clamp((t-1100)/600)}>
      <text x="270" y="195">Abstract</text>
      <text x="270" y="219">Expressionism</text>
    </g>
    <text y="289" fontSize="15">{wipe===1?"Stylized image":wipe===0?"Original image":"Stylized  /  Original"}</text>
  </>;
}

function Flock({t}:{t:number}) {
  const entries = [["Feed","230 kg"],["Deaths","10"],["Culled","3"]];
  const balances = [["Live birds","30,000","29,987"],["Feed stock","1,000 kg","770 kg"],["Feed used","0 kg","230 kg"]];
  const online = t >= 3600;
  const saved = t >= 2600;
  const progress = clamp((t-3600)/2300);
  const synced = progress === 1;
  const status = synced ? "Dashboard updated" : online ? "Syncing daily log" : saved ? "Saved on phone" : "Logging offline";
  return <>
    <text y="21" fill={accent}>{status}</text>
    <text x="477" y="21" textAnchor="end" fontSize="14" fill={muted}>Sample data</text>
    <g transform="translate(3 42)">
      <rect width="176" height="210" rx="17" fill="var(--surface)" stroke={line} strokeWidth="2"/>
      <rect x="68" y="8" width="40" height="4" rx="2" fill={line}/>
      <text x="12" y="42" fontWeight="bold">Shed 02</text>
      {[0,1,2,3].map(i=><rect key={i} x={136+i*7} y={38-i*4} width="4" height={5+i*4} fill={online?accent:line}/>)}
      {!online && <path d="M134 22l29 23" stroke={muted} strokeWidth="2"/>}
      {entries.map(([key,value],i)=><g key={key} transform={`translate(12 ${76+34*i})`}>
        <text fill={muted}>{key}</text>
        <text x="152" textAnchor="end">{t<450+i*700?"—":value.slice(0,Math.ceil((t-450-i*700)/70))}</text>
        <path d="M0 9H152" stroke={line}/>
      </g>)}
      <rect x="11" y="165" width="154" height="33" rx="5" fill={saved?accent:line}/>
      <text x="88" y="187" textAnchor="middle" fontSize="15" fill={saved?"var(--bg)":"currentColor"}>{synced?"Synced ✓":saved?"Saved ✓":"Daily log"}</text>
    </g>
    <path d="M187 148h75" stroke={line} strokeDasharray="4 4" strokeWidth="2"/>
    <path d="M187 148h75l-8 -7m8 7-8 7" stroke={accent} fill="none" strokeWidth="2" pathLength="1" strokeDasharray="1" strokeDashoffset={1-progress}/>
    {online && !synced && <rect x={183+progress*75} y="143" width="10" height="10" fill={accent}/>}
    <g transform="translate(272 61)">
      <rect width="205" height="165" rx="7" fill="var(--surface)" stroke={line} strokeWidth="2"/>
      <path d="M0 39H205M102 165v13m-32 0h64" stroke={line} strokeWidth="2"/>
      <text x="12" y="26" fontWeight="bold">Farm dashboard</text>
      <text x="12" y="65" fontSize="15" fill={synced?accent:muted}>Shed 02 · {synced?"Received":"Pending"}</text>
      {balances.map(([key,before,after],i)=><g key={key} transform={`translate(12 ${91+i*27})`}>
        <text fill={muted}>{key}</text>
        <text x="180" textAnchor="end" opacity={synced?clamp((t-5900-i*130)/250):1}>{synced?after:before}</text>
      </g>)}
    </g>
    <text x="240" y="284" textAnchor="middle" fontSize="16">{synced?"13 fewer birds · 230 kg deducted from stock":online?"Signal restored · Sending saved entries…":"No signal · Staff can still record entries."}</text>
  </>;
}

function Chart({t,forecast=false}:{t:number;forecast?:boolean}) {
  const curve=forecast?"M15 188Q60 208 96 124T174 96T261 176":"M15 167l35 -9 40 18 40 -22 34 19 43 -12 54 10";
  const tail=forecast?"M261 176Q323 220 364 122T464 109":"M261 171l30 -46 38 7 37 -57 49 14 49 -25";
  return <>
    <text y="24" fill={muted}>{forecast?"Hourly demand · 10 US cities":"Monitoring · KS test / PSI / ADWIN"}</text>
    {[65,115,165,215].map(y=><path key={y} d={`M15 ${y}H464`} stroke={line} opacity=".5"/>)}
    <path d={curve} stroke="currentColor" strokeWidth="3" fill="none" pathLength="1" strokeDasharray="1" strokeDashoffset={1-clamp(t/2300)}/>
    <path d={tail} stroke={accent} strokeWidth="3" fill="none" pathLength="1" strokeDasharray="1" strokeDashoffset={1-clamp((t-2300)/2400)}/>
    <path d="M261 45V222" stroke={muted} strokeDasharray="4 5"/>
    <text x="14" y="243">{forecast?"History":"Baseline"}</text>
    <text x="278" y="243" fill={accent}>{forecast?"Forecast":"Drift signal"}</text>
    <text y="284" fontSize="15" fill={muted}>Illustration · {forecast?"Weather + past demand":t<4900?"Check detector agreement":"Trigger retraining"}</text>
  </>;
}

function Retail({t}:{t:number}) {
  return <>
    <text y="30" fill={muted}>Sales stream → HYBRIDJOIN → Star schema</text>
    {["Customer","Product","Date"].map((s,i)=>{
      const y=82+i*72;
      const p=clamp((t-2500-i*600)/1200);
      return <g key={s}>
        <path d={`M245 154L360 ${y}`} stroke={accent} strokeWidth="2" pathLength="1" strokeDasharray="1" strokeDashoffset={1-p}/>
        <text x="378" y={y+5} opacity={.3+.7*p}>{s}</text>
      </g>;
    })}
    {Array.from({length:6},(_,i)=><rect key={i} x={5+160*clamp((t-420*i)/1500)} y={149} width="10" height="10" fill={accent} opacity={t>=420*i?1:0}/>)}
    <rect x="160" y="125" width="142" height="58" stroke={accent} fill="var(--surface)"/>
    <text x="231" y="160" textAnchor="middle">fact_sales</text>
    <text y="282">{t<4900?"Enrich incoming transactions":"20 SQL queries for sales analysis"}</text>
  </>;
}

function Papers({t}:{t:number}) {
  return <>
    <text y="27" fill={muted}>FoRC 2024 · Validation accuracy</text>
    {["SciBERT baseline","ModernBERT + LoRA"].map((name,i)=>
      <g key={name} transform={`translate(0 ${72+i*73})`}>
        <text>{name}</text>
        <text x="476" textAnchor="end" fill={i?accent:"currentColor"}>{i?"75.36%":"73.10%"}</text>
        <rect y="13" width="476" height="11" fill={line}/>
        <rect y="13" width={476*(i ? 0.7536 : 0.73099)*clamp((t-i*1300)/1200)} height="11" fill={i?accent:muted}/>
      </g>)}
    <g opacity={clamp((t-2550)/700)}>
      <text y="224" fontSize="25" fill={accent}>+2.26 percentage points</text>
      <text y="263">1.57% of parameters tuned · F1 +2.44 pts</text>
    </g>
  </>;
}

const scenes=[
  ["DyslexAI","Handwriting OCR",Handwriting],
  ["Capability-Aware Verification","Model evaluation",Verification],
  ["ArtSight","Neural style transfer",ArtSight],
  ["FlockOps","Farm operations",Flock],
  ["Fraud Detection MLOps","Drift monitoring",Chart],
  ["Electric Load Forecasting","Time series",({t}:{t:number})=><Chart t={t} forecast/>],
  ["Real-Time Retail Data Warehouse","Data engineering",Retail],
  ["Paper Classification","Long-context NLP",Papers]
] as const;

export function ProjectPreview() {
  const ref=useRef<HTMLDivElement>(null);
  const [paused,setPaused]=useState(()=>typeof matchMedia!=="undefined" && matchMedia("(prefers-reduced-motion: reduce)").matches);
  const [time,setTime]=useState(()=>{
    const requested = new URLSearchParams(window.location.search).get("preview");
    const start = scenes.findIndex(([title])=>title.toLowerCase()===requested?.toLowerCase());
    return Math.max(0,start)*duration+(paused?still:0);
  });
  const index=Math.floor(time/duration);
  const t=time%duration;
  const [name,category,Scene]=scenes[index];
  const project=projects.find(p=>p.title===name)!;
  const href=project.caseStudy?"/"+project.caseStudy.slug:project.demo??project.href;
  function select(next:number) {
    setTime(((next+scenes.length)%scenes.length)*duration+(paused?still:0));
  }
  useEffect(()=>{
    if(paused) return;
    let frame=0;
    let last=0;
    function tick(now:number){
      if(last && now-last>=32){
        const delta=Math.min(now-last,80);
        setTime(old=>(old+delta)%(duration*scenes.length));
        last=now;
      }
      if(!last) last=now;
      frame=requestAnimationFrame(tick);
    }
    const observer=new IntersectionObserver(([entry])=>{
      cancelAnimationFrame(frame);
      last=0;
      if(entry.isIntersecting) frame=requestAnimationFrame(tick);
    });
    observer.observe(ref.current!);
    return ()=>{observer.disconnect();cancelAnimationFrame(frame)};
  },[paused]);
  return <div ref={ref} className="preview" role="region" aria-label="Animated project previews">
    <div className="scene">
      <small>0{index+1} / {category}</small>
      <h2><a href={href}>{index===6?"Retail Data Warehouse":name} ↗</a></h2>
      <svg viewBox="0 0 480 295" role="img" aria-label={project.summary}>
        <Scene t={t}/>
      </svg>
    </div>
    <div className="playback">
      <button onClick={()=>setPaused(!paused)}>{paused?"▶ Play":"Ⅱ Pause"}</button>
      <button aria-label="Previous project" onClick={()=>select(index-1)}>←</button>
      <div className="segments">
        {scenes.map(([title],i)=><button key={title} title={title} aria-label={title} aria-current={index===i} onClick={()=>select(i)}>
          <span style={{width:(index===i?100*t/duration:0)+"%"}}/>
        </button>)}
      </div>
      <button aria-label="Next project" onClick={()=>select(index+1)}>Next →</button>
    </div>
  </div>;
}
