export function AssistantCharacter({thinking = false, listening = false}: {thinking?: boolean; listening?: boolean}) {
  return (
    <svg className={thinking ? "mascot thinking" : listening ? "mascot listening" : "mascot"} viewBox="0 0 116 128"
      fill="#efb182" stroke="#171A20" strokeWidth="2.7" strokeLinejoin="round"
      strokeLinecap="round" aria-hidden="true">
      <ellipse cx="50" cy="122" rx="33" ry="4" fill="#171A20" opacity=".22" stroke="none"/>
      {/* Cuffed trousers and sneakers */}
      <path fill="#53514F" d="M29 93h42l-3 22H53l-3-12-3 12H31Z"/>
      <path fill="#F5F6F8" d="M31 111h16v10H22q-1-8 9-10Zm22 0h15q11 3 10 10H53Z"/>
      <path stroke="#9DBDFF" d="M28 116h7m30 0h7"/>
      <g className="mascot-body">
        <path fill="#222730" d="M29 68Q5 46 51 51q44-3 20 20L50 86Z"/>
        <path d="M18 85c-7 11 5 17 10 8l-1-8Z"/>
        <path fill="#414B5D" d="M32 65Q16 68 15 88l13 4 10-15Z"/>
        <g className="mascot-arm">
          <path d="M88 65q-10-10-4-12l5 3-2-11q2-5 5 0l2 8 1-12q3-4 5 1v11l4-9q4-3 4 2l-3 12q-1 8-8 11Z"/>
          <path fill="#414B5D" d="M65 67q13 6 21-6l14 8Q86 92 68 83Z"/>
          <path stroke="#9DBDFF" strokeWidth="4" d="m85 65 11 6"/>
        </g>
        {/* Zip hoodie */}
        <path fill="#303847" d="M34 63q-10 11-8 35 23 5 48 0 1-23-9-35Z"/>
        <path fill="#9DBDFF" d="M36 66h28L50 84Z"/>
        <path fill="none" stroke="#B6CCF4" strokeWidth="2" d="M50 83v16m-9-20v8m18-8v8"/>
        <path fill="none" d="M28 94l10-5m34 5-10-5"/>
        <g className="mascot-head">
          <ellipse cx="19" cy="47" rx="7" ry="9"/>
          <ellipse cx="81" cy="47" rx="7" ry="9"/>
          <path d="M18 38Q18 10 50 11t32 27l-2 14q-3 20-30 20T20 52Z"/>
          <path fill="#48312b" stroke="none" d="M20 46q7 19 16 14 14-8 28 0 10 5 16-14-1 25-30 25T20 46"/>
          <path fill="#fffaf0" strokeWidth="1.9" d="M41 59q9 3 18 0-8 12-18 0Z"/>
          <path fill="none" stroke="#b46e50" strokeWidth="2" d="M49 48l-2 4 4 1"/>
          <path stroke="#36251f" strokeWidth="3.6" d="M29 38q5-4 11-1m19 0q6-3 12 1"/>
          <g className="mascot-eyes" stroke="none">
            {[35,65].map(x=><g key={x}>
              <ellipse cx={x} cy="46" rx="4.2" ry="5.7" fill="#171A20"/>
              <circle cx={x+1} cy="44" r="1.5" fill="white"/>
            </g>)}
          </g>
          <path fill="#222730" d="M19 46Q8 27 20 19l-7 1Q19 9 36 9l-4-5q15-3 29 4 26 1 25 23l-5-2 1 15-8-10-4-12Q55 34 31 32l8-7-13 6Z"/>
          <path stroke="#59534F" fill="none" strokeWidth="3" d="M26 21Q39 10 54 15M45 22l13-5"/>
        </g>
      </g>
      <g fill="#9DBDFF" strokeWidth="2.2">
        {thinking ? <>
          <circle cx="77" cy="35" r="2.5"/>
          <circle cx="84" cy="28" r="4"/>
          <path d="M79 22C65 19 69 4 80 5Q85-6 96 1Q110-3 111 8C123 12 116 26 106 24Q98 31 91 25Q84 30 79 22Z"/>
        </> : <path d="M83 5h21q9 0 9 9v5q0 9-9 9h-9l-8 6 1-6q-12 0-12-10v-4q0-9 7-9Z"/>}
        {[86,95,104].map(x=><circle key={x} className="mascot-dot" cx={x} cy="17" r="2.4" fill="#171A20" stroke="none"/>)}
      </g>
    </svg>
  );
}
