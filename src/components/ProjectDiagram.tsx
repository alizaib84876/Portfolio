const ink = "var(--text)";
const blue = "var(--accent)";
const muted = "var(--muted)";
const rule = "var(--line-2)";
const paper = "var(--bg)";

function Voting() {
  return <>
    <text x="30" y="43" fontSize="25" fontWeight="650">Reliability-weighted voting</text>
    <text x="30" y="78" fill={muted} fontSize="18">Each model answers the same question independently.</text>
    <path d="M30 102H610M30 265H610" stroke={rule}/>
    <text x="30" y="140" fontWeight="600">Majority vote</text>
    <text x="30" y="172" fill={muted} fontSize="18">Every model has one vote.</text>
    <text x="30" y="211" fill={blue} fontWeight="600">Weighted vote · CAV</text>
    <text x="30" y="242" fontSize="17">Calibration + consistency across paraphrases</text>
    <g textAnchor="end" fontWeight="650" fontSize="34">
      <text x="608" y="158">89.25%</text>
      <text x="608" y="231" fill={blue}>90.00%</text>
    </g>
    <text x="30" y="320" fill={blue} fontSize="36" fontWeight="650">+0.75 percentage points</text>
    <text x="30" y="362" fontSize="19">MMLU high school math · mean accuracy over two seeds</text>
  </>;
}

function Drift() {
  return <>
    <text x="32" y="44" fontWeight="650">Adaptive drift monitoring</text>
    <text x="608" y="44" fill={muted} fontSize="16" textAnchor="end">Illustrative signals</text>
    {["KS test","PSI","ADWIN"].map((label,i)=>{
      const y=106+i*62;
      const points=Array.from({length:53},(_,j)=>{
        const shift=j>36+i?22:0;
        const noise=(Math.sin(j*2.8+i)+Math.sin(j*1.2))*4;
        return [153+j*8.4,y+noise-shift-(i===0 && j===12?28:0)].join(",");
      });
      return <g key={label}>
        <text x="32" y={y+4}>{label}</text>
        <path d={`M153 ${y}H596`} stroke={rule}/>
        <polyline points={points.join(" ")} fill="none" stroke={i===0?muted:blue} strokeWidth="2.6"/>
      </g>;
    })}
    <circle cx="254" cy="76" r="11" stroke={ink} fill="none"/>
    <path d="M449 63V253" stroke={blue} strokeDasharray="5 5"/>
    <text x="32" y="283" fontSize="17">False alarms reduce a detector’s weight.</text>
    <path d="M32 307H608" stroke={rule}/>
    <text x="32" y="345" fontWeight="600" fill={blue}>Confirmed drift → GitHub Actions → Retrain</text>
    <text x="32" y="377" fontSize="16" fill={muted}>XGBoost  /  LightGBM  /  Random forest</text>
  </>;
}

function Demand() {
  return <>
    <text x="32" y="45" fontWeight="650">Hourly electricity demand</text>
    <text x="608" y="45" fill={muted} fontSize="16" textAnchor="end">Illustrative day</text>
    {[94,146,198,250].map(y=><path key={y} d={`M44 ${y}H596`} stroke={rule} opacity=".65"/>)}
    <path d="M44 207Q115 268 166 214T240 139T320 170" stroke={ink} strokeWidth="4" fill="none"/>
    <path d="M320 170Q382 218 437 121T529 138T596 211" stroke={blue} strokeWidth="4" strokeDasharray="9 5" fill="none"/>
    <path d="M320 84V250" stroke={muted} strokeDasharray="3 5"/>
    <circle cx="320" cy="170" r="6" fill={blue}/>
    <text x="49" y="117" fontSize="17">Recorded load</text>
    <text x="337" y="226" fill={blue} fontSize="17">Forecast</text>
    {["00","06","12","18","24"].map((h,i)=><text key={h} x={44+138*i} y="278" textAnchor="middle" fontSize="16" fill={muted}>{h}:00</text>)}
    <text x="32" y="335">Weather + consumption history</text>
    <text x="32" y="371" fill={blue}>Random forest and XGBoost · 10 US cities</text>
  </>;
}

function Warehouse() {
  return <>
    <text x="30" y="42" fontWeight="650">Sales stream → HYBRIDJOIN → Star schema</text>
    <text x="30" y="75" fill={muted} fontSize="16">Each sale joins customer and product records before loading.</text>
    <path d="M180 166H253M180 315H216V238H253M407 201H455" stroke={blue} fill="none" strokeWidth="2"/>
    {[[180,166],[180,315],[455,201]].map(([x,y])=><circle key={x+y} cx={x} cy={y} r="5" fill={blue}/>)}
    {["Customer","Product","Date"].map((name,i)=>
      <g key={name} transform={`translate(${[25,25,455][i]} ${[123,272,158][i]})`}>
        <rect width="155" height="86" fill={paper} stroke={rule}/>
        <text x="77" y="32" textAnchor="middle">{name}</text>
        <path d="M0 46H155" stroke={rule}/>
        <text x="77" y="71" fill={muted} fontSize="16" textAnchor="middle">Dimension</text>
      </g>)}
    <rect x="248" y="127" width="164" height="168" fill={paper} stroke={blue}/>
    <rect x="248" y="127" width="164" height="44" fill={blue}/>
    <text x="330" y="156" textAnchor="middle" fill={paper} fontWeight="650">fact_sales</text>
    {["Customer key","Product key","Date key","Measures"].map((s,i)=><text x="262" y={198+i*27} key={s} fontSize="17">{s}</text>)}
    <text x="244" y="354" fill={muted} fontSize="17">20 analytical SQL queries</text>
  </>;
}

function PaperClassifier() {
  return <>
    <text x="30" y="44" fontSize="25" fontWeight="650">ModernBERT · 1.57% of parameters tuned</text>
    <text x="30" y="80" fontSize="18" fill={muted}>FoRC 2024 · 123 paper categories · 41,540 training samples</text>
    <rect x="30" y="104" width="580" height="13" fill={rule}/>
    <rect x="30" y="104" width={580*.0157} height="13" fill={blue}/>
    <text x="30" y="149" fontSize="18" fill={blue}>2.39 million trainable parameters</text>
    <text x="610" y="149" fontSize="18" textAnchor="end" fill={muted}>98.43% frozen</text>
    {["Model","Accuracy","Weighted F1"].map((label,i)=>
      <text key={label} x={[30,425,610][i]} y="204" textAnchor={i?"end":"start"} fontSize="18" fill={muted}>{label}</text>)}
    <path d="M30 217H610M30 305H610" stroke={rule}/>
    {[
      ["SciBERT (reproduced)","73.10%","72.57%"],
      ["ModernBERT + LoRA","75.36%","75.01%"],
      ["Gain in percentage points","+2.26","+2.44"]
    ].map((row,j)=>row.map((value,i)=>
      <text key={j+"-"+i} x={[30,425,610][i]} y={[249,287,340][j]} textAnchor={i?"end":"start"}
        fill={j===0?ink:blue} fontWeight={j===0?400:620}>{value}</text>))}
    <text x="30" y="383" fontSize="17" fill={muted}>Baseline: reproduced uncased SciBERT.</text>
  </>;
}

const diagrams = {
  "Capability-Aware Verification": [Voting, "CAV weights votes by calibration and paraphrase consistency. Accuracy on MMLU high school math rose from 89.25% to 90.00% across two seeds."],
  "Fraud Detection MLOps": [Drift, "Illustrative KS, PSI and ADWIN signals. False positives reduce detector weights. Confirmed drift triggers retraining through GitHub Actions."],
  "Electric Load Forecasting": [Demand, "Illustrative hourly electricity demand. The solid line shows past demand, and the dashed line shows a forecast using weather and consumption history."],
  "Real-Time Retail Data Warehouse": [Warehouse, "HYBRIDJOIN enriches incoming sales with customer and product data. The sales fact table links to customer, product and date dimensions."],
  "Paper Classification": [PaperClassifier, "LoRA fine-tuning updated 1.57% of ModernBERT parameters. Compared with reproduced uncased SciBERT, accuracy rose from 73.10% to 75.36% and weighted F1 from 72.57% to 75.01%."],
} as const;

export function ProjectDiagram({title}:{title:string}) {
  if (!Object.hasOwn(diagrams,title)) return null;
  const [Diagram, description] = diagrams[title as keyof typeof diagrams];
  return <svg viewBox="0 0 640 406" fill={ink} fontSize="21" role="img" aria-label={description}>
    <Diagram/>
  </svg>;
}
