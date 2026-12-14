// Bake vertical offsets into two paths instead of hydrating 48 transforms.
const contours=Array.from({length:48},(_,i)=>{
  const y=i*7-60
  return `M-20 ${70+y}Q120 ${i*3+y} 207 ${131+y}T420 ${50+y}T605 ${95-i*2+y}T750 ${56+y}`
})
const minor=contours.filter((_,i)=>i%6!==0).join(' ')
const major=contours.filter((_,i)=>i%6===0).join(' ')

export function Diagram({terrain}:{terrain:boolean}){
  return <svg viewBox="0 0 720 405" aria-hidden="true" fill="none">
    <defs>
      <pattern id={terrain?'mesh':'paper'} width="36" height="36" patternUnits="userSpaceOnUse">
        <path d="M36 0H0V36" stroke="currentColor" opacity=".2"/>
        <circle r="2" fill="currentColor" opacity=".6"/>
      </pattern>
    </defs>
    <path d="M0 0H720V405H0Z" fill={terrain?'url(#mesh)':'url(#paper)'}/>
    {terrain?<g>
      <path d={minor} stroke="currentColor" opacity=".55"/>
      <path d={major} stroke="currentColor" opacity=".95" strokeWidth="2"/>
      <path d="M135 272L240 227L315 239L440 142L558 115" stroke="#fff" strokeWidth="3" strokeDasharray="8 7"/>
      {[[135,272],[558,115]].map(([x,y])=><g key={x} transform={'translate('+x+' '+y+')'}>
        <circle r="32" fill="currentColor" opacity=".25"/><circle r="19" stroke="white"/><circle r="8" fill="white"/>
      </g>)}
    </g>:<g stroke="currentColor">
      {[0,1,2].map((i)=><g key={i} transform={'translate(360 '+(94+i*105)+')'}>
        <path d="M-190 0 0 -68 190 0 0 68Z" fill="#142b53" fillOpacity=".68" strokeWidth="2"/>
        <path d="M-190 0v13L0 81 190 13V0L0 68Z" fill="#0e1a32"/>
        <path d="M-190 0H-255M190 0H255" strokeDasharray="3 4"/>
        <circle cx={i===1?-255:255} r="6" fill="currentColor"/>
        <text stroke="none" fill="white" textAnchor="middle" y="4" fontFamily="var(--mono)" fontSize="23">{['Academics','Daily Planner','CareerOS'][i]}</text>
      </g>)}
    </g>}
  </svg>
}
